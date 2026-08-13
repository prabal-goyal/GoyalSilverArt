# Goyal Silver Art — Project Instructions

This file gives project-specific context. Global engineering/stack defaults (TypeScript, Next.js App Router, Tailwind, shadcn/ui, RHF+Zod, pnpm, etc.) come from the user's global `~/.claude/CLAUDE.md` and still apply — this file only adds what's specific to this business/site.

## Business

**Goyal Silver Art** — B2B manufacturer and supplier of 925 sterling silver jewellery components, based in Jaipur, Rajasthan, India. Sole proprietorship, established 2024, GST-registered, ~10 employees. Sells only to B2B buyers (other jewellery makers/wholesalers, not consumers) across India, bulk/wholesale — currently only through an IndiaMART listing. Source: `https://www.indiamart.com/goyalsilverart/profile.html`.

Two product lines shipping in v1 (gemstone necklace line dropped — no photos exist, see decisions below):

1. **Jewellery Components** — silver mogra wire, fish locks, clasps, moti caps
2. **Silver Chain** — ball chains, extension chains, box chains, specialty designs



### Final v1 product list (client-confirmed, 2026-08-06)

One catalog card per product (not per size variant); sizes/variants listed within the card. Pieces-per-gram figures are displayed as a spec, since B2B buyers order by weight.

**Jewellery Components** (8):

1. Seamless Ball — 3mm (~31-32 pcs/gm, ~26 pcs/gm, ~15-16 pcs/gm variants), 4mm (~10 pcs/gm, ~9 pcs/gm), 5mm (~5 pcs/gm, ~3-4 pcs/gm)
2. Ear Post — 11mm, 13mm
3. Ear Hook (Rawa/Spring)
4. Ear Push — 4mm to 8mm
5. Mogra Wire — 28-30 gauge
6. Rudraksh Cap — 4mm to 8mm
7. Jump Ring — 3mm to 8mm
8. Ashtpelu — faceted/octagonal-cut silver bead (confirmed via reference photo `images/ashtpelu.jpeg`)

**Silver Chain** (7):

1. Ball Chain
2. Mangal Sootra Chain (MS Chain)
3. Adjustable Chain
4. Snake Chain
5. Curve Chain
6. Anchor Chain
7. Box Chain

Catalog scope is these 15 products only — photos in `images/` that don't match one of these get set aside during triage, not cataloged under generic titles.

### Confirmed business info

- **WhatsApp/phone**: `+91 9413205506`
- **Email**: `goyalvishnu194@gmail.com`
- **Address**: Goyal Silver Art, S7, Bichoon Market, Kishanpole Bazaar, Jaipur
- **GST number**: `08ACOPG8093R1ZJ` — display on About/footer
- **Social**: IndiaMART listing only, no other social profiles to link
- **About copy (raw, to be lightly edited into page prose)**: B2B buyers only; established 2024; works with multiple clients across India; deals in 925 sterling silver; GST-registered; bulk/wholesale; manufacturer and supplier.
- **Product descriptions**: placeholder one-liners for v1 (not full per-product copy)



## What this project is

A catalog + inquiry website for the business — **not e-commerce**. No cart, no checkout, no online payment, no prices shown ("contact for price" everywhere). Full implementation plan: see `PLAN.md` in this directory.

## Assets on hand

- `images/` — 90 raw WhatsApp-exported product photos (unlabeled, no EXIF/metadata) + `images/ashtpelu.jpeg` (a client-added duplicate of one existing photo, used only to identify the Ashtpelu product — same content as `WhatsApp Image 2026-07-06 at 10.10.40 PM (24).jpeg`, so dedupe accordingly). 3 of the original 90 are exact MD5 duplicates. Many show a handwritten label card in frame (e.g. "LOBSTER LOCK 16MM") — use these as real product titles where legible; generic placeholder titles otherwise.
- `images/sorted/` — one folder per product name, originals in `images/` left untouched. **Client has since curated this by hand** (pruned near-duplicates, removed the `not-in-catalog/` folder entirely, renamed `anchor-chain-guess` → `anchor-chain` confirming that guess) — treat folder contents as the source of truth over any earlier photo counts mentioned in chat history. **`snake-chain`, `curve-chain`, `box-chain` are Claude's best-guess identifications, not yet client-confirmed** (client said "assume yourself, I will correct you later if needed" on 2026-08-06, so the `-guess` suffix was dropped and `products.ts` built against these assumptions) — if the client corrects one, re-run `scripts/process-images.mjs` after fixing the folder name/contents and update the matching entry in `products.ts`. `box-chain` is currently empty (0 photos) regardless of the identity question.
- **Photos are arriving incrementally** — client will keep adding to `images/sorted/<product>/` as more come in; this is an ongoing side-channel, not a one-time delivery. Target is a minimum of 3 photos per product (hero + backup/angle shots) so the product modal always has a good option and room for a small thumbnail gallery later. As of 2026-08-06, below target: **Seamless Ball (0), Box Chain (0)**, Anchor/Curve/Snake Chain (1 each), Adjustable Chain / Ball Chain / Mangal Sootra Chain / Rudraksh Cap (2 each).
- `public/logo.jpeg` — real logo supplied by client (circular "GS" monogram + "GOYAL SILVER ART" wordmark, black/white/silver, transparent-ish light background). Use this instead of a text wordmark placeholder in header/footer. Also copied to `src/app/icon.jpeg` so Next.js auto-generates the favicon from it (no separate crop done — the source is already a square canvas with the mark centered, so it reads fine shrunk down; a properly optimized/cropped favicon derivative is a nice-to-have, not blocking). Former `assets/` folder and the duplicate root `LOGO.jpg` were removed — this is now the single canonical copy.



## Key decisions already made (don't re-litigate without asking)

- **Contact mechanism**: WhatsApp click-to-chat links (`wa.me/919413205506`) as the primary CTA everywhere; a `/contact` form as secondary, submitting via `mailto:` fallback (no transactional email API/account exists yet — that's a deliberate v1 simplification, not an oversight).
- **Product detail UI**: a modal/dialog on the category grid, not per-product routes — keeps v1 to routes given placeholder data. Product `id`s are stable so this can migrate to `/products/[slug]` later if needed.
- **Hosting**: Vercel, default `*.vercel.app` URL. Custom domain decision deferred — client will decide later; don't buy/configure one without being asked.
- **Product data**: lives in `src/lib/products.ts` as a plain typed TS array (not JSON, not a CMS/DB) — deliberately simple so the client can hand-edit titles/descriptions later with compiler-checked shape.
- **Gemstone Necklace category dropped from v1**: no photos exist and client confirmed removing it rather than shipping a "coming soon" page. Site ships with 2 categories only. Revisit if the client supplies photos later.
- **Logo**: real logo provided (`public/logo.jpeg`, also at `src/app/icon.jpeg` for the favicon) — use it in header/footer instead of a text wordmark. Brand colors follow the logo's black/white/silver palette rather than a picked accent color; confirm exact palette during scaffold/design pass.
- **SEO/content approach (confirmed 2026-08-06)**: target India-wide B2B search (not Jaipur-only) — e.g. "silver jewellery findings wholesale supplier India", "925 silver components manufacturer". No real keyword data from the client (IndiaMART leads, ads) exists yet, so keywords are Claude's inferred best-effort, not research-backed — revisit once real search/analytics data exists. Tone: plain, direct, trade-language copy — no marketing fluff.
- **Build sequencing**: not a strict "photos → content → design → build" waterfall. Two parallel tracks instead — (1) scaffold + real content go in now, independent of photo completeness; (2) photos keep arriving incrementally into `images/sorted/`. Pages get built with real copy from the start so design gets reviewed against near-final content, not lorem ipsum, avoiding a late big-bang rework. No dedicated "content writer" subagent — the site is small enough (~5 routes, 15 one-line product descriptions) that a fresh subagent would cost more (re-deriving context) than it saves; Claude writes content directly as part of each milestone.
- **Strict, type-checked ESLint.** `typescript-eslint`'s `strictTypeChecked` + `stylisticTypeChecked` configs are layered on top of `eslint-config-next` in `eslint.config.mjs` (needs real type info — `parserOptions.projectService: true`, scoped to `**/*.ts`/`**/*.tsx`). Catches unsafe `any`, unhandled promises, unnecessary type assertions/conditions, etc. `src/components/ui/**` (shadcn-generated, vendored) is exempted from the type-checked layer via `tseslint.configs.disableTypeChecked` — hand-tuning generated code to satisfy our own strictness would fight every future `shadcn add`/update; it still gets the base Next.js + TS rules.
- **No raw `<a>` or `<img>` tags — ever.** Enforced by an ESLint `no-restricted-syntax` rule in `eslint.config.mjs` (errors on `<a>`; `<img>` is also caught by `eslint-config-next`'s built-in `@next/next/no-img-element`). Always use `next/link`'s `Link` and `next/image`'s `Image` instead — `Link` works fine for external URLs, `tel:`, and `mailto:` hrefs too, it just renders a plain `<a>` under the hood without SPA client-navigation for those cases. For non-native-button elements rendered via a shadcn `Button`'s `render` prop (e.g. `render={<Link .../>}`), pass `nativeButton={false}` or Base UI logs a console warning.



## Content style rules

- **No em dashes (—) anywhere in shipped content or metadata** (confirmed 2026-08-10): not in page copy, not in meta titles/descriptions, not in OpenGraph/Twitter card text, not in FAQ or product copy. Applies to real site content and to the homepage mockups being iterated in this phase. Use a period, comma, colon, or a middle dot (`·`, already used as a separator in title templates, e.g. `src/lib/seo.ts` and `layout.tsx`) instead. Code comments are unaffected, this is about text a visitor or a search engine actually sees.

## Still needed from the client

- Nothing blocking the build — client explicitly authorized proceeding on assumptions, to be corrected later (2026-08-06).
- Open/ongoing: custom domain (deferred by client), full per-product descriptions vs. v1 placeholder one-liners, photos trickling in for under-photographed products, and **unconfirmed identity of `snake-chain`/`curve-chain`/`box-chain`** (see Assets section above) — these are live in `products.ts` as assumptions, not verified facts.

