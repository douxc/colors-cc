import { Hono } from 'hono'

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

export const createSeoAssetsRoute = (): Hono => {
  const app = new Hono()

  app.get('/favicon.svg', (c) => {
    c.header('Content-Type', 'image/svg+xml; charset=utf-8')
    c.header('Cache-Control', 'public, max-age=604800')
    return c.body(favicon)
  })

  return app
}
