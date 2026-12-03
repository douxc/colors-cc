import { Hono } from 'hono'
import { pwaIcons } from '../../assets/pwa-icons'
import { pwaScreenshots } from '../../assets/pwa-screenshots'
import { htmlLang, localizedPath, type Locale, type SiteConfig } from '../../site'

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="colors-cc" data-brand-mark="canvas-pair">
  <style>
    .generate { fill: #087f8c; }
    .prepare { fill: #fffefa; stroke: #1d1d1f; }
    .extension { stroke: #1d1d1f; }
    @media (prefers-color-scheme: dark) {
      .generate { fill: #62d5df; }
      .prepare { fill: #101011; stroke: #f5f5f7; }
      .extension { stroke: #f5f5f7; }
    }
  </style>
  <rect data-layer="generate" class="generate" x="5" y="9" width="36" height="36" rx="9" />
  <rect data-layer="prepare" class="prepare" x="24" y="20" width="32" height="32" rx="7" stroke-width="4" />
  <path data-extension="right" class="extension" d="M52 30h10" fill="none" stroke-width="4" />
  <path data-extension="bottom" class="extension" d="M46 46v12" fill="none" stroke-width="4" />
</svg>`

const manifestDescriptions: Record<Locale, string> = {
  en: 'Color tools for humans and AI agents.',
  zh: '面向用户和 AI 智能体的色彩工具。',
  ja: '人とAIエージェントのためのカラーツール。'
}

const shortcutLabels = {
  placeholder: { en: 'Placeholder', zh: '占位图', ja: 'プレースホルダー' },
  converter: { en: 'Color converter', zh: '颜色转换器', ja: '色変換' },
  palette: { en: 'Palettes', zh: '配色', ja: '配色' }
} satisfies Record<string, Record<Locale, string>>

const screenshotLabels = {
  narrow: { en: 'Placeholder workbench', zh: '占位图工作台', ja: 'プレースホルダー作成' },
  wide: { en: 'Home and color tools', zh: '首页与色彩工具', ja: 'ホームとカラーツール' }
} satisfies Record<string, Record<Locale, string>>

const manifestIcons = [
  { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
  { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
]

export const renderManifest = (config: SiteConfig, locale: Locale) => ({
  id: '/',
  name: 'colors-cc',
  short_name: 'colors-cc',
  description: manifestDescriptions[locale],
  lang: htmlLang(locale),
  start_url: localizedPath(locale, '/'),
  scope: '/',
  display: 'standalone',
  orientation: 'any',
  categories: ['design', 'utilities'],
  prefer_related_applications: false,
  launch_handler: { client_mode: ['navigate-existing', 'auto'] },
  background_color: '#f7f6f2',
  theme_color: '#087f8c',
  icons: manifestIcons,
  screenshots: [
    {
      src: '/screenshots/home-narrow.jpg',
      sizes: '540x720',
      type: 'image/jpeg',
      form_factor: 'narrow',
      label: screenshotLabels.narrow[locale]
    },
    {
      src: '/screenshots/home-wide.jpg',
      sizes: '960x600',
      type: 'image/jpeg',
      form_factor: 'wide',
      label: screenshotLabels.wide[locale]
    }
  ],
  shortcuts: [
    {
      name: shortcutLabels.placeholder[locale],
      url: `${localizedPath(locale, '/')}#create`,
      icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }]
    },
    {
      name: shortcutLabels.converter[locale],
      url: localizedPath(locale, '/tools/converter'),
      icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }]
    },
    {
      name: shortcutLabels.palette[locale],
      url: localizedPath(locale, '/tools/random-palette'),
      icons: [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }]
    }
  ]
})

const binaryBytes = (base64: string): Uint8Array =>
  Uint8Array.from(atob(base64), character => character.charCodeAt(0))

export const createManifestRoute = (config: SiteConfig, locale: Locale): Hono => {
  const app = new Hono()
  app.get('/site.webmanifest', (c) => {
    c.header('Content-Type', 'application/manifest+json; charset=utf-8')
    c.header('Cache-Control', 'public, max-age=86400')
    return c.body(JSON.stringify(renderManifest(config, locale)))
  })
  return app
}

export const createSeoAssetsRoute = (config: SiteConfig): Hono => {
  const app = new Hono()

  app.get('/favicon.svg', (c) => {
    c.header('Content-Type', 'image/svg+xml; charset=utf-8')
    c.header('Cache-Control', 'public, max-age=604800')
    return c.body(favicon)
  })

  app.get('/site.webmanifest', (c) => {
    c.header('Content-Type', 'application/manifest+json; charset=utf-8')
    c.header('Cache-Control', 'public, max-age=86400')
    return c.body(JSON.stringify(renderManifest(config, config.defaultLocale)))
  })

  const icons = [
    { path: '/icons/icon-192.png', data: pwaIcons.icon192 },
    { path: '/icons/icon-512.png', data: pwaIcons.icon512 },
    { path: '/icons/maskable-512.png', data: pwaIcons.maskable512 },
    { path: '/apple-touch-icon.png', data: pwaIcons.appleTouch180 }
  ]
  for (const icon of icons) {
    app.get(icon.path, (c) => {
      c.header('Content-Type', 'image/png')
      c.header('Cache-Control', 'public, max-age=604800')
      return c.body(binaryBytes(icon.data).buffer as ArrayBuffer)
    })
  }

  const screenshots = [
    { path: '/screenshots/home-narrow.jpg', data: pwaScreenshots.narrow },
    { path: '/screenshots/home-wide.jpg', data: pwaScreenshots.wide }
  ]
  for (const screenshot of screenshots) {
    app.get(screenshot.path, (c) => {
      c.header('Content-Type', 'image/jpeg')
      c.header('Cache-Control', 'public, max-age=604800')
      return c.body(binaryBytes(screenshot.data).buffer as ArrayBuffer)
    })
  }

  return app
}
