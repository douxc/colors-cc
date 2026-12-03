import { Hono } from 'hono'

// Network-first for pages, cache-first only for the install shell and icons.
// API calls are cross-origin and deliberately never cached.
export const serviceWorkerSource = `
const CACHE = 'colors-cc-shell-v1'
const SHELL = [
  '/', '/en', '/zh', '/ja',
  '/favicon.svg', '/apple-touch-icon.png',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png',
  '/site.webmanifest', '/en/site.webmanifest', '/zh/site.webmanifest', '/ja/site.webmanifest'
]
const OFFLINE = {
  en: { lang: 'en', title: 'You are offline', body: 'Open the cached home page to continue.', home: 'Home' },
  zh: { lang: 'zh-CN', title: '当前离线', body: '可打开已缓存的首页继续浏览。', home: '首页' },
  ja: { lang: 'ja', title: 'オフラインです', body: 'キャッシュされたホームを開けます。', home: 'ホーム' }
}
const localeFor = path =>
  path === '/zh' || path.startsWith('/zh/') ? '/zh'
    : path === '/ja' || path.startsWith('/ja/') ? '/ja'
      : '/en'
const offlineResponse = path => {
  const locale = localeFor(path)
  const copy = OFFLINE[locale.slice(1)] || OFFLINE.en
  const html = '<!doctype html><html lang="' + copy.lang + '"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + copy.title + '</title>'
    + '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f7f6f2;color:#1d1d1f;font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}'
    + 'main{max-width:32rem;padding:2rem;text-align:center}h1{font-size:1.4rem;margin:0 0 .5rem}'
    + 'a{display:inline-flex;align-items:center;min-height:44px;padding:0 1rem;margin-top:1rem;border:1px solid rgba(29,29,31,.24);border-radius:8px;color:inherit;text-decoration:none}</style>'
    + '<main><h1>' + copy.title + '</h1><p>' + copy.body + '</p><a href="' + locale + '">' + copy.home + '</a></main></html>'
  return new Response(html, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
  })
}
const isStaticAsset = path =>
  path === '/favicon.svg' || path === '/apple-touch-icon.png' || path.startsWith('/icons/')
const isManifest = path => path === '/site.webmanifest' || path.endsWith('/site.webmanifest')

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname === '/sw.js') return

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 4000)
      try {
        const response = await fetch(request, { signal: controller.signal })
        if (response.ok && !response.redirected) {
          const copy = response.clone()
          const cache = await caches.open(CACHE)
          await cache.put(request, copy)
        }
        return response
      } catch {
        return (await caches.match(request))
          || (await caches.match(localeFor(url.pathname)))
          || offlineResponse(url.pathname)
      } finally {
        clearTimeout(timeout)
      }
    })())
    return
  }

  if (isManifest(url.pathname)) {
    event.respondWith(
      fetch(request).then(async response => {
        if (response.ok) {
          const copy = response.clone()
          const cache = await caches.open(CACHE)
          await cache.put(request, copy)
        }
        return response
      }).catch(async () => (await caches.match(request)) || new Response('', { status: 503 }))
    )
    return
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(async response => {
        if (response.ok) {
          const copy = response.clone()
          const cache = await caches.open(CACHE)
          await cache.put(request, copy)
        }
        return response
      }))
    )
  }
})
`

export const createServiceWorkerRoute = (): Hono => {
  const app = new Hono()
  app.get('/sw.js', (c) => {
    c.header('Content-Type', 'application/javascript; charset=utf-8')
    c.header('Cache-Control', 'no-cache')
    return c.body(serviceWorkerSource)
  })
  return app
}
