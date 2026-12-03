import { Hono } from 'hono'
import { scriptJson, statusMessages, toolMessages } from '../../i18n/messages'
import type { Locale, SiteConfig } from '../../site'
import { Layout } from '../../templates/Layout'

export const createColorNamesRoute = (config: SiteConfig, locale: Locale): Hono => {
  const app = new Hono(), m = toolMessages[locale], ui = statusMessages[locale]
  app.get('/color-names', c => {
    const skeletons = Array.from({ length: 12 }, () => '<div class="skeleton-card" aria-hidden="true"></div>').join('')
    const content = `
      <section class="panel" aria-labelledby="color-atlas-title" style="margin-bottom:72px">
        <header class="panel-header"><div><h2 id="color-atlas-title">${m.namesPanelTitle}</h2><p>${m.namesHint}</p></div>
          <span class="signal-pill" id="color-count">0</span></header>
        <div class="panel-body">
          <div class="field color-search-field"><label for="color-search">${m.searchLabel}</label>
            <div class="field-actions"><input class="input" type="search" id="color-search" placeholder="${m.searchPlaceholder}" autocomplete="off">
              <button class="button" type="button" id="clear-search">${m.clear}</button></div>
          </div>
          <div class="status" id="color-status" role="status" aria-live="polite">${ui.loading}</div>
          <button class="button" type="button" id="color-retry" hidden>${ui.retry}</button>
          <div class="empty-state" id="color-empty" hidden>
            <p class="empty-state-title" id="color-empty-title"></p>
            <p class="empty-state-copy" id="color-empty-copy">${ui.emptySearchHint}</p>
          </div>
          <div class="color-grid" id="color-grid" aria-label="${m.searchResults}" aria-busy="true" style="margin-top:18px">${skeletons}</div>
        </div>
      </section>
      <script>
      ;(() => {
        const get = id => document.getElementById(id)
        const search = get('color-search'), grid = get('color-grid'), status = get('color-status'), retry = get('color-retry')
        const empty = get('color-empty'), emptyTitle = get('color-empty-title'), emptyCopy = get('color-empty-copy')
        const state = Tools.read({ q: '' }); search.value = state.q
        Tools.track(() => ({ q: search.value }))
        const requests = Tools.intent()
        let allColors = [], loaded = false
        function showEmpty(title, copy) {
          empty.hidden = false; emptyTitle.textContent = title
          emptyCopy.textContent = copy; emptyCopy.hidden = !copy
        }
        function hideEmpty() { empty.hidden = true }
        function renderSkeletons() {
          const cards = Array.from({ length: 12 }, () => {
            const card = document.createElement('div')
            card.className = 'skeleton-card'; card.setAttribute('aria-hidden', 'true')
            return card
          })
          grid.replaceChildren(...cards)
        }
        function clearSearch() { search.value = ''; filter(); search.focus() }
        function filter() {
          Tools.save({ q: search.value })
          if (!loaded) return
          const term = search.value.trim().toLowerCase()
          const colors = allColors.filter(([name, hex]) => name.toLowerCase().includes(term) || hex.toLowerCase().includes(term))
          grid.replaceChildren()
          if (!colors.length) {
            showEmpty(Tools.format(UI.emptySearchTitle, { term: search.value.trim() }), UI.emptySearchHint)
          } else {
            hideEmpty()
            colors.forEach(([name, hex]) => {
              const card = document.createElement('button'), swatch = document.createElement('span'), meta = document.createElement('span')
              const title = document.createElement('span'), code = document.createElement('span')
              card.type = 'button'; card.className = 'color-card panel-copy-feedback'
              card.setAttribute('aria-label', Tools.format(UI.copyFormat, { format: name + ' ' + hex }))
              swatch.className = 'color-card-swatch'; swatch.style.display = 'block'; swatch.style.background = hex
              meta.className = 'color-card-meta'; title.className = 'color-card-name'; title.textContent = name
              code.className = 'color-card-code'; code.textContent = hex
              meta.append(title, code); card.append(swatch, meta)
              card.addEventListener('click', () => Tools.copy(hex, card, code))
              grid.appendChild(card)
            })
          }
          get('color-count').textContent = String(colors.length)
          Tools.status(status, colors.length
            ? Tools.format(UI.namesCount, { count: colors.length })
            : Tools.format(UI.emptySearchTitle, { term: search.value.trim() }))
          status.classList.toggle('sr-only', !colors.length)
        }
        async function load() {
          const token = requests.begin()
          hideEmpty(); renderSkeletons(); grid.setAttribute('aria-busy', 'true'); retry.hidden = true
          status.classList.remove('sr-only')
          Tools.busy(status, UI.loading, loaded)
          try {
            const data = await Tools.json(${scriptJson(config.apiBaseUrl + '/all-names')}, token.signal,
              data => data && typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length > 0
                && Object.entries(data).every(([name, hex]) => /^[a-z]+$/i.test(name) && Tools.hex(hex)))
            if (!requests.current(token.id)) return
            allColors = Object.entries(data); loaded = true; filter()
          } catch {
            if (!requests.current(token.id)) return
            grid.replaceChildren(); showEmpty(UI.networkFailed, '')
            status.classList.add('sr-only')
            Tools.status(status, UI.networkFailed, 'error', loaded); retry.hidden = false
          } finally { if (requests.current(token.id)) grid.setAttribute('aria-busy', 'false') }
        }
        search.addEventListener('input', filter)
        get('clear-search').addEventListener('click', clearSearch)
        retry.addEventListener('click', load)
        load()
      })()
      </script>`
    return c.html(<Layout config={config} locale={locale} title={m.namesTitle} desc={m.namesDescription}
      path="/tools/color-names" eyebrow={m.namesEyebrow}>
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </Layout>)
  })
  return app
}
