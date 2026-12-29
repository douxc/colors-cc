# ColorsCC

Frontend for [colors-cc.top](https://colors-cc.top/) — interactive color tools and API
documentation. The API service at `https://api.colors-cc.top` is maintained separately.

- **Site:** https://colors-cc.top/
- **LLM docs:** https://colors-cc.top/llms.txt
- **OpenAPI:** https://colors-cc.top/openapi.json

## Development

```bash
pnpm install
pnpm dev          # Wrangler dev server
pnpm typecheck    # tsc --noEmit
pnpm test         # vitest
pnpm validate     # typecheck + tests
```

## Deployment

One Cloudflare Worker serves English under `/en`, Chinese under `/zh`, Japanese under
`/ja`, and keeps legacy unprefixed routes in English. Every push to `main` deploys
through the Cloudflare Workers Build; to deploy manually:

```bash
pnpm build:worker   # dry-run bundle to dist/worker
pnpm deploy:worker  # validate + wrangler deploy
```

Legacy `/tools/image-compress` paths 301 to
`https://offline-tools.colors-cc.top[/zh|/ja]/image-compress/`.

After changing indexable content, update `SITEMAP_LAST_MODIFIED` in
`src/routes/seo/sitemap.ts` to the actual release date.

## Structure

- `src/index.tsx`, `src/app.tsx` — Worker entry and routing
- `src/site.ts` — locales, paths, hreflang, offline-tools redirects
- `src/seo.ts` — metadata and JSON-LD
- `src/i18n/` — `en`/`zh`/`ja` messages
- `src/routes/` — docs (`llms.txt`, `openapi.json`), SEO assets, tool pages
- `src/templates/` — layout, home template, chrome, styles, theme
- `src/client/` — browser scripts for the tools
- `src/contracts/colors-api.ts` — shared API constants

## License

[GPL-3.0-or-later](LICENSE).
