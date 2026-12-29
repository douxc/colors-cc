import { Hono } from 'hono'
import type { SiteConfig } from '../../site'

export const createRobotsRoute = (config: SiteConfig): Hono => {
  const app = new Hono()

  app.get('/robots.txt', (c) => {
    c.header('Content-Type', 'text/plain; charset=utf-8')
    c.header('Cache-Control', 'public, max-age=86400')
    return c.body(`User-agent: *
Allow: /

Sitemap: ${config.origin}/sitemap.xml
`)
  })

  return app
}
