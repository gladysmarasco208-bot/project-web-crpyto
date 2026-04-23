# Performance & SEO

## Performance Requirements

- Lighthouse score ≥ 90 on all metrics
- Images: Next.js `<Image>` with `webp`/`avif` format, lazy loading
- Fonts: `next/font` with `display: swap`
- Market data: SWR or React Query with 60s revalidation, skeleton loaders while fetching
- No client-side fetching on initial render for SEO-critical content (use SSG/ISR)

## SEO Requirements

- Vietnamese meta titles and descriptions on all pages
- Open Graph images for articles (auto-generated with `@vercel/og`)
- Sitemap.xml + robots.txt
- Schema.org markup for articles (Article, BreadcrumbList)
- Canonical URLs
