# Product accessibility reviews

A static Astro site, powered by Astro’s built-in Vite development server and build pipeline. Review content lives in Markdown with validated frontmatter. No client-side JavaScript is required for the current pages.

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
3. Set `draft: false` when ready to publish. Drafts are excluded from both the index and generated review routes.
4. Run `pnpm check` and `pnpm build`.

The filename determines the URL: `product-name.md` becomes `/reviews/product-name/`. Published reviews appear on the homepage in descending review-date order. Level-two headings generate the review’s contents navigation.

The library starts empty. The template stays outside the content collection so no example findings appear as real reviews.

## Structure

- `src/content.config.ts` — review metadata schema and Markdown loader
- `src/content/reviews/` — product reviews
- `src/layouts/BaseLayout.astro` — shared document, navigation, and footer
- `src/pages/index.astro` — review library and empty state
- `src/pages/reviews/[...id].astro` — generated review pages
- `src/styles/global.css` — responsive styles and keyboard focus treatments

The scaffold includes semantic landmarks, a skip link, visible keyboard focus, reduced-motion support, and responsive layouts. These are starting points, not an accessibility conformance claim.

## Deploy

The GitHub Actions workflow in `.github/workflows/deploy.yml` checks, builds, and deploys the site to GitHub Pages on pushes to `main`. It can also be run manually from the Actions tab. The build uses Node.js 24 and pnpm 12.15.0.

In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Push the workflow and site files to `main` to trigger the first deployment.

The GitHub Pages URL is `https://designerzen.github.io/product-accessibility-reviews/`. The workflow sets `SITE_URL` and `BASE_PATH` for that address. Internal navigation uses `import.meta.env.BASE_URL`; the ROLI review uses image links relative to its review route so images also work beneath the repository prefix.

For Cloudflare Pages, use `pnpm build` as the build command and `dist` as the output directory. The default build serves at the root of `https://product-accessibility-reviews.pages.dev/`; no base-path environment variable is needed. Redeploy after changing these settings or the Astro configuration.

For another static host, run `pnpm build` and deploy `dist/`. Set `SITE_URL` to the production origin and, only when hosting under a subdirectory, set `BASE_PATH` to that directory (for example `/product-accessibility-reviews`).
