import { describe, expect, it } from 'vitest'
import app from './index'
import { API_BASE_URL } from './contracts/colors-api'
import { PAGE_PATHS } from './routes/seo/sitemap'
import { hreflangAlternates } from './site'

const OFFLINE_TOOLS_URLS = {
  en: 'https://offline-tools.colors-cc.top/image-compress/',
  zh: 'https://offline-tools.colors-cc.top/zh/image-compress/',
  ja: 'https://offline-tools.colors-cc.top/ja/image-compress/'
} as const

const LOCALE_PAGES = [
  { prefix: '', lang: 'en' },
  { prefix: '/en', lang: 'en' },
  { prefix: '/zh', lang: 'zh-CN' },
  { prefix: '/ja', lang: 'ja' }
] as const

const expectValidInlineScripts = (html: string): void => {
  const scripts = html.matchAll(/<script(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)
  for (const script of scripts) {
    expect(() => new Function(script[1])).not.toThrow()
  }
}

describe('colors-cc frontend', () => {
  it('renders the homepage in every locale', async () => {
    for (const { prefix, lang } of LOCALE_PAGES) {
      const res = await app.request(prefix || '/')
      expect(res.status, prefix || '/').toBe(200)
      const html = await res.text()
      expect(html).toContain(`<html lang="${lang}">`)
      expect(html).toContain('id="create"')
      expect(html).toContain(`href="${prefix === '/ja' ? '/ja' : ''}/llms.txt"`)
      expect(html).not.toContain('/skills/colors-cc.md')
      expect(html).not.toContain('site.webmanifest')
      expectValidInlineScripts(html)
    }
    const japanese = await (await app.request('/ja')).text()
    expect(japanese).toContain('プレースホルダー作成')
  })

  it('keeps canonical and hreflang alternates on colors-cc.top', async () => {
    const html = await (await app.request('/zh/tools/converter')).text()
    expect(html).toContain('rel="canonical" href="https://colors-cc.top/zh/tools/converter"')
    for (const alternate of hreflangAlternates('/tools/converter')) {
      expect(alternate.href.startsWith('https://colors-cc.top/')).toBe(true)
      expect(html).toContain(`hreflang="${alternate.hreflang}" href="${alternate.href}"`)
    }
  })

  it('serves /llms.txt in English and Japanese with localized tool links', async () => {
    const englishRes = await app.request('/llms.txt')
    expect(englishRes.status).toBe(200)
    expect(englishRes.headers.get('Content-Type')).toContain('text/plain')
    const english = await englishRes.text()
    expect(english).toContain(API_BASE_URL)
    expect(english).toContain(OFFLINE_TOOLS_URLS.en)

    const japaneseRes = await app.request('/ja/llms.txt')
    expect(japaneseRes.status).toBe(200)
    const japanese = await japaneseRes.text()
    expect(japanese).toContain(OFFLINE_TOOLS_URLS.ja)
    expect(japanese).not.toContain(OFFLINE_TOOLS_URLS.en)
  })

  it('serves /openapi.json in English and Japanese', async () => {
    const res = await app.request('/openapi.json')
    expect(res.status).toBe(200)
    const spec = await res.json() as {
      openapi: string
      servers: Array<{ url: string }>
      paths: Record<string, unknown>
    }
    expect(spec.openapi).toBe('3.0.0')
    expect(spec.servers[0].url).toBe(API_BASE_URL)
    expect(spec.paths).toHaveProperty('/placeholder')

    const japanese = await (await app.request('/ja/openapi.json')).text()
    expect(japanese).toContain('ランダムなHEX・RGB色を取得')
  })

  it('removes the skill file route', async () => {
    expect((await app.request('/skills/colors-cc.md')).status).toBe(404)
    expect((await app.request('/ja/skills/colors-cc.md')).status).toBe(404)
  })

  it('renders the tool pages for every locale', async () => {
    const toolPaths = ['/tools/converter', '/tools/random-palette', '/tools/color-names', '/tools/fluid-placeholder']
    for (const { prefix } of LOCALE_PAGES) {
      for (const path of toolPaths) {
        const res = await app.request(`${prefix}${path}`)
        expect(res.status, `${prefix}${path}`).toBe(200)
        expect(await res.text()).toContain('id="main-content"')
      }
    }
    for (const path of PAGE_PATHS) {
      expect((await app.request(path)).status, path).toBe(200)
    }
  })

  it('redirects legacy image-compress paths to offline-tools in the visitor locale', async () => {
    const cases = [
      ['/tools/image-compress', OFFLINE_TOOLS_URLS.en],
      ['/en/tools/image-compress', OFFLINE_TOOLS_URLS.en],
      ['/zh/tools/image-compress', OFFLINE_TOOLS_URLS.zh],
      ['/ja/tools/image-compress', OFFLINE_TOOLS_URLS.ja],
      ['/ja/tools/image-compress?mode=compress', OFFLINE_TOOLS_URLS.ja]
    ] as const
    for (const [path, target] of cases) {
      const res = await app.request(path)
      expect(res.status, path).toBe(301)
      expect(res.headers.get('location'), path).toBe(target)
    }
    expect((await app.request('/assets/image-compress-worker.js')).status).toBe(404)
  })

  it('serves robots.txt, sitemap.xml, and favicon.svg only', async () => {
    const robots = await (await app.request('/robots.txt')).text()
    expect(robots).toContain('User-agent: *')
    expect(robots).toContain('Sitemap: https://colors-cc.top/sitemap.xml')

    const sitemap = await (await app.request('/sitemap.xml')).text()
    expect(sitemap).toContain('<loc>https://colors-cc.top/en</loc>')
    expect(sitemap).toContain('<loc>https://colors-cc.top/ja/tools/converter</loc>')
    for (const path of PAGE_PATHS) {
      expect(sitemap, path).toContain(`https://colors-cc.top/en${path === '/' ? '' : path}`)
    }

    const favicon = await app.request('/favicon.svg')
    expect(favicon.status).toBe(200)
    expect(favicon.headers.get('Content-Type')).toContain('image/svg+xml')

    for (const path of ['/sw.js', '/site.webmanifest', '/icons/icon-192.png', '/screenshots/home-wide.jpg']) {
      expect((await app.request(path)).status, path).toBe(404)
    }
  })

  it('renders a localized HTML 404 page and a plain fallback', async () => {
    const htmlRes = await app.request('/zh/missing', { headers: { Accept: 'text/html' } })
    expect(htmlRes.status).toBe(404)
    const html = await htmlRes.text()
    expect(html).toContain('页面不存在')
    expect(html).toContain('noindex, nofollow')

    const textRes = await app.request('/missing')
    expect(textRes.status).toBe(404)
    expect(await textRes.text()).toContain('colors-cc.top')
  })
})
