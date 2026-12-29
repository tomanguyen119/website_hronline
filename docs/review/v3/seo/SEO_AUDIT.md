# Technical SEO audit, v3 build (27/12/2026)

I built with `SKIP_FIGURE_IMAGES=1 npm run build`: 916 HTML files, 808 indexable, 108 noindex, 808 sitemap URLs.

The crawler is `/tmp/claude-0/s/188132191719/scratchpad/seo/crawl.py`. Run it with `python3 -I crawl.py web/dist out.json`. It checks:
- title and meta description length and uniqueness
- self canonical
- hreflang: reciprocity and x-default
- the noindex set
- that og:image files exist
- JSON-LD: it parses, and the node shapes are as expected
- internal links to noindex or alias URLs
- sitemap and robots.txt

## Results after the fixes

| Check | Result |
|---|---|
| Duplicate titles / descriptions | 0 / 0 |
| Self canonical on indexable pages | 808/808. Alias and quiz-result pages have their canonical set to the target page. |
| hreflang vi-VN / en / x-default, reciprocal, targets indexable | 808/808 |
| noindex set | Only aliases and thin pages: 52 old agent URLs, 52 quiz-result share pages, thank-you, certificate, verify-certificate and 404. |
| og:image file exists in dist | 916/916 |
| JSON-LD parses | 916/916 |
| Organization | On 914 pages, with `parentOrganization` = Công ty TNHH Công nghệ xFlow, `taxID`/`vatID` 0319263941 and `legalName`. |
| BreadcrumbList | On every page except home. Aliases now use the canonical trail. |
| FAQPage | Only where the FAQ is visible (754 pages) |
| Article (blog) | 424/424 name Nguyễn Thành Danh. There is also a WebPage node with `reviewedBy` and `lastReviewed`. |
| SoftwareApplication | On home and product (4 pages). Has an Offer with no price, no `aggregateRating` and no `review`. |
| Internal links from indexable pages to noindex/alias | 0 to aliases. 2 are functional links (quiz hub → verify-certificate), which is acceptable. |
| Sitemap | Indexable canonical URLs only (808). Aliases and `canonicalId` pages are excluded. `robots.txt` → `/sitemap.xml`. |
| New pages in sitemap with reciprocal hreflang | The data-migration campaign (1×2), the 20 agents (20×2), the 12 guides (12×2) and the 21 industries (21×2) all pass. |

## Fixes (systemic, in code)

1. **Organization JSON-LD** (`web/src/seo/head.ts`): added the legal entity's `@id`, `legalName`, `taxID`/`vatID` (MSDN) and founding date. Before this, no page carried the MSDN.
2. **Article JSON-LD**:
   - `author` is still the visible byline, "Đội ngũ HROnline", as an Organization.
   - Added `editor` and a WebPage node with `reviewedBy` = Person Nguyễn Thành Danh (`site.reviewer`, shown on the page as "Thẩm định"), plus `lastReviewed`.
   - Added `@id` `#article`.
   - Before this, 0/424 articles named the reviewer.
3. **Story Article `image`**: stories without a cover (6 pages) now fall back to the brand OG card. Before, `image` was missing.
4. **Breadcrumbs of alias pages**: the trail and BreadcrumbList now name the canonical agent URL instead of the alias. Before, there were 52 breadcrumb items pointing to noindex URLs.
5. **Title suffix**: " | HROnline" is added to article and story titles only when the result stays at 65 characters or fewer. This brought over-length titles down from 565 to 300; the rest are content (see below).
6. **Sitemap** (`web/scripts/prerender.mjs`):
   - Excludes `alias` and `canonicalId` pages explicitly.
   - `<lastmod>` is now the page's own date (`dateModified`/`datePublished`) on article, story and knowledge detail pages (458 URLs) and is omitted elsewhere. Before, every URL got the build date.
7. **Route flag** (`web/src/i18n/routes.ts`): added `alias?: boolean` and set it on the 26 old agent slugs (52 URLs). No slugs changed.

## Server-side 301s

`web/scripts/alias-redirects.mjs` runs at the end of every prerender. It writes one 301 for each alias URL and locale, from `canonicalId`. Each goes to its own agent page in the same language. The script refuses an alias that points to the home page or to a noindex page.

- **nginx**: block `# BEGIN/END alias-redirects` in `deploy/nginx/hronline.vn.conf`.
  - Rules are `location ~* ^/old/?$ { return 301 …$is_args$args; }`: case-insensitive, and the query string is kept.
- **IIS**: block `<!-- BEGIN/END alias-redirects -->` in `deploy/windows/web.config`.
  - It sits after `no-trailing-slash` and before `legacy-gone`/`legacy-redirects`.
  - `appendQueryString`; matching ignores case.
- **`docs/seo-redirect-map.csv`**: 52 rows with the reason `in-app alias …`.
  - `tools/seo/build_redirect_map.py` rewrites this file without them. The next build puts them back.
- **The legacy map is unchanged**: `hronline-redirects*.conf` and `redirects.config` are not touched.

**Pre-existing deploy bug, fixed**: `nginx -t` failed on the legacy map: `could not build map_hash … map_hash_bucket_size: 64`. Some keys are about 170 bytes long.
- New file: `deploy/nginx/hronline-00-http.conf` (`map_hash_bucket_size 256;`).
- It must be copied to `/etc/nginx/conf.d/` together with the map file. The `00` makes it load first.
- **Owner/docs action**: add `sudo cp hronline-00-http.conf /etc/nginx/conf.d/` to step 10 of `docs/DEPLOYMENT.md`. That file is outside my scope.

**Verification**:
- **nginx 1.24, real server on dist**:
  - `nginx -t` is OK.
  - All 52 aliases return `301 → target?x=1`, and every target returns 200. Uppercase and trailing-slash variants also work.
  - All 185 legacy 301s still match the CSV. 410s still work, and kept legacy URLs return 200.
- **IIS**:
  - `web.config` and `redirects.config` parse as XML.
  - Rule names are unique.
  - A simulated rule walk sends all 52 aliases, in lower and upper case, to the right target.
  - There are no key collisions with the legacy map.

## Not changed (acceptable / by design)

- Quiz-result pages are share pages (noindex, follow; canonical = the quiz). They are not aliases, so they get no redirect.
- The quiz hubs link to verify-certificate, which is noindex. This is a functional link.
- Breadcrumbs on noindex utility pages refer to themselves. This is harmless.
- SoftwareApplication has no price or rating on purpose (quote-only, no invented ratings). It will therefore not get a review-star rich result.

## Human edits needed (content; not edited)

The full list, with URL, length and current text, is in `docs/review/v3/seo/human-edit-list.csv`.

- **Titles over 65 characters (296)**:
  - VI articles (around 86): titles are long even without the suffix.
  - EN articles: 48
  - Industry pages (`metaTitle` in `content/*/industries.ts`): 43
  - Law pages (`src/knowledge`): 46
  - Agent pages (`agentDetails` `metaTitle`): 35. The worst is `/agentic-ai/giam-sat-bao-mat` at 77.
  - Templates: 27
  - Stories: 5
  - Tools / quizzes: 6
- **Titles under 30 characters (4)**: these quiz pages need a descriptive title.
  - `/trac-nghiem-nhan-su/bhxh-bhyt-bhtn`
  - `/trac-nghiem-nhan-su/luat-lao-dong-2026`
  - `/trac-nghiem-nhan-su/thue-tncn-cho-hr`
  - `/trac-nghiem-nhan-su/tien-luong-cb`
- **Meta descriptions over 160 characters (174, 106 of them EN)**:
  - Industry pages: 41
  - VI articles and other pages: 30
  - Agent pages: 29
  - EN articles: 20
  - Modules: 20
  - Law pages: 19
  - Templates: 9
  - Quizzes / tools: 6
- **Priority**: agent and industry pages first (new in v3, high intent), then pillar articles. Aim for 50–60 characters for titles and 120–155 for descriptions. Keep slugs unchanged.
