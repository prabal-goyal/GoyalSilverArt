# Goyal Silver Art — Project Instructions

This file gives project-specific context. Global engineering/stack defaults (TypeScript, Next.js App Router, Tailwind, shadcn/ui, RHF+Zod, pnpm, etc.) come from the user's global `~/.claude/CLAUDE.md` and still apply — this file only adds what's specific to this business/site.

## Business

**Goyal Silver Art** — supplier and wholesaler of 925 sterling silver jewellery components and silver chain, based in Jaipur, Rajasthan, India. Sole proprietorship, established 2024, GST-registered. **Does not manufacture in-house** (client, 2026-12-22): no machines, no workers, manufacturing is outsourced. Never write "manufacturer", "maker", "made by us", "workshop" or "made in Jaipur" about the business. Sells mainly in bulk to jewellery makers/wholesalers across India, **and individual customers are welcome too** (e.g. someone buying one length of chain at the shop), so never write "B2B only". IndiaMART listing (its "manufacturer" and employee details are out of date): `https://www.indiamart.com/goyalsilverart/profile.html`.

Two product lines shipping in v1 (gemstone necklace line dropped — no photos exist, see decisions below):

1. **Jewellery Components** — silver mogra wire, fish locks, clasps, moti caps
2. **Silver Chain** — ball chains, extension chains, box chains, specialty designs



### Final v1 product list (client-confirmed, 2026-08-06)

One catalog card per product (not per size variant); sizes/variants listed within the card. Pieces-per-gram figures are displayed as a spec, since B2B buyers order by weight.

**Jewellery Components** (14):

(Sizes re-confirmed by the client 2026-12-22. Larger mm sizes can be made on order for all items, smaller ones cannot.)

1. Seamless Ball — 3mm (31-32 pcs/gm), 4mm (10 pcs/gm), 5mm (5 pcs/gm)
2. Ear Post — 11mm, 13mm
3. Ear Hook (Rawa/Spring) — one standard size, no custom sizes
4. Ear Push — 4mm to 8mm
5. Mogra Wire (Dot Wire) — 28 and 30 gauge; length not known
6. Rudraksha Cap (spelling changed from "Rudraksh" 2026-12-24, id stays `rudraksh-cap`) — simple and jaali wala, 4mm to 8mm
7. Jump Ring — open and soldered, 4/5/6mm
8. Ashtpelu (same bead as "ashtapailu", confirmed 2026-12-24) — 2mm to 4mm, faceted/octagonal-cut silver bead (confirmed via reference photo `images/ashtpelu.jpeg`)
9. Fourpehlu — 2mm to 4mm (added 2026-12-19)
10. Fish Lock (Imported) — 8/10/12mm only (added 2026-12-19)
11. Lobster Lock — 8/10/12mm (added 2026-12-19)
12. Spring Lock — 5/5.5/6/7mm (added 2026-12-19)
13. Silver Wire (client calls it "Wire"; added 2026-12-22) — 20/22/24/26/28/30 gauge (gauge, not mm, confirmed 2026-12-24)
14. Bombay Screw — 5mm to 9.5mm in 0.5mm steps (added 2026-12-22)

**Silver Chain** (19):

1. Ball Chain — ball size 4/5/6/7mm
2. Mangalsutra Chain (MS Chain) (was "Mangal Sootra", id stays `mangal-sootra-chain`) — black stone 2/2.3/2.7/3mm
3. Adjustable Chain
4. Snake Chain — round and flat
5. Curb Chain (was "Curve Chain"; renamed 2026-12-19 when the client's "Curb guffing" photos confirmed it, id is now `curb-chain`)
6. Anchor Chain
7. Box Chain (one item covering the client's Box chain, Box chain 3mm, Box chain 28mtr and Box patta chilai chain photo folders; variant specs to come)
8. Dev Shree Chain
9. Figaro Chain
10. Fox Chain
11. Gori Chain
12. Hardik Chain
13. PNDC Chain
14. Rassa Chain
15. S Chain
16. Sachin Chain
17. Sitara Chain (one item covering the client's Sitara chain and Sitara oval folders)
18. TB Gol Chain (client folder said "TB Gol 24mtr"; the 24mtr is a spec, to come)
19. Motia Chain (client folder said "Motiya"; added 2026-12-22)

Items 8-18 (chains) and 9-12 (components) were added 2026-12-19 from the client's photo batch (`catalog/photos/*.zip`, extracted to `images/incoming-2026-12-18/`). **Rule from the client: when one item arrives as several folders for different specifications, it stays one catalog item; the client will supply the specs separately.** Chain sizes, the metre figures (28mtr/24mtr), "patta chilai" and "oval" stay off the site until the client works out how to standardise chain sizes (2026-12-22). Catalog scope is these 33 products only — photos that don't match one of these get set aside during triage, not cataloged under generic titles.

### Confirmed business info

- **Contact person**: Vishnu Kumar Goyal
- **WhatsApp/phone**: `+91 9413205506` (WhatsApp + calls)
- **Second phone (calls)**: `+91 9079363736`
- **Email (shown on site)**: `info@goyalsilverart.in` (GoDaddy email, set up 2026-12-19; replaced `goyalvishnu194@gmail.com` on the site)
- **Enquiry inbox**: `goyalsilverart@gmail.com` receives enquiry-form emails; the same Gmail owns Search Console, GTM (`GTM-TBMX2QWP`) and GA4 (`G-7FW5PKM1DK`, configured inside GTM)
- **Address** (updated 2026-12-19 from the client's new business card; replaces the old S7 Bichoon Market, Kishanpole Bazaar address): Goyal Silver Art, 1031, Jadiyon Ka Rasta, Opp. Ghatiwala Complex, Johari Bazar, Jaipur-302003, Rajasthan
- **GST number**: `08ACOPG8093R1ZJ` — display on About/footer
- **Purity** (confirmed 2026-12-22): components are 925 sterling. Every chain comes in 90 purity **except Mangalsutra (MS) Chain, whose purity varies with availability, so never state a figure for it** (2026-12-24, `purityVaries`); Anchor, Adjustable, Motia, Rassa, Box, Curb, Sitara and Ball Chain are **also** available in 92.5 (925). The diamond cutting versions of Anchor and Curb Chain are 92.5 (925) **only**, never 90 (`hasDiamondCutting`). Set per product with `alsoIn925` in `products.ts`, shown through `productPurity()`. Never call the other chains "925" or "sterling" in copy (product text, alts, titles, PDF catalogue).
- **Diamond cutting** (2026-12-22): Anchor and Curb Chain also come in a diamond cutting version. Client wants one product each, with the normal name plus "(Also in Diamond Cutting)", not separate products. Don't call the normal version "plain".
- **Social**: IndiaMART listing only, no other social profiles to link
- **Ordering facts** (confirmed 2026-12-22): 50 gram minimum for parcel orders (does not apply to samples, 2026-12-24), less is fine when buying at the shop; rate = labour charge for the item + silver price at time of purchase; samples can be sent and are **paid** (2026-12-24), said in the FAQ only, never on buttons, and never call them free; making/dispatch time and custom sizes/designs depend on availability, confirmed on enquiry; shop open Monday to Saturday, 11 AM to 7:30 PM. Client chose not to publish anything on delivery charges, payment terms, returns, hallmarking or GST invoices (don't promise an invoice; buyers confirm on enquiry). Delivery: most places in India, subject to the logistics company, confirmed on enquiry, so never promise "anywhere in India". Orders from abroad are welcome (2026-12-24), with rate and delivery confirmed on enquiry; don't promise shipping terms, duties or countries. Custom lengths of chain are available.
- **About copy (raw)**: established 2024; works with multiple clients across India; GST-registered; wholesale supplier.
- **Product descriptions**: placeholder one-liners for v1 (not full per-product copy)



## What this project is

A catalog + inquiry website for the business — **not e-commerce**. No cart, no checkout, no online payment, no prices shown ("contact for price" everywhere). Full implementation plan: see `PLAN.md` in this directory.

## Assets on hand

- `images/` — 90 raw WhatsApp-exported product photos (unlabeled, no EXIF/metadata) + `images/ashtpelu.jpeg` (a client-added duplicate of one existing photo, used only to identify the Ashtpelu product — same content as `WhatsApp Image 2026-07-06 at 10.10.40 PM (24).jpeg`, so dedupe accordingly). 3 of the original 90 are exact MD5 duplicates. Many show a handwritten label card in frame (e.g. "LOBSTER LOCK 16MM") — use these as real product titles where legible; generic placeholder titles otherwise.
- `images/sorted/` — one folder per product name, originals in `images/` left untouched. **Client has since curated this by hand** (pruned near-duplicates, removed the `not-in-catalog/` folder entirely, renamed `anchor-chain-guess` → `anchor-chain` confirming that guess) — treat folder contents as the source of truth over any earlier photo counts mentioned in chat history. Snake, curb and box chain identities were confirmed by the client's own labelled photo folders on 2026-12-19.
- **Photo naming in `images/sorted/<product>/` (since 2026-12-19)**: only files directly in the folder are used, in filename order, by both the website (`scripts/process-images.mjs`, max 8) and the catalogue (`catalog/photos.json`). New photos are named `NN-closeup-<original>.jpg` (product on the pink velvet: turned to run left to right and cropped around the product by `scripts/lib/product-crop.mjs`, so close-ups look consistent; **never remove the background**, the client rejected AI cut-outs on 2026-12-19 because they changed how the silver looked) or `NN-stand-<original>.jpg` (chain on a display bust or any other photo not on the velvet, only resized). Velvet photos where the silver came out blue are named `NN-closeup-bluecast-<original>.jpg`; both pipelines then turn the blue silver neutral and leave the velvet alone (client asked for this 2026-12-22). The first photo is the card cover. For the items the client re-photographed, the old WhatsApp photos were moved (not deleted) into `images/sorted/<product>/old/`, which the pipelines ignore; client chose to show only the new photos.
- **Photos are arriving incrementally** — client will keep adding to `images/sorted/<product>/` as more come in; this is an ongoing side-channel, not a one-time delivery. Target is a minimum of 3 photos per product (hero + backup/angle shots) so the product modal always has a good option and room for a small thumbnail gallery later. Every product has had new photos since 2026-12-22, when Mogra Wire, Jump Ring, Mangal Sootra Chain and Adjustable Chain were re-photographed and moved back from the end of their category to their normal order.
- `images/shopPhotos/` — client's photos of the shop (2026-12-22, git-ignored). Two are cropped into `public/images/shop/` for the About section (`shop-photos.tsx`). Don't publish the other two: one shows the security camera and router, the other clutter.
- **Logo files** (new logo chosen by the client 2026-12-23): a gold A standing behind a maroon "GS", inside a ring. The mark is defined once in `src/lib/logo-geometry.ts`; `src/components/logo.tsx` draws it live in the header and footer, and `node scripts/make-logo-assets.mjs` regenerates every image file from it (favicon, Apple icon, `public/logo*.png`, `public/logo.jpeg`, link preview). The PDF catalogue cover uses `public/logo-stacked.png`. Never edit those images by hand. The old black "GS" logo is only in git history.



## Key decisions already made (don't re-litigate without asking)

- **Contact mechanism**: WhatsApp click-to-chat links (`wa.me/919413205506`) as the primary CTA everywhere. The enquiry form (home page and `/contact`) emails the enquiry via a server action, sending through the `info@` mailbox over GoDaddy SMTP (`nodemailer`, password in the `SMTP_PASSWORD` env var, see `.env.example`) to `goyalsilverart@gmail.com`, then offers WhatsApp; if sending fails it falls back to a prefilled WhatsApp message. Spam: hidden honeypot field + minimum fill time; reCAPTCHA v3 not added yet.
- **Product detail UI** (changed 2026-12-21 after the SEO audit, see `SEO_AUDIT_REPORT.md`): every product has its own static page at `/components/<id>` or `/chains/<id>` (`productPath()` in `products.ts`), so product searches can land on it. The quick-view modal stays: a product card is a real link to the page, but a plain click opens the modal, and the modal links to the full page. Product `id`s are URLs now, so never rename one without adding a redirect.
- **Hosting**: Vercel. Custom domain `goyalsilverart.in` (bought by the client on GoDaddy, 2026-12-19); `www.goyalsilverart.in` is the canonical URL (`siteConfig.url`); Vercel 308-redirects the bare `goyalsilverart.in` to it (Vercel's default, set up by the client 2026-12-19). Keep the two in sync if either changes. DNS lives at GoDaddy (A `@` + CNAME `www` pointing at Vercel); the old `goyal-silver-art.vercel.app` URL 308-redirects to www via a host rule in `next.config.ts` (added 2026-12-21).
- **Product data**: lives in `src/lib/products.ts` as a plain typed TS array (not JSON, not a CMS/DB) — deliberately simple so the client can hand-edit titles/descriptions later with compiler-checked shape.
- **Gemstone Necklace category dropped from v1**: no photos exist and client confirmed removing it rather than shipping a "coming soon" page. Site ships with 2 categories only. Revisit if the client supplies photos later.
- **Logo**: the client replaced the original black "GS" logo with the GSA monogram on 2026-12-23. They picked the version where the A runs behind the letters over a cleaned-up one with the A cut away, so keep it that way. Logo colours are maroon `#5e1022` and gold `#a87b32`. The old tagline "Est. Fine Silver Craftsmanship" was dropped, since the business does not manufacture.
- **SEO/content approach (confirmed 2026-08-06)**: target India-wide B2B search (not Jaipur-only) — e.g. "silver jewellery findings wholesale supplier India", "925 silver components supplier". No real keyword data from the client (IndiaMART leads, ads) exists yet, so keywords are Claude's inferred best-effort, not research-backed — revisit once real search/analytics data exists. Tone: plain, direct, trade-language copy — no marketing fluff.
- **Build sequencing**: not a strict "photos → content → design → build" waterfall. Two parallel tracks instead — (1) scaffold + real content go in now, independent of photo completeness; (2) photos keep arriving incrementally into `images/sorted/`. Pages get built with real copy from the start so design gets reviewed against near-final content, not lorem ipsum, avoiding a late big-bang rework. No dedicated "content writer" subagent — the site is small enough (~5 routes, 33 one-line product descriptions) that a fresh subagent would cost more (re-deriving context) than it saves; Claude writes content directly as part of each milestone.
- **Strict, type-checked ESLint.** `typescript-eslint`'s `strictTypeChecked` + `stylisticTypeChecked` configs are layered on top of `eslint-config-next` in `eslint.config.mjs` (needs real type info — `parserOptions.projectService: true`, scoped to `**/*.ts`/`**/*.tsx`). Catches unsafe `any`, unhandled promises, unnecessary type assertions/conditions, etc. `src/components/ui/**` (shadcn-generated, vendored) is exempted from the type-checked layer via `tseslint.configs.disableTypeChecked` — hand-tuning generated code to satisfy our own strictness would fight every future `shadcn add`/update; it still gets the base Next.js + TS rules.
- **No raw `<a>` or `<img>` tags — ever.** Enforced by an ESLint `no-restricted-syntax` rule in `eslint.config.mjs` (errors on `<a>`; `<img>` is also caught by `eslint-config-next`'s built-in `@next/next/no-img-element`). Always use `next/link`'s `Link` and `next/image`'s `Image` instead — `Link` works fine for external URLs, `tel:`, and `mailto:` hrefs too, it just renders a plain `<a>` under the hood without SPA client-navigation for those cases. For non-native-button elements rendered via a shadcn `Button`'s `render` prop (e.g. `render={<Link .../>}`), pass `nativeButton={false}` or Base UI logs a console warning.



## Content style rules

- **Button text (client, 2026-12-24)**: short and inviting, two or three words ("Get a quote", "Request a sample", "Call us"). No phone numbers, prices, conditions or off-putting words like "paid" on buttons.

- **Buyers' names (2026-12-24)**: the trade name stays the product `title`; names buyers type into Google go in `alsoCalled` in `products.ts`. The first one joins the product page heading and Google title. Only add real synonyms.

- **No em dashes (—) anywhere in shipped content or metadata** (confirmed 2026-08-10): not in page copy, not in meta titles/descriptions, not in OpenGraph/Twitter card text, not in FAQ or product copy. Applies to real site content and to the homepage mockups being iterated in this phase. Use a period, comma, colon, or a middle dot (`·`, already used as a separator in title templates, e.g. `src/lib/seo.ts` and `layout.tsx`) instead. Code comments are unaffected, this is about text a visitor or a search engine actually sees.

## Still needed from the client

- Nothing blocking the build — client explicitly authorized proceeding on assumptions, to be corrected later (2026-08-06).
- Open/ongoing: custom domain (deferred by client), full per-product descriptions vs. v1 placeholder one-liners, photos trickling in for under-photographed products, and **sizes/specs for the items added 2026-12-19** (and for the merged Box Chain / Sitara Chain / Snake Chain variants), which the client will send separately.

