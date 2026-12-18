# 三语指南 · Multilingual guides · 多言語ガイド

The player ships with Chinese HTML at [the main URL](https://gym.aibitfun.com/mini/), [English](https://gym.aibitfun.com/mini/en/) and [Japanese](https://gym.aibitfun.com/mini/ja/). Each has its own canonical URL and reciprocal language links. Use these paths for public links. Course links can still set the interface and coaching language via `?lang=zh`, `?lang=en` or `?lang=ja`. The legacy voice parameter is supported for old links. Edit `interface.txt` for interface copy and rebuild the catalog alongside the guides. The guides under `/mini/guide/{zh,en,ja}/` use ordinary HTML links, standalone illustrations, and localized descriptions. They work without client JavaScript. Each translation links to its two counterparts, the matching player and the relevant exercise or routine. The guide URLs are stable across changes to the page titles.

## Build and check

Use Node.js 22 at the repository root. Set the public origin for your installation, without a path. The default is the AniGym live site.

```sh
export ANIGYM_ORIGIN=https://fitness.example.org
npm ci
npm run build:seo
npm run test:seo
```

To test layout and refresh social preview cards, start `python3 dev.py` on its default port in another terminal. Run `node mini-tools/seo/browser.mjs` and `node mini-tools/seo/share.mjs` with Chrome installed. The preview script captures the local guide artwork in three languages. Check the cards before committing changes.

## Edit the source

- Edit `mini/product.js` for localized player copy and features. Edit `home.html` and `lab.html` here for the two player shells. The build writes their metadata and initial HTML to `mini/index.html` and `mini/lab/index.html`.
- The Chinese player data supplies IDs, exercise cues, course order, timings, equipment and levels. Keep IDs as strings, including leading zeros. The English and Japanese text files use `id|English name|Japanese name|English cue or summary|Japanese cue or summary`. Keep the equipment and level dictionary in sync with the player.
- Update the page templates, FAQ and facts in `build.mjs`. The stylesheet lives in `mini/guide/guide.css`. Commit the generated pages, catalog, illustrations, discovery files and updated cards. When retiring an ID, remove the obsolete static output and redirect its former URL if there is a suitable replacement.
- Check the generated catalog against the visible page content. Document planned features as plans. Keep account information, browser state and usage events out of public files.

## Serving files

Serve the `mini/` directory at `/mini/` with directory indexes enabled. Serve the generated `mini/robots.txt`, `mini/sitemap.xml` and `mini/llms.txt` at the corresponding origin-root paths as well. On shared domains merge existing crawler policies and sitemaps instead of replacing unrelated rules. The sitemap URL in robots.txt is scoped to this application.

The [catalog](https://gym.aibitfun.com/mini/guide/catalog.json) includes the language, source URL, title and summary for each entry. The [plain text guide](https://gym.aibitfun.com/mini/llms.txt) points to the primary sources. Neither file guarantees indexing or inclusion in generated answers.
