import { Hono } from 'hono'
import { localizeHomeHtml } from './i18n'
import { commonMessages } from './i18n'
import { toolRuntimeScript } from './client/runtime'
import { placeholderScript } from './client/placeholder'
import llmsRoute, { llmsContent } from './routes/docs/llms'
import openapiRoute from './routes/docs/openapi'
import skillsRoute from './routes/docs/skills'
import { createJapaneseDocsRoute } from './routes/docs/japanese'
import { createToolsRoute } from './routes/pages/tools'
import { createRobotsRoute } from './routes/seo/robots'
import { createManifestRoute, createSeoAssetsRoute } from './routes/seo/assets'
import { createServiceWorkerRoute } from './routes/seo/service-worker'
import { createSitemapRoute } from './routes/seo/sitemap'
import { withSearchVerification } from './search-verification'
import { createSeoMetadata, renderSeoHead } from './seo'
import {
  htmlLang,
  localePrefix,
  offlineToolsUrl,
  TOOL_REDIRECTS,
  type Locale,
  type SiteConfig
} from './site'
import { Layout } from './templates/Layout'
import { renderSiteFooter, renderSiteNav, siteNavScript } from './templates/site-chrome'
import { sharedStyles } from './templates/styles'
import { themeControlScript, themeInitScript } from './templates/theme'
import type { Env, Variables } from './types'

export type HtmlTemplates = {
  home: string
}

type App = Hono<{ Bindings: Env; Variables: Variables }>

const prefixInternalLinks = (html: string, locale: Locale): string => {
  const prefix = localePrefix(locale)
  const localizedHtml = locale === 'ja'
    ? html.replaceAll('href="/llms.txt"', 'href="/ja/llms.txt"')
      .replaceAll('href="/openapi.json"', 'href="/ja/openapi.json"')
      .replaceAll('href="/skills/colors-cc.md"', 'href="/ja/skills/colors-cc.md"')
    : html
  return localizedHtml
    .replaceAll('href="/tools/', `href="${prefix}/tools/`)
    .replaceAll('href="/#', `href="${prefix}#`)
    .replaceAll('href="/"', `href="${prefix}"`)
}

const decorateDocument = (
  html: string,
  config: SiteConfig,
  locale: Locale,
  path: string
): string => {
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]
  const description = html.match(/<meta\s+name=["']description["'][^>]*content=["']([^"']+)["'][^>]*>/i)?.[1]

  if (!title || !description) {
    throw new Error(`Missing SEO title or description for ${locale}${path}`)
  }

  const seoHead = renderSeoHead(
    createSeoMetadata(config, locale, path, title, description),
    config
  )

  return prefixInternalLinks(html, locale)
    .replace(/<html lang="[^"]+">/, `<html lang="${htmlLang(locale)}">`)
    .replace(/<!--__SEO_HEAD_START__-->[\s\S]*?<!--__SEO_HEAD_END__-->/, seoHead)
    .replace('href="/site.webmanifest"', `href="${localePrefix(locale)}/site.webmanifest"`)
    .replace('__SITE_NAV__', renderSiteNav(config, locale, path))
    .replace('__SITE_FOOTER__', renderSiteFooter(config, locale))
}

const renderHome = (
  template: string,
  config: SiteConfig,
  locale: Locale
): string => {
  const html = template
    .replace('__THEME_INIT_SCRIPT__', themeInitScript)
    .replace('__THEME_CONTROL_SCRIPT__', `${themeControlScript}\n${siteNavScript}`)
    .replace('/*__SHARED_STYLES__*/', sharedStyles)
    .replace('__TOOL_RUNTIME__', toolRuntimeScript(locale))
    .replace('__PLACEHOLDER_SCRIPT__', placeholderScript(locale, config.apiBaseUrl))
    .replaceAll('__OFFLINE_TOOLS_URL__', offlineToolsUrl(locale))
    .replace('__SKIP_TO_CONTENT__', commonMessages[locale].skipToContent)
  return decorateDocument(localizeHomeHtml(html, locale), config, locale, '/')
}

const createLocalizedPages = (
  config: SiteConfig,
  locale: Locale,
  templates: HtmlTemplates,
  includeTools = true
): App => {
  const app = new Hono<{ Bindings: Env; Variables: Variables }>()

  app.route('/', createManifestRoute(config, locale))

  app.get('/', (c) => {
    const runtimeConfig = withSearchVerification(config, c.env)
    return c.html(renderHome(templates.home, runtimeConfig, locale))
  })

  if (includeTools) {
    // Migrated tool paths redirect to the standalone offline-tools app, handing
    // the visitor to the destination in the language they were already reading.
    // c.redirect does not carry the query string, so ?mode=* deep links are dropped.
    for (const source of Object.keys(TOOL_REDIRECTS)) {
      app.get(source, (c) => c.redirect(offlineToolsUrl(locale), 301))
    }
    app.route('/tools', createToolsRoute(config, locale))
  }

  return app
}

export const createApp = (config: SiteConfig, templates: HtmlTemplates): App => {
  const app = new Hono<{ Bindings: Env; Variables: Variables }>()

  app.route('/', llmsRoute)
  app.route('/', openapiRoute)
  app.route('/', skillsRoute)
  if (config.enabledLocales.includes('ja')) {
    app.route('/ja', createJapaneseDocsRoute())
  }
  app.route('/', createRobotsRoute(config))
  app.route('/', createSitemapRoute(config))
  app.route('/', createSeoAssetsRoute(config))
  app.route('/', createServiceWorkerRoute())

  for (const locale of config.enabledLocales) {
    app.route(localePrefix(locale), createLocalizedPages(config, locale, templates))
  }

  // Legacy unprefixed routes keep serving the default locale.
  app.route('/', createLocalizedPages(config, config.defaultLocale, templates, true))

  app.notFound((c) => {
    const path = c.req.path
    const acceptsHtml = (c.req.header('Accept') ?? '').includes('text/html')
    c.status(404)
    c.header('Cache-Control', 'public, max-age=3600')

    if (acceptsHtml) {
      const locale: Locale = path === '/zh' || path.startsWith('/zh/')
        ? 'zh'
        : path === '/ja' || path.startsWith('/ja/')
          ? 'ja'
          : 'en'
      const messages = commonMessages[locale]
      const prefix = localePrefix(locale)
      return c.html(
        <Layout
          config={config}
          locale={locale}
          title={messages.notFoundTitle}
          desc={messages.notFoundDescription}
          path={path}
          eyebrow="404"
          robots="noindex, nofollow"
        >
          <section class="panel" style="margin-bottom:72px">
            <div class="panel-body">
              <div class="field-actions">
                <a class="button button-primary" href={prefix}>{messages.backHome}</a>
                <a class="button" href={`${prefix}/tools/converter`}>{messages.convert}</a>
                <a class="button" href={`${prefix}/tools/random-palette`}>{messages.palettes}</a>
              </div>
            </div>
          </section>
        </Layout>
      )
    }

    c.header('Content-Type', 'text/plain; charset=utf-8')
    return c.body(llmsContent)
  })

  return app
}
