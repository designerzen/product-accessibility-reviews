# Product accessibility reviews

A static Astro site, powered by Astro’s built-in Vite development server and build pipeline. Review content lives in Markdown with validated frontmatter. No client-side JavaScript is required for the current pages.

## Develop

```sh
pnpm install
pnpm dev
```

Astro prints the local development URL, normally `http://localhost:4321`.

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

Run `pnpm build` and deploy `dist/` to a static host. Set `site` in `astro.config.mjs` to the production URL when a domain is chosen.
