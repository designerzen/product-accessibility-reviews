# Product accessibility reviews

A static Astro site with research-informed commentaries on product access and inclusion, a linked research archive, and product reviews. Review content lives in Markdown with validated frontmatter. All research records are available through static numbered pages; client-side search adds filters and pagination. The optional theme toggle saves a preference locally.

## Research commentaries and archive

Edit `src/lib/research.ts` to add commentaries and peer-reviewed papers. Each evidence paragraph names its supporting paper IDs; the homepage renders these as superscript links to the papers’ DOIs. The `/research/` archive derives related topics from those same IDs, so citations and backlinks stay connected. Append papers to preserve existing reference numbers. Use stable IDs to preserve archive anchors.

Record authors, publication details, study type, a concise summary and limitations for each paper. Keep findings distinct from editorial design suggestions, and verify bibliographic details against publisher or university records. Open reading links are optional. Music Education Works is an editorial reference, not a peer-reviewed source. RIX Centre research and Jonathan Rix’s participation review are identified separately.

### Large research library

`src/data/research-corpus.json` stores thousands of DOI-deduplicated bibliographic records retrieved from Crossref. The reproducible importer runs 56 title searches across 15 topic collections, requires title-level relevance plus DOI, authors, journal and date, and excludes obvious corrections, retractions and irrelevant molecular-accessibility matches. Records are discovery material: Crossref’s `journal-article` type does not establish peer review, research quality or applicability. The site labels these separately from the checked commentary sources and does not invent paper summaries.

Rebuild the corpus with Python’s standard library:

```sh
python scripts/import-research.py --rows 500 --cutoff 2026-11-28
pnpm test
pnpm check
pnpm build
```

The importer uses two concurrent requests with retries and caches API responses in `tmp/research-import/`. Cached queries resume without another request. Set a later cutoff when intentionally updating the archive. The imported JSON records search URLs, import time and failed requests; a run with fewer than 2,000 accepted records leaves the previous corpus intact. Review title samples after changing search rules. Relevance-ranked retrieval is not exhaustive and topic matches need further screening before use as evidence.

`src/lib/corpus.ts` merges those records with checked commentary sources and derives topic counts. `/research/catalogue.json` provides the merged catalogue and permanent links; `/research/provenance.json` records the import method and searches. `/research/page/1/` onward exposes every record without JavaScript, 40 per page. Search supports title, author, journal, year and DOI, with topic, source-status and sort filters. All metadata is rendered as text rather than HTML. No abstracts or full-text articles are republished.

## Develop

```sh
pnpm install
pnpm dev
```

Astro prints the local development URL, normally `http://localhost:4321/`.

```sh
pnpm check    # Astro and TypeScript diagnostics
pnpm build    # Generate the static site in dist/
pnpm preview  # Serve the production build locally
```

Use a Node.js version supported by the installed Astro release.

## Add a review

1. Copy `templates/review.md` into `src/content/reviews/` with a descriptive filename, such as `product-name.md`.
2. Fill in the frontmatter and review content. The suggested headings are optional; use the structure that fits the supplied review.
3. Set `draft: false` when ready to publish. Drafts are excluded from both the homepage’s product reviews section and generated review routes.
4. Run `pnpm check` and `pnpm build`.

The filename determines the URL: `product-name.md` becomes `/reviews/product-name/`. Published reviews appear on the homepage in descending review-date order. Level-two headings generate the review’s contents navigation.

The template stays outside the content collection so no example findings appear as real reviews.

## Structure

- `src/content.config.ts` — review metadata schema and Markdown loader
- `src/content/reviews/` — product reviews
- `src/layouts/BaseLayout.astro` — shared document, navigation, and footer
- `src/lib/research.ts` — shared papers, commentaries and topic relationships
- `src/components/ResearchReference.astro` — labelled superscript DOI links
- `src/pages/index.astro` — commentary series and product review library
- `src/pages/research.astro` — paper archive, study context and topic directory
- `src/pages/reviews/[...id].astro` — generated review pages
- `src/styles/global.css` — responsive styles and keyboard focus treatments

The scaffold includes semantic landmarks, a skip link, visible keyboard focus, reduced-motion support, and responsive layouts. These are starting points, not an accessibility conformance claim.

## Deploy

The GitHub Actions workflow in `.github/workflows/deploy.yml` checks, builds, and deploys the site to GitHub Pages on pushes to `main`. It can also be run manually from the Actions tab. The build uses Node.js 24 and pnpm 12.15.0.

In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Push the workflow and site files to `main` to trigger the first deployment.

The GitHub Pages URL is `https://designerzen.github.io/product-accessibility-reviews/`. The workflow sets `SITE_URL` and `BASE_PATH` for that address. Internal navigation uses `import.meta.env.BASE_URL`; the ROLI review uses image links relative to its review route so images also work beneath the repository prefix.

For Cloudflare Pages, use `pnpm build` as the build command and `dist` as the output directory. The default build serves at the root of `https://product-accessibility-reviews.pages.dev/`; no base-path environment variable is needed. Redeploy after changing these settings or the Astro configuration.

For another static host, run `pnpm build` and deploy `dist/`. Set `SITE_URL` to the production origin and, only when hosting under a subdirectory, set `BASE_PATH` to that directory (for example `/product-accessibility-reviews`).
