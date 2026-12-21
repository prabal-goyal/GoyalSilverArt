# SEO Implementation Plan

Companion to `SEO_AUDIT_REPORT.md`. Status as of 2026-12-21. "Done" means it is implemented and checked locally with `pnpm lint`, `tsc --noEmit` and `pnpm build`, plus curl and a browser on the production server. Committed in `7fa2b60` and deployed to production on 2026-12-21.

| # | Issue | Severity | Impact | Complexity | Files | Solution | Dependencies | Testing | Status |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Products have no indexable URL (pop-up only) | Critical | High: unlocks product long-tail searches and Google Images | Medium | `src/app/{components,chains}/[slug]/page.tsx`, `src/components/product-page.tsx`, `src/lib/products.ts`, `src/lib/seo.ts` | Static product pages (`generateStaticParams`, `dynamicParams = false`), `productPageMetadata()`, gallery, spec table, CTAs, related products | None | Build lists 30 SSG paths. curl: 200, canonical, 1 H1, BreadcrumbList. Wrong category or slug gives 404 | **Done** |
| 2 | Product pages not linked for crawlers | Critical | High | Low | `src/components/product-card.tsx`, `product-lightbox.tsx`, `category-page.tsx` | Card body is now a real `<Link>` (a plain click opens the quick view). Quick view has a "View full product details" link. Category pages list grouped links | 1 | Browser: click opens the dialog, details link goes to the page, scrolling resumes, no console errors | **Done** |
| 3 | Sitemap and ItemList point at `#anchors` | High | Medium | Low | `src/app/sitemap.ts`, `src/lib/structured-data.ts` | Sitemap has 35 URLs with product images on product pages. ItemList URLs point at product pages | 1 | curl `/sitemap.xml` gives 35 `<loc>` | **Done** |
| 4 | Thin category pages | High | Medium | Low | `src/lib/products.ts` (`CATEGORY_META.guide`, `CATEGORY_GROUPS`), `category-page.tsx` | Buying-guide H2 with factual copy, grouped product links, visible breadcrumbs | 1 | Visual check on desktop | **Done** |
| 5 | vercel.app duplicate host | Medium | Low–Medium | Low | `next.config.ts` | Host-matched 308 redirect to www | Deploy | After deploy: `curl -I https://goyal-silver-art.vercel.app/` should give 308 to www | **Done**: live 308 verified after deploy |
| 6 | Default 404 page | Low | Low (UX) | Low | `src/app/not-found.tsx` | Branded 404 with category links and WhatsApp, `noindex` | None | curl `/nope` gives 404, noindex, custom H1 | **Done** |
| 7 | Duplicated gallery and spec-table code once product pages exist | Low | Maintainability | Low | `product-gallery.tsx`, `product-spec-table.tsx`, `product-lightbox.tsx` | Extracted and shared | 1 | Lint and build | **Done** |
| 8 | IndiaMART shows old address and dropped product line | Critical | High (local search, AI trust) | Low | Off-site | Client updates the IndiaMART profile and links the website | Client | Check the listing | Outstanding (client) |
| 9 | No Google Business Profile | Critical | High (Jaipur / near me searches) | Low | Off-site | Client creates and verifies it (see audit section 7) | Client | Profile live; insights | Outstanding (client) |
| 10 | FAQ shows "Draft answers" note | High | Medium (trust) | Low | `src/lib/faq.ts` | Confirm answers, set `faqNote = null` | Client; owner chose to wait | Visual | Outstanding (by decision) |
| 11 | Missing specs and descriptions for 11 chains and 4 components | High | Medium | Low | `src/lib/products.ts` | Add variants and specs as the client supplies them | Client | Build | Outstanding (client) |
| 12 | No MOQ or lead-time info | Medium | Medium (conversion) | Low | `product-page.tsx`, `faq.ts` | Add once known | Client | Visual | Outstanding (client) |
| 13 | No opening hours or geo in JSON-LD | Low | Low | Low | `src/lib/structured-data.ts`, `site-config.ts` | Add `openingHoursSpecification` and `geo` once known | Client / Google Business Profile | Rich Results Test | Outstanding (client) |
| 14 | Core Web Vitals not measured; home page HTML is 455 KB | Medium | Unknown | Medium | `src/components/home/*` | Measure with PageSpeed Insights first, then act only if needed | Deploy | PSI / CrUX | Outstanding |
| 15 | Search Console: sitemap resubmit and indexing requests | High | Speeds up indexing | Low | Off-site | Resubmit `/sitemap.xml`, inspect the category URLs | Deploy | GSC coverage | **Done** 2026-12-21: sitemap resubmitted; indexing requested for /components, /chains and the 8 homepage bestsellers (seamless ball, lobster lock, ear hook, rudraksh cap, ball, figaro, sitara and rassa chain). Check coverage in about a week |
| 16 | Consistent directory listings (JustDial, TradeIndia, ExportersIndia, Dial4Trade) | Medium | Medium | Low | Off-site | Identical name, address and phone, with the website and GSTIN | Client | Check listings | Outstanding (client) |
| 17 | Genuine reviews | Medium | Medium | Low | Off-site | Ask existing buyers; no incentives | GBP (9) | GBP review count | Outstanding (client) |
| 18 | Export, custom-manufacturing and hallmarking claims | n/a | n/a | n/a | n/a | **No claims made**; awaiting client confirmation | Client | n/a | Blocked on client |
| 19 | Workshop and team photos | Medium | Medium (trust, E-E-A-T) | Low | `src/components/home/about-section.tsx` | Add real photos | Client | Visual | Outstanding (client) |
| 20 | Product page mobile layout not checked visually | Medium | n/a | Low | n/a | Checked live at 390px width: product page, related grid and chains guide, with no horizontal overflow | Deploy | Manual | **Done** 2026-12-21 |
| 21 | Sitemap `lastmod` is always build time | Low | Low | Low | `src/app/sitemap.ts` | Leave it, or drop `lastModified` | None | n/a | Deferred |

## Not doing (and why)
- **Product schema:** no prices are shown, so Google would treat it as invalid.
- **FAQPage schema:** answers are unconfirmed, and FAQ rich results are now restricted to authoritative government and health sites.
- **City landing pages:** there is one location, so they would be doorway pages.
- **Separate silver-beads or clasps landing pages:** they would be thin and would compete with the category and product pages. Revisit if Search Console shows demand the category page isn't capturing.
- **llms.txt:** no evidence that the major assistants use it.
