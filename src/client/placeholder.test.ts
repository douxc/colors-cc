import { afterEach, describe, expect, it, vi } from 'vitest'
import type { JSDOM } from 'jsdom'
import { toolBrowser } from './browser-test-utils'

const browsers: JSDOM[] = []
afterEach(() => { browsers.splice(0).forEach(dom => dom.window.close()); vi.useRealTimers() })
async function home(query = '') {
  vi.useFakeTimers()
  const browser = await toolBrowser('/ja' + query)
  browsers.push(browser.dom)
  expect(browser.errors).toEqual([])
  await vi.advanceTimersByTimeAsync(0)
  return browser
}

describe('placeholder visitor workflow', () => {
  it('localizes static and dynamic content and puts the studio hero before principles and tools', async () => {
    const { document, html, images } = await home()
    expect(document.documentElement.lang).toBe('ja')
    expect(html).not.toContain('{{home.')
    expect(document.getElementById('workbench-title')!.textContent).toBe('プレースホルダー作成')
    expect(document.querySelector('[data-effect="fluid"]')!.textContent).toBe('流動')
    expect(document.querySelector('[data-effect="fluid"]')!.closest('details')).toBeNull()
    expect(html.indexOf('id="create"')).toBeLessThan(html.indexOf('data-home-role="workflow-showcase"'))
    expect(document.querySelector('main > .studio-hero')).not.toBeNull()
    expect(document.querySelectorAll('[data-workflow]')).toHaveLength(2)
    images[0].onload!()
    expect(document.getElementById('previewStatus')!.textContent).toContain('プレビューを表示')
    expect(document.getElementById('liveUrl')!.textContent).toBe(images[0].src)
  })

  it('keeps the top navigation minimal and hosts preferences and llms.txt in the footer', async () => {
    const { document } = await home()
    const nav = document.querySelector('header.site-nav')!
    const footer = document.querySelector('footer.site-footer')!
    expect(nav.querySelector('[data-locale]')).toBeNull()
    expect(nav.querySelector('[data-theme-option]')).toBeNull()
    expect(nav.querySelector('a[href$="/llms.txt"]')).toBeNull()
    expect(footer.querySelector('[data-locale="en"]')).not.toBeNull()
    expect(footer.querySelector('[data-theme-option="dark"]')).not.toBeNull()
    expect(footer.querySelector('a[href$="/llms.txt"]')).not.toBeNull()
  })

  it('restores custom state, opens fine-tune drawer, preserves state on language links and changes size presets', async () => {
    const { document, click, dom, images } = await home('?palette=%23112233,%23445566&w=640&h=320&attribution=0&text=日本語#agent-output')
    expect((document.getElementById('fineTunePanel') as HTMLDetailsElement).open).toBe(true)
    expect((document.getElementById('customPalette') as HTMLInputElement).value).toBe('#112233,#445566')
    expect((document.getElementById('widthRange') as HTMLInputElement).value).toBe('640')
    expect((document.getElementById('attributionInput') as HTMLInputElement).checked).toBe(false)
    expect(document.getElementById('attributionInput')!.getAttribute('role')).toBe('switch')
    const initial = new URL(images[0].src)
    expect(initial.searchParams.get('attribution')).toBe('false')
    expect(initial.searchParams.get('text')).toBe('日本語')
    click('[data-size="1200x630"]')
    await vi.advanceTimersByTimeAsync(0)
    expect(new URL(images[1].src).searchParams.get('w')).toBe('1200')
    expect(new URL(images[1].src).searchParams.get('h')).toBe('630')
    expect(document.querySelector('[data-size="1200x630"]')!.getAttribute('aria-pressed')).toBe('true')
    expect(document.querySelector('[data-size="800x400"]')!.getAttribute('aria-pressed')).toBe('false')
    expect(document.getElementById('liveUrl')!.textContent).toBe(images[1].src)
    const language = document.querySelector<HTMLAnchorElement>('[data-locale="en"]')!
    expect(new URL(language.href).searchParams.get('palette')).toBe('#112233,#445566')
    expect(new URL(language.href).hash).toBe('#agent-output')
    expect(dom.window.location.search).toContain('w=1200')
  })

  it('auto-opens fine-tune drawer on invalid drafts and blocks copying invalid results', async () => {
    const { document, images, input, dom } = await home()
    expect((document.getElementById('fineTunePanel') as HTMLDetailsElement).open).toBe(false)
    images[0].onload!()
    input('customPalette', '#112233,bad,#445566')
    expect((document.getElementById('fineTunePanel') as HTMLDetailsElement).open).toBe(true)
    expect((document.getElementById('quickCopy') as HTMLButtonElement).disabled).toBe(true)
    expect(document.getElementById('liveUrl')!.textContent).toBe('')
    expect(document.getElementById('customPalette-error')!.textContent).toContain('2番目')
    expect(document.getElementById('previewStatus')!.textContent).toContain('前回の結果')
    expect(new URL(dom.window.location.href).searchParams.get('palette')).toBe('#112233,bad,#445566')
    const invalid = await home('?w=&h=9999&palette=%23112233,%23445566')
    expect((invalid.document.getElementById('fineTunePanel') as HTMLDetailsElement).open).toBe(true)
    expect((invalid.document.getElementById('widthNumber') as HTMLInputElement).value).toBe('')
    expect(invalid.document.getElementById('heightNumber')!.getAttribute('aria-invalid')).toBe('true')
    expect(invalid.images).toHaveLength(0)
  })

  it('ignores old image completions and leaves valid URLs usable after preview failure', async () => {
    const { document, images, input, click, writeText } = await home()
    input('widthNumber', '900')
    images[0].onload!()
    expect((document.getElementById('previewImage') as HTMLImageElement).getAttribute('src')).toBe('')
    await vi.advanceTimersByTimeAsync(180)
    images[1].onerror!()
    expect((document.getElementById('quickCopy') as HTMLButtonElement).disabled).toBe(false)
    expect(document.getElementById('previewRetry')!.hidden).toBe(false)
    expect(document.getElementById('previewEmpty')!.hidden).toBe(false)
    expect(document.getElementById('previewEmptyTitle')!.textContent).toContain('プレビューを読み込めませんでした')
    click('#quickCopy')
    await vi.advanceTimersByTimeAsync(0)
    expect(new URL(writeText.mock.calls[0][0]).searchParams.get('w')).toBe('900')
    click('#previewRetry')
    await vi.advanceTimersByTimeAsync(0)
    expect(document.getElementById('previewEmpty')!.hidden).toBe(true)
    expect(images).toHaveLength(3)
  })

  it('encodes copied markup and supports keyboard output selection', async () => {
    const { document, dom, input, click, writeText } = await home()
    input('labelInput', '日本語 <img> & "label" [test]')
    click('[data-format="html"]')
    click('#copyOutput')
    await vi.advanceTimersByTimeAsync(0)
    expect(writeText.mock.calls[0][0]).toContain('&lt;img&gt; &amp; &quot;label&quot;')
    const tab = document.querySelector<HTMLButtonElement>('[data-format="html"]')!
    tab.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    expect(document.querySelector('[data-format="css"]')!.getAttribute('aria-selected')).toBe('true')
    expect(document.activeElement).toBe(document.querySelector('[data-format="css"]'))
    click('[data-format="agent"]'); click('#copyOutput')
    await vi.advanceTimersByTimeAsync(0)
    expect(writeText.mock.calls[1][0]).toContain('作成してください')
  })
})
