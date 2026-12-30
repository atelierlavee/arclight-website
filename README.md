# Arc Light website

The public website and documentation for [Arc Light](https://github.com/atelierlavee/arclight).
Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) into plain static files.

## Work on it

Needs Node 24.

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # writes dist/
npm run check        # type-check
npm run check:links  # after a build: broken links, and anything loaded from other sites
```

| Where | What |
|---|---|
| `src/pages/` | Home, Features, Install, Community, 404 |
| `src/content/docs/docs/` | The documentation, in Markdown. New pages also go in the sidebar in `astro.config.mjs` |
| `src/components/screens/` | The drawn app screens |
| `src/lib/covers.ts` | The drawn covers, and the made-up titles and names |
| `public/og.png` | The picture shown when a link is shared |

Pictures are always drawn, with made-up names. Never add real media, performers, file names or
screenshots of a real library.

## Put it online with Cloudflare Pages (free)

1. Push this folder to a GitHub repository.
2. In the [Cloudflare dashboard](https://dash.cloudflare.com), create a **Pages** project and connect that repository.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Cloudflare makes the address from the project's name. The site is at <https://arclight-website-5y5.pages.dev>.
5. If the address is different, change `SITE` at the top of `astro.config.mjs` and push.

Every push to the main branch then updates the site.

## Get it on Google

1. Open [Google Search Console](https://search.google.com/search-console) and add the site as a **URL prefix**.
2. Choose the **HTML file** check, put the file Google gives you in `public/`, push, and press Verify.
3. Under **Sitemaps**, submit `sitemap-index.xml`.
4. Set the website field on the app's GitHub repository to the site's address.

Listing usually takes days to weeks and isn't guaranteed. SafeSearch may hide the site because of its subject.

## Licence

Copyright 2026 atelierlavee. [Apache License 2.0](LICENSE).
