# AI Agent Guidelines (AGENTS.md)

## Project Overview

- **Frontend-only** Cloudflare Worker serving https://colors-cc.top.
  The API (`api.colors-cc.top`) is a separate service and is not part of this repo.
- **Stack:** Hono v4, TypeScript (strict), Hono JSX (`hono/jsx`, not React),
  Cloudflare Workers (V8 isolate), pnpm 11.28.5, Node 24.13.0 (`.nvmrc`).
- **Locales:** `en`, `zh`, `ja`. Localized pages live under `/en`, `/zh`, `/ja`;
  unprefixed paths serve the default locale (`en`).
- **Legacy redirects:** `/tools/image-compress` (and locale variants) 301 to
  `https://offline-tools.colors-cc.top[/zh|/ja]/image-compress/`.
  Single source of truth: `TOOL_REDIRECTS` in `src/site.ts`.

## Commands

```bash
pnpm dev            # local Wrangler dev server
pnpm typecheck      # tsc --noEmit
pnpm test           # vitest run (unit/route suites, no browser)
pnpm test:watch     # vitest watch
pnpm test:e2e       # headless Chrome suites (e2e/), needs Chrome installed
pnpm validate       # typecheck + test
pnpm build:worker   # dry-run Worker bundle to dist/worker
pnpm deploy:worker  # validate + wrangler deploy
pnpm verify:seo -- https://colors-cc.top  # post-deploy SEO check
```

## Architecture

- `src/index.tsx` — Worker entry; calls `createApp(globalSiteConfig, { home })`.
- `src/app.tsx` — mounts docs/SEO routes, localized page trees, redirects, 404;
  renders the homepage from `home.html` and injects SEO head, nav, and footer.
- `src/site.ts` — locale config, path helpers, hreflang, offline-tools URLs.
- `src/seo.ts` — page metadata, JSON-LD, `<head>` rendering.
- `src/search-verification.ts` — search-platform verification meta from env vars
  (see `.env.example`).
- `src/i18n/` — all user-visible strings for `en`/`zh`/`ja` (`messages.ts`,
  `index.ts` holds shared chrome strings).
- `src/contracts/colors-api.ts` — shared API constants (base URL, limits,
  themes, effects, presets).
- `src/templates/` — `Layout.tsx` (JSX page shell), `home.html` (imported as a
  string), `site-chrome.ts` (nav/footer/inline scripts), `nav-controls.ts`,
  `styles.ts`, `theme.ts`, `language-control-html.ts` (test helper).
- `src/routes/docs/` — `/llms.txt`, `/openapi.json`, `/skills/colors-cc.md`
  plus Japanese variants (`/ja/...`).
- `src/routes/seo/` — `robots.txt`, `sitemap.xml`/`sitemap.txt`, favicon/icons,
  PWA manifest and screenshots, service worker `/sw.js`.
- `src/routes/pages/` — `/tools/converter` (+ 12 directed conversions such as
  `/tools/hex-to-rgb`), `/tools/random-palette`, `/tools/color-names`,
  `/tools/fluid-placeholder`.
- `src/client/` — browser runtime and placeholder scripts injected into pages.
- `scripts/verify-seo.ts` — production SEO and redirect verifier.
- `e2e/` — headless Chrome suites run only via `pnpm test:e2e`.

## Code Style

- 2-space indent, single quotes, no semicolons, lines ≤ ~100–120 chars.
- `camelCase` vars/functions, `UPPER_SNAKE_CASE` constants, `PascalCase` types
  (no `I` prefix), `kebab-case` file names.
- Strict TypeScript: avoid `any`; use `unknown` + narrowing; explicit return
  types for complex functions.
- ES modules; external imports first, then internal.
- HTML files import as strings via `src/global.d.ts`, `wrangler.toml` Text
  rules, and the vitest `html-as-string` plugin.
- Code under `src/` runs on Workers: **never import Node.js core modules**
  (`fs`, `path`, `crypto`, …). Use Web Crypto or Cloudflare APIs instead.
  Node built-ins are fine in tests and `scripts/`.
- Workers are stateless: do not keep per-request state in module globals.
- Helper functions should fail gracefully; API/page handlers should return
  appropriate status codes without leaking stack traces.
- Keep `en`/`zh`/`ja` message key sets in sync — tests enforce parity.

## Testing

- Vitest; use `app.request(path)` against the Hono app for fast integration
  tests without starting a server. Tests are colocated as `*.test.ts` in `src/`.
- `pnpm test` excludes `e2e/`; `pnpm test:e2e` runs `e2e/**/*.e2e.test.ts` and
  requires local Chrome.
- Run `pnpm validate` before finishing changes.

## Working in This Repo

1. Read existing helpers before adding new ones; prefer precise edits.
2. Do not duplicate existing routes or message keys.
3. Only bump `SITEMAP_LAST_MODIFIED` in `src/routes/seo/sitemap.ts` when
   indexable content changes, using the actual release date.
4. Verify with `pnpm validate`; for deployed changes run
   `pnpm verify:seo -- https://colors-cc.top`.

## External API (Not Implemented Here)

Docs: `/llms.txt`, `/openapi.json`, `/skills/colors-cc.md`.

When generating UI that needs placeholders, use:

```html
<img src="https://api.colors-cc.top/placeholder?w=800&h=400&text=Label" alt="Placeholder" />
```

Encode `#` as `%23` in palette URLs.
