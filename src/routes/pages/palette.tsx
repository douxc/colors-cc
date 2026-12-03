import { Hono } from 'hono'
import { PALETTE_THEMES } from '../../contracts/colors-api'
import { paletteThemeMessages, scriptJson, statusMessages, toolMessages } from '../../i18n/messages'
import type { Locale, SiteConfig } from '../../site'
import { Layout } from '../../templates/Layout'

export const createPaletteRoute = (config: SiteConfig, locale: Locale): Hono => {
  const app = new Hono(), m = toolMessages[locale], ui = statusMessages[locale]
  app.get('/random-palette', c => {
    const themeButtons = PALETTE_THEMES.map(theme =>
      `<button class="segment" type="button" data-theme="${theme}" aria-pressed="false">${paletteThemeMessages[locale][theme]}</button>`
    ).join('')
    const skeletons = Array.from({ length: 5 }, () => '<div class="palette-swatch skeleton-swatch" aria-hidden="true"></div>').join('')
    const content = `
      <div class="tool-layout">
        <section class="panel tool-sticky" aria-labelledby="palette-controls-title">
          <header class="panel-header"><div><h2 id="palette-controls-title">${m.paletteControls}</h2><p>${m.paletteHint}</p></div></header>
          <div class="panel-body">
            <div class="field"><span class="field-label" id="theme-label">${m.theme}</span>
              <div class="segmented theme-segments" id="theme-controls" role="group" aria-labelledby="theme-label">${themeButtons}</div>
            </div>
            <div class="field-actions"><button class="button button-primary copy-feedback-wide" id="copy-palette" type="button" disabled>${m.copyPalette}</button></div>
            <div class="status" id="palette-status" role="status" aria-live="polite">${ui.loading}</div>
            <button class="button" id="palette-retry" type="button" hidden>${ui.retry}</button>
            <button class="button" id="palette-reset" type="button" hidden>${ui.reset}</button>
            <details class="inspector-section"><summary>${m.developer}</summary>
              <span class="section-label">${m.api}</span><pre class="code-surface" id="palette-endpoint"></pre>
              <button class="button button-small copy-feedback-medium" id="copy-endpoint" type="button">${m.copyRequest}</button>
            </details>
          </div>
        </section>
        <section class="panel" aria-labelledby="palette-result-title">
          <header class="panel-header"><div><h2 id="palette-result-title">${m.generated}</h2><p>${m.swatchHint}</p></div>
            <span class="signal-pill" id="palette-count">0</span></header>
          <div class="panel-body">
            <div class="palette-grid" id="palette-display" aria-label="${m.generatedColors}" aria-busy="true">${skeletons}</div>
            <div class="empty-state" id="palette-empty" hidden><p class="empty-state-title" id="palette-empty-title"></p></div>
          </div>
        </section>
      </div>
      <script>
      ;(() => {
        const themes = ${scriptJson(PALETTE_THEMES)}, api = ${scriptJson(config.apiBaseUrl)}
        const get = id => document.getElementById(id)
        const themeControls = get('theme-controls'), display = get('palette-display'), status = get('palette-status')
        const copyAll = get('copy-palette'), endpoint = get('palette-endpoint'), copyEndpoint = get('copy-endpoint')
        const retry = get('palette-retry'), reset = get('palette-reset')
        const empty = get('palette-empty'), emptyTitle = get('palette-empty-title')
        const buttons = Array.from(themeControls.querySelectorAll('[data-theme]'))
        const state = Tools.read({ theme: themes[0] })
        let currentTheme = state.theme
        const setPressed = () => buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.theme === currentTheme)))
        setPressed()
        Tools.track(() => ({ theme: currentTheme }))
        const requests = Tools.intent()
        let colors = null, hasResult = false, url = ''
        function renderSkeletons() {
          const cards = Array.from({ length: 5 }, () => {
            const card = document.createElement('div')
            card.className = 'palette-swatch skeleton-swatch'
            card.setAttribute('aria-hidden', 'true')
            return card
          })
          display.replaceChildren(...cards)
        }
        function renderColors(next) {
          display.replaceChildren()
          next.forEach(hex => {
            const button = document.createElement('button'), code = document.createElement('span')
            button.type = 'button'; button.className = 'palette-swatch'; button.style.background = hex
            button.setAttribute('aria-label', Tools.format(UI.copyFormat, { format: hex }))
            code.className = 'swatch-code'; code.textContent = hex; button.appendChild(code)
            button.addEventListener('click', () => colors && Tools.copy(hex, button, code))
            display.appendChild(button)
          })
          get('palette-count').textContent = String(next.length)
        }
        async function load() {
          const token = requests.begin()
          Tools.save({ theme: currentTheme }); colors = null; copyAll.disabled = true
          retry.hidden = reset.hidden = true
          empty.hidden = true; display.hidden = false; status.classList.remove('sr-only')
          if (!hasResult) renderSkeletons()
          const valid = themes.includes(currentTheme)
          copyEndpoint.disabled = !valid
          Tools.fieldError(themeControls, valid ? '' : UI.choiceInvalid)
          if (!valid) {
            url = ''; endpoint.textContent = ''
            if (!hasResult) {
              display.replaceChildren(); display.hidden = true; status.classList.add('sr-only')
              empty.hidden = false; emptyTitle.textContent = UI.choiceInvalid
            }
            Tools.status(status, UI.choiceInvalid, 'error', hasResult); reset.hidden = false; return
          }
          url = api + '/palette?theme=' + encodeURIComponent(currentTheme); endpoint.textContent = url
          Tools.busy(status, UI.loading, hasResult); display.setAttribute('aria-busy', 'true')
          try {
            const data = await Tools.json(url, token.signal, data => Array.isArray(data?.colors)
              && data.colors.length >= 2 && data.colors.length <= 10 && data.colors.every(Tools.hex))
            if (!requests.current(token.id)) return
            colors = data.colors; renderColors(colors); hasResult = true; copyAll.disabled = false
            empty.hidden = true; display.hidden = false; status.classList.remove('sr-only')
            Tools.status(status, Tools.format(UI.paletteReady, { count: colors.length }), 'success')
          } catch {
            if (!requests.current(token.id)) return
            if (!hasResult) {
              display.replaceChildren(); display.hidden = true; status.classList.add('sr-only')
              empty.hidden = false; emptyTitle.textContent = UI.networkFailed
            }
            Tools.status(status, UI.networkFailed, 'error', hasResult); retry.hidden = false
          } finally {
            if (requests.current(token.id)) display.setAttribute('aria-busy', 'false')
          }
        }
        buttons.forEach(button => button.addEventListener('click', () => {
          currentTheme = button.dataset.theme
          setPressed(); load()
        }))
        themeControls.addEventListener('keydown', event => {
          const index = buttons.indexOf(document.activeElement)
          if (index < 0) return
          let next = index
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % buttons.length
          else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + buttons.length - 1) % buttons.length
          else if (event.key === 'Home') next = 0
          else if (event.key === 'End') next = buttons.length - 1
          else return
          event.preventDefault(); buttons[next].focus(); buttons[next].click()
        })
        retry.addEventListener('click', load)
        reset.addEventListener('click', () => { currentTheme = themes[0]; setPressed(); load() })
        copyAll.addEventListener('click', () => colors && Tools.copy(colors.join(','), copyAll))
        copyEndpoint.addEventListener('click', () => url && Tools.copy(url, copyEndpoint))
        load()
      })()
      </script>`
    return c.html(<Layout config={config} locale={locale} title={m.paletteTitle} desc={m.paletteDescription}
      path="/tools/random-palette" eyebrow={m.paletteEyebrow}>
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </Layout>)
  })
  return app
}
