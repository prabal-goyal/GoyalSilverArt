# Goyal Silver Art — Website Build

## Context
Goyal Silver Art is a small Jaipur-based B2B manufacturer/supplier of 925 sterling silver jewellery components (findings, chains) that currently only sells through IndiaMART. The user wants a proper website. This is a **greenfield build** — `E:\GoyalSilverArt` has no code, no git repo, no README; assets present are `E:\GoyalSilverArt\images\` (90 raw, unlabeled WhatsApp-exported product photos) and `E:\GoyalSilverArt\assets\logo.jpeg` (real logo).

Confirmed direction from the user:
- **Catalog + inquiry site**, not e-commerce — no cart, no online payment, no price data.
- **"Contact for price"** everywhere.
- **90 photos auto-organized** into the 2 categories the site ships with (Jewellery Components / Silver Chain), with real titles transcribed from handwritten label cards visible in-frame where legible, generic placeholders elsewhere.
- **Gemstone Necklace category dropped from v1** — no gemstone photos exist and the client confirmed removing the category rather than shipping a "coming soon" page.
- **Hosted on Vercel**, using this project's default stack: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form + Zod.

An actual image inspection (MD5 + visual sample of ~12 photos) during planning found: 3 exact-duplicate photos (dedupe during import), most sampled shots are macro component photos on felt/velvet often with a handwritten label card in frame (e.g. "LOBSTER LOCK 16MM", "EARING HOOK – RABA"), and no gemstone necklace shots in the sample — confirming the decisions above are grounded in the real asset, not assumptions.

**All business info and the final product list are now confirmed by the client** — real WhatsApp number, email, address, GST number, About copy, real logo (`public/logo.jpeg`), and the exact 15-product catalog (8 Components + 7 Chain) are in hand (see `CLAUDE.md` for the full list). No more `TODO` placeholders needed in `site-config.ts`. Nothing is blocking the start of Milestone 2.

**Milestone 1 is fully done**: scaffold, shadcn init, asset cleanup, `site-config.ts`, folder structure, header/footer (+ mobile nav sheet), home page hero, and stub pages for `/components` `/chains` `/about` `/contact` are all in place — see `CLAUDE.md` for current repo state (git initialized, remote added, `/commit` skill in place, logo consolidated into `public/logo.jpeg` + `src/app/icon.jpeg`, ESLint rule banning raw `<a>`/`<img>`). `pnpm build` and `pnpm lint` both pass; verified visually with Playwright screenshots (no console errors). Ready for Milestone 2.

## Stack & Scaffolding
- `npx create-next-app@latest .` — TypeScript, ESLint, Tailwind, `src/` dir, App Router, `@/*` import alias.
- `npx shadcn@latest init` — neutral/slate base, tuned toward the logo's black/white/silver palette (exact accent TBD during scaffold).
- shadcn components added as needed: `button`, `card`, `dialog`, `input`, `textarea`, `label`, `form`, `badge`, `separator`, `aspect-ratio`, `skeleton`, `sheet` (for mobile nav).
- `react-hook-form`, `zod`, `@hookform/resolvers`.
- `git init` + initial commit once scaffold builds.
- Raw photos stay backed up untouched in `scripts/source-images/`; only processed/renamed/compressed copies go into `public/`.

## Folder structure
```
src/
  app/
    layout.tsx, page.tsx (home)
    components/page.tsx            → Jewellery Components category
    chains/page.tsx                → Silver Chain category
    about/page.tsx
    contact/page.tsx
  components/
    ui/                            (shadcn generated)
    site-header.tsx, site-footer.tsx, mobile-nav.tsx (client)
    product-card.tsx, product-grid.tsx, product-lightbox.tsx (client)
    whatsapp-cta-button.tsx, contact-form.tsx (client)
  lib/
    products.ts       — typed product data (see below)
    site-config.ts     — real business info (phone, email, address, GST, social)
    utils.ts           — shadcn cn() helper
public/images/products/{components,chains}/...
public/logo.jpeg (done) + src/app/icon.jpeg (done, doubles as favicon source)
scripts/source-images/  — untouched backup of original 90 jpegs (not yet moved — still at images/, see CLAUDE.md)
```

## Site map
- **Home (`/`)** — hero + one-line value prop, 2 category tiles, short trust strip (GST-registered, Jaipur-based, B2B/bulk, 925 sterling silver), WhatsApp CTA.
- **Category pages** (`/components`, `/chains`) — Server Component grid of `ProductCard`s.
- **Product detail = modal**, not a separate route: clicking a card opens a shadcn `Dialog` with larger image, title, placeholder one-liner description, WhatsApp CTA prefilled with the product title, and an "Enquire" link to `/contact?product=<id>`. Keeps v1 to 5 routes; data already has stable `id`s so this can migrate to `/products/[slug]` later if needed.
- **About (`/about`)** — company story built from the client-supplied copy: established 2024, B2B-only, 925 sterling silver, GST-registered manufacturer/supplier working with clients across India.
- **Contact (`/contact`)** — `ContactForm` (RHF + Zod: name, phone, optional email, message, optional prefilled product) + WhatsApp link + real address/phone/email/GST.

## Image pipeline & product data
1. Manual visual triage of all 90 photos, matching each to one of the **15 confirmed products** (see `CLAUDE.md`) by the item shown and any handwritten label card in frame. Photos that don't match one of the 15 are set aside, not cataloged — scope is fixed to this list, not "whatever's in the photo folder."
2. Dedupe the 3 confirmed MD5-identical pairs, plus `images/ashtpelu.jpeg` (a client-added duplicate of an existing photo, used only to identify the Ashtpelu product).
3. Each of the 15 products becomes **one catalog card**, not one card per photo — pick the clearest photo(s) per product; a product can have more than one image if multiple good shots exist.
4. Titles use the client-confirmed product names verbatim (e.g. "Seamless Ball", "Ear Hook (Rawa/Spring)"); sizes/gauges and pieces-per-gram figures go in a `variants` list on the product, not in the title.
5. Resize/compress via a one-off `sharp` script (max ~1600px, quality ~80) while copying into `public/images/products/{category}/{slug}.jpg`; originals untouched in `scripts/source-images/`.

`src/lib/products.ts` — plain typed TS array (not JSON/CMS/DB), so the client can hand-edit titles/descriptions later with compiler-checked shape:
```ts
export type ProductCategory = "components" | "chains";
export interface ProductVariant {
  label: string;   // e.g. "3mm", "11mm", "28-30 gauge"
  spec?: string;    // e.g. "~31-32 pcs/gm" — omitted when there's no weight spec
}
export interface Product {
  id: string; category: ProductCategory; title: string;
  description: string; variants?: ProductVariant[]; image: string; alt: string;
}
export const CATEGORY_META: Record<ProductCategory, { name: string; slug: string; description: string }> = { ... };
export const products: Product[] = [ ... ]; // exactly 15 entries: 8 components + 7 chains
```

## Contact/inquiry mechanism
**WhatsApp click-to-chat (`wa.me/919413205506?text=...`) as the primary CTA everywhere** (header, hero, every product card/modal) — zero setup cost, matches how this client already operates (source photos are WhatsApp exports), no server dependency.

**Contact page form as secondary path**, submitting via a `mailto:goyalvishnu194@gmail.com` fallback rather than a transactional email API — avoids requiring the client to set up and pay for/configure an email service (Resend/SendGrid) before the site can function. Flagged explicitly as a future upgrade: swap `mailto:` for a real Server Action + email API once the client wants it; the form UI/Zod schema don't change, only the submit handler.

## Milestones
1. **Scaffold + design system** — ✅ done. create-next-app, shadcn init, deps, logo consolidated, git init + remote + `/commit` skill, `site-config.ts`, `src/components/{site-header,site-footer,mobile-nav,whatsapp-cta-button}.tsx`, home page hero, stub routes for `/components` `/chains` `/about` `/contact`, ESLint rule banning raw `<a>`/`<img>`. Clean `pnpm build` + `pnpm lint`, verified visually.
2. **Image pipeline + category pages** — ✅ done. `scripts/process-images.mjs` (sharp: max 1600px, quality 80, up to 5 photos/product) reads `images/sorted/<id>/` and writes `public/images/products/<category>/<id>-N.jpg`; originals untouched. `src/lib/products.ts` — all 15 entries with variants/specs, `images: string[]` (not a single image — deviated from the original single-image plan since most products now have multiple real photos; small thumbnail gallery lives in the lightbox). `ProductGrid`/`ProductCard`/`ProductImagePlaceholder` (for Seamless Ball and Box Chain, currently 0 photos) wired into real `/components` and `/chains` grids. **`snake-chain`/`curve-chain`/`box-chain` identities are Claude's assumption, not client-confirmed** — see `CLAUDE.md`.
3. **Product lightbox** — ✅ done, built alongside Milestone 2 since a grid with no click-through isn't a coherent deliverable on its own. `ProductLightbox` (`Dialog`-based) shows an image + thumbnail strip when multiple photos exist, variants/specs table, description, WhatsApp CTA prefilled with the product name, and an Enquire link to `/contact?product=<id>`. State-reset-on-product-change uses a `key`-based remount (`ProductLightboxBody` keyed by `product.id`), not a `useEffect` + `setState` — the strict ESLint setup (`react-hooks/set-state-in-effect`) caught that anti-pattern during the first pass.
4. **Contact flow** — ✅ done. `ContactForm` (`react-hook-form` + `zod`, hand-wired via `register()` against the existing `Input`/`Textarea`/`Label` primitives — the shadcn `form` block isn't available for this project's `base-nova` registry style and depends on `@radix-ui/react-slot`, which this project doesn't otherwise use, so the generic `Form`/`FormField` context abstraction was skipped as overkill for one form). Fields: name, phone, email (optional), product (optional, auto-filled via `?product=<id>` from a lightbox Enquire link, resolved server-side in the now-async `ContactPage` via `getProductById`), message. Submit builds a `mailto:` link and navigates to it (no email API in v1), then shows an inline confirmation. WhatsApp CTA and address kept in a sidebar; GST number isn't repeated here since it already displays sitewide via the footer.
5. **About/home content + polish** — ✅ done. About page written from confirmed business facts (established 2024, B2B/bulk-only, 925 silver, GST-registered, IndiaMART link). `src/lib/seo.ts` adds a `pageMetadata()` helper giving every route (`/`, `/about`, `/contact`, `/components`, `/chains`) a correct title, description, canonical URL, and OpenGraph/Twitter card (logo as the share image) — matters concretely since links get shared over WhatsApp, which renders OG previews. Accessibility: added `aria-label`/`aria-pressed` to the lightbox's unlabeled thumbnail buttons, and fixed a borderline-AA-failing contrast pair on the "Photo coming soon" placeholder text. Checked focus states and the rest of the default palette's contrast pairs — no further changes needed. **Not done**: real browser responsive QA — Claude in Chrome wasn't connected this session, so breakpoints were reviewed at the code level only, not visually clicked through.
6. **Deploy to Vercel** — connect repo, no env vars needed for v1 (mailto-based). Follow-ups for later: custom domain (client deciding), swap mailto → email API, consider per-product routes if SEO becomes a priority, revisit gemstone necklace category if photos ever arrive.

## Known gaps to close before/alongside execution
- Custom domain: `goyalsilverart.in` (GoDaddy DNS pointed at Vercel, added 2026-12-19).
- Product descriptions beyond titles are placeholder one-liners by design for v1.
- Image quality is WhatsApp-compressed macro shots on inconsistent backgrounds — acceptable for v1, flag as a future professional-photo-pass candidate, especially for hero/OG images.

## Verification
- `pnpm build` succeeds with no TypeScript errors after each milestone.
- `pnpm lint` clean.
- Manual click-through of all routes locally (`pnpm dev`): nav, both category grids render expected counts, lightbox opens/closes and shows correct product data, contact form validates required fields and produces a working `mailto:` link, WhatsApp links open with correct prefilled text, mobile viewport check for header/nav/grid responsiveness.
- After Milestone 6: verify the live Vercel URL matches local behavior (images load, no broken links).
