# SEO Audit Report: Goyal Silver Art

Audit date: 2026-12-21. Site: https://www.goyalsilverart.in (Next.js 16.3 App Router, deployed on Vercel).

**How to read this report.** Findings are marked **[Verified]** when they were checked directly: by reading the repo, by fetching the live site with curl, or by running a local production build. They are marked **[Estimate]** when they are judgement or inference. No paid SEO tool (Ahrefs, Semrush, Google Keyword Planner) was available, so this report contains **no search volumes, keyword difficulty scores or domain authority figures**. Any number of that kind you see elsewhere should be treated as made up unless its source is named.

---

## 1. Executive summary

The site was already technically sound before this audit. It has unique titles and descriptions, canonical URLs, OG/Twitter cards, robots.txt, an image sitemap, LocalBusiness-type JSON-LD, server-rendered HTML and real product photos. The bare domain 308-redirects to www.

The problems were about **what could be found**, not about crawler hygiene:

1. **No product had its own URL.** All 30 products lived in a pop-up, so nothing on the site could rank for product searches such as "925 silver lobster lock wholesale" or "silver box chain wholesale". For a small, young B2B maker those long-tail product searches are the most winnable traffic. Today they are answered by thin directory pages from IndiaMART, ExportersIndia and Dial4Trade. **Fixed: 30 product pages added.**
2. **Category pages were thin**: a heading, one sentence and a grid. **Fixed: a buying-guide section and grouped internal links added.**
3. **The site was reachable at two addresses**: `goyal-silver-art.vercel.app` also served the site. **Fixed in code** with a host redirect, which takes effect at the next deploy.
4. **Off-site identity is inconsistent.** The IndiaMART profile still shows the old Kishanpole Bazar address and the dropped gemstone-necklace line. There is no Google Business Profile. **This needs the client.** It is the single biggest lever for "Jaipur" and "near me" searches.
5. **Trust gaps on the site.** The FAQ shows "Draft answers, to be confirmed" to every visitor (left as is at the owner's request). There are no workshop or team photos and no MOQ information. **This needs the client.**

The strategy: own the long-tail product searches with honest, photo-led product pages. Make the business details identical everywhere so Google and AI assistants can recognise it as one business. Build local authority through a Google Business Profile, genuine reviews and consistent directory listings. Do not chase head terms like "silver jewellery manufacturer India", which belong to large exporters and directories.

---

## 2. Current website assessment

| Area | Finding | Status |
|---|---|---|
| Framework | Next.js 16.3, App Router, React 19, TypeScript strict, Tailwind v4, shadcn/Base UI | [Verified] |
| Rendering | All pages are static (SSG) except `/contact`, which is dynamic because it reads `?product=` | [Verified] build output |
| Routes (before) | `/`, `/components`, `/chains`, `/about`, `/contact` | [Verified] |
| Routes (after) | + `/components/[slug]` (12), `/chains/[slug]` (18), custom 404 | [Verified] |
| Metadata | `pageMetadata()` in `src/lib/seo.ts`: unique title, description, canonical, OG and Twitter per route; `en_IN` locale | [Verified] |
| robots.txt / sitemap | Both present. The sitemap now lists 35 URLs and each product's images | [Verified] |
| Structured data | `WholesaleStore` (name, address, phones, email, GSTIN as `taxID`, founder, `sameAs` IndiaMART), `WebSite`, `BreadcrumbList`, `ItemList` | [Verified] |
| Images | `next/image` everywhere; JPGs processed by the sharp pipeline; descriptive alt text | [Verified] |
| Headings | One H1 per page | [Verified] by curl on home, category and product pages |
| Redirects | Bare domain → www (308). vercel.app served a 200 response before the fix | [Verified] |
| Analytics | GTM + GA4 with WhatsApp-click and enquiry conversion events | [Verified] in repo |
| Home page weight | About 455 KB of HTML, because the full 30-product catalogue and its RSC payload are rendered on the home page | [Verified] size; effect on Core Web Vitals not measured |

**From three perspectives:**

- **Crawler:** clean and fast, fully server-rendered. The weakness was too few indexable URLs (5) for 30 products.
- **Wholesale buyer:** WhatsApp is everywhere and the real photos are good. Missing: MOQ, lead times, specs for 11 chains and 3 components, and evidence of the workshop. The "Draft answers" note on the FAQ undermines confidence.
- **AI assistant:** the business details are clear on-site (name, address, GSTIN, phones, products). Off-site they conflict: IndiaMART shows a different address and an extra product line. AI systems cross-check sources, so a conflict makes them less likely to cite the business confidently.

---

## 3. Technical SEO findings

### Metadata
- **[Verified] Good:** titles follow `{Page} · Goyal Silver Art`, descriptions are unique, and there are no em dashes (a house rule).
- **[Verified] New:** product titles follow `925 Silver {Product} Wholesale · Goyal Silver Art`.
- **[Estimate] Minor:** product meta descriptions run 150–220 characters. Google shortens long ones in results, but the main message still shows first. Acceptable.

### Indexing
- **[Verified]** robots.txt allows everything and points at the sitemap.
- **[Verified] Fixed in code:** `goyal-silver-art.vercel.app` served a duplicate site. The canonical tags already pointed at www, so this was not severe. A host-matched 308 redirect is now in `next.config.ts`. Vercel's dashboard can do the same (Domains → redirect).
- **[Verified] Fixed:** the 404 page was Next's bare default. It now has links to both categories and WhatsApp, and is set to `noindex`.
- **[Verified]** The sitemap `lastmod` is the build time on every URL. That is harmless, but Google ignores `lastmod` values that are never accurate. Low priority.
- Google Search Console is set up (owned by the enquiry Gmail). **Action:** resubmit the sitemap after deploy and request indexing for the category pages.

### Structured data
- **[Verified]** `WholesaleStore` is the right type. It is a LocalBusiness subtype and matches a B2B shop with a street address.
- **[Verified] Deliberately no `Product` schema.** Google's product rich results require price, review or rating information. The site shows no prices (a business decision), so Product markup would fail validation or mislead. Product pages carry `BreadcrumbList` only.
- **Not added:** `geo` coordinates and `openingHours`. These are unknown, and inventing them would break the no-fabrication rule. **Ask the client** for shop hours, and take coordinates from the Google Business Profile pin once it exists.
- **FAQPage:** not added. The answers are unconfirmed, and Google now shows FAQ rich results only for authoritative government and health sites, so the gain would be small.

### Performance
- **[Verified]** Static HTML, `next/font` (self-hosted Inter and Source Serif), and `next/image` with responsive `sizes`. The product page's main photo is `preload`ed because it is the LCP element.
- **[Not measured]** Core Web Vitals. Localhost numbers would be misleading. **Action after deploy:** run PageSpeed Insights on `/`, `/components` and one product page. The 455 KB home page and the client-side catalogue are the most likely LCP and INP risks. Only change them if the measurements say so.

### Architecture
- **Before:** Home → Category (crawl depth 1). Products were only fragment anchors (`/components#lobster-lock`), which Google does not index as separate pages.
- **After:** Home → Category → Product (depth 2). Each product is linked from:
  - its card, which is a real `<a href>` (a plain click still opens the quick view; ctrl/middle-click and crawlers follow the link);
  - the grouped list on its category page;
  - the "View full product details" link in the quick view;
  - the "More …" row on sibling product pages;
  - the sitemap.
- Visible breadcrumbs plus BreadcrumbList on category and product pages.

---

## 4. Keyword research

**Method [Estimate]:** no keyword tool was available. Demand was inferred from how buyers' phrases appear as category and listing titles on IndiaMART, TradeIndia, Dial4Trade and ExportersIndia, which are built around real buyer searches, and from the results seen during research. The full list is kept in `docs/seo-keywords.md`. Strategy notes:

- **Head terms** (silver jewellery manufacturer India, sterling silver findings): dominated by directories and large exporters. Hard to win for a site founded in 2024. Target them on the home page, but don't expect early results.
- **Product long-tail** (silver lobster lock, 925 silver seamless ball 3mm, silver box chain wholesale, silver rudraksha cap): directory pages rank here with thin content. **Best opportunity**, now served by product pages.
- **Local** (silver findings Jaipur, silver chain wholesale Jaipur, near me): mostly decided by the Google map results, which depend on a Google Business Profile, not by the website.
- **Trade-name products** (Sitara, Gori, Hardik, PNDC, Sachin, TB Gol chains; Ashtpelu, Fourpehlu): searchers who already know these names are trade buyers. There is little competition. Keep the trade name as the H1 and add an English description once the client confirms what each one is.
- **International** ("sterling silver findings wholesale India supplier"): **don't target yet.** Export capability is unconfirmed (see section 6).

### Keyword-to-page map (one primary intent per URL, so pages don't compete with each other)

| URL | Primary | Secondary |
|---|---|---|
| `/` | 925 silver findings and chain wholesale, Jaipur | silver findings manufacturer India; jewellery making material; B2B |
| `/components` | 925 silver jewellery findings wholesale | silver jewellery components; sterling silver findings supplier India |
| `/chains` | 925 sterling silver chain wholesale | silver chain manufacturer India; silver chain by weight |
| `/components/seamless-ball` | 925 silver seamless ball | silver ball beads per gram; 3mm/4mm/5mm silver balls |
| `/components/lobster-lock` | 925 silver lobster lock / clasp | silver jewellery lock |
| `/components/spring-lock` | silver spring ring clasp | |
| `/components/fish-lock` | silver fish lock | |
| `/components/ear-post` | 925 silver ear post | silver earring posts wholesale |
| `/components/ear-push` | silver ear push / earring backs | |
| `/components/ear-hook-rawa-spring` | silver ear hook findings | |
| `/components/rudraksh-cap` | silver rudraksha cap | silver bead cap |
| `/components/jump-ring` | 925 silver jump rings wholesale | |
| `/components/mogra-wire` | silver mogra wire | 28/30 gauge silver wire |
| `/components/ashtpelu`, `/fourpehlu` | trade names | silver faceted beads |
| `/chains/ball-chain` … `/chains/rassa-chain` | silver {style} chain wholesale | 925 {style} chain |
| `/chains/mangal-sootra-chain` | 92.5 silver mangalsutra chain wholesale | MS chain |
| `/about` | 925 silver findings manufacturer Jaipur | Johari Bazar |
| `/contact` | wholesale silver findings quote | |

---

## 5. Competitor analysis

**What could and couldn't be checked.**
- **Arun Silver, Maheshwari Sterling Jewels, Silver & Gem Exports, Neelmani Arts:** standard web searches did not turn up a website for any of them that could be confirmed as theirs. They may exist under other names. No claims are made about them here.
- **Backlinks and domain authority:** not available without a paid tool.

**What the search results actually show [Verified, searches 2026-12-21]:**
- Results for "925 silver findings Jaipur", "silver findings manufacturer" and "silver chain wholesale" are **dominated by directories**: IndiaMART category pages (`/impcat/silver-findings.html`, `dir.indiamart.com/jaipur/jump-rings.html`), ExportersIndia, Dial4Trade and TradeIndia.
- The Jaipur findings and chain sellers that show up do so mainly **through their IndiaMART profiles**, not their own sites. Examples: Rashmi Exports, Venus Arts, Goyal Gems (a different firm), Beads King, Venus Jewells and Sieraden Export.
- Directory listings show per-gram prices (₹150–₹325/gm for chain, depending on design). Buyers expect weight-based pricing, which is how this site is already framed.

**What competitors do better [Estimate]:** years of IndiaMART history and reviews, "TrustSEAL"/verified badges, MOQs and prices on listings, and many more product SKUs.

**Where Goyal Silver Art can stand out:**
1. **Its own fast site with a page per product and real photos.** Most local rivals don't have this. Directory pages are generic and cluttered with other sellers.
2. **Pieces-per-gram specs.** No directory listing seen gives this, and it answers the buyer's real question: how many pieces per gram?
3. **Transparent, consistent business details:** GSTIN on the site, Johari Bazar address, a named proprietor.
4. **Quick WhatsApp quotes with a prefilled product message.**

---

## 6. Content gap analysis

| Gap | Recommendation | Needs |
|---|---|---|
| Product pages | **Done:** 30 pages | Nothing |
| Specs for 11 trade-name chains plus Fourpehlu, Fish/Lobster/Spring Lock | Add sizes, gauge, weight per metre or pcs/gm to `products.ts` | Client |
| English explanation of trade names (what a "Gori chain" is) | One factual sentence each | Client |
| MOQ and lead time | One line on product and category pages, plus an FAQ entry | Client |
| Confirmed FAQ | Remove the draft note once confirmed | Client (owner chose to leave it as is for now) |
| Workshop, team and process photos | An About section with real photos; strong for trust and E-E-A-T | Client |
| Quality / purity | Only if true: how purity is checked, hallmarking | Client: **unconfirmed, no claims made** |
| Custom manufacturing page | Only if the client makes items to order | Client: **unconfirmed** |
| Export page | Only if the client ships abroad | Client: **unconfirmed** |
| Separate "silver beads" or "locks and clasps" landing pages | **Not recommended yet.** The category pages now group these, and extra pages would be thin and would compete with the category and product pages | Nothing |
| Blog / guides (925 vs 92.5, pricing by weight, pcs per gram) | Later, once the core pages are indexed. One solid guide beats many thin posts | Optional |

**Questions for the client** (answers unlock content, and no claim goes live without them):
1. Do you ship or export outside India?
2. Do you make sizes or designs to a buyer's specification?
3. Are products BIS hallmarked, or can they be on request? How is 925 purity checked?
4. What is the minimum order per product (grams or pieces)? What are typical lead times?
5. Specs and an English description for each trade-name chain and the 4 newer components.
6. Shop opening hours.
7. Can we photograph the workshop and the team?

---

## 7. Local SEO opportunities

1. **Google Business Profile (highest impact, client action).** Verify it at the exact site address: 1031, Jadiyon Ka Rasta, Opp. Ghatiwala Complex, Johari Bazar, Jaipur 302003.
   - Primary category: "Jewellery manufacturer". Secondary categories (only those that are true): "Wholesale jeweller", "Jewellery store".
   - Add hours, both phone numbers and the website, plus real product and shop photos.
   - Products: add the main lines with photos and link each to its product page.
   - Post updates occasionally, such as new designs.
2. **Fix the details on IndiaMART now.** It still shows the Kishanpole Bazar 302001 address and lists gemstone necklaces. Update it to the current address and product lines, and add the website link.
3. **Consistent listings:** JustDial, TradeIndia, ExportersIndia, Dial4Trade and Sulekha. Use the *same* name, address and phone format everywhere, plus the website URL and GSTIN.
4. **Reviews:** ask existing B2B buyers to leave honest Google reviews. No incentives, no fake reviews, and no review "services". Reply to every review.
5. **Local links (ethical):** Jaipur jewellers' associations and trade bodies (the client may already be a member), GJEPC if eligible, trade fair exhibitor listings if the client exhibits, and supplier pages of buyers who are happy to link.
6. **No city landing pages.** There is one location, so "silver findings in Delhi"-style doorway pages would be thin and against Google's guidelines.

---

## 8. AI search visibility recommendations

AI assistants (ChatGPT, Gemini, Perplexity, Google AI Overviews) mostly cite pages that are crawlable and say the same thing as other sources. Practical steps, in order:

1. **Consistent business details** (section 7). This is the biggest factor, because conflicting addresses lower confidence in the business.
2. **Crawlable, specific product pages.** Done. Pages that answer "who supplies 925 silver seamless balls at 3mm, and how many per gram" can be cited.
3. **Structured data** (already present; keep it accurate as details change).
4. **Third-party mentions:** directory listings, a Google Business Profile and trade association listings. AI systems rely heavily on these.
5. **Don't block AI crawlers.** robots.txt allows all; keep it that way unless the client objects.
6. **Not recommended:** `llms.txt` and similar files. There is no evidence that major assistants use them, so they are left out.

---

## 9. Conversion optimisation recommendations

| Recommendation | Status |
|---|---|
| Product pages with a direct WhatsApp CTA, prefilled with the product name | **Done** |
| Call button and email-form fallback on product pages (`/contact?product=`) | **Done** |
| Pieces-per-gram and sizes shown prominently | **Done** (where known) |
| Track conversions per landing page in GA4 (events already exist) | After deploy: build a GA4 exploration of the WhatsApp-click event by landing page |
| Confirm the FAQ and remove the draft note | **Client** |
| Show MOQ and lead time | **Client** |
| Workshop and team photos on the About page | **Client** |
| IndiaMART profile linking to the website | **Client** |
| reCAPTCHA on the form | Only if spam appears; the honeypot and timing check are in place |

Mobile: the product-page layout stacks to one column below 861px using the same patterns as the existing pages. **It was not visually checked at a phone width in this session**, because the browser window could not be resized. Check it on a real phone after deploy.

---

## 10. Prioritised implementation roadmap

**Done this session:** product pages, crawlable card links, quick-view link to full details, category buying guides with grouped links, sitemap with product images, ItemList URLs pointing at product pages, visible breadcrumbs, custom 404, vercel.app redirect.

**Next (client, this week):**
1. Deploy, resubmit the sitemap in Search Console, and request indexing for `/components` and `/chains`.
2. Set up the Google Business Profile.
3. Correct the IndiaMART address and product lines, and add the website link.
4. Answer the questions for the client (section 6).

**Then (developer, once the client answers):**
- Add specs, MOQs and the trade-name descriptions to `products.ts`.
- Add confirmed FAQ answers and remove the draft note.
- Add opening hours and coordinates to the JSON-LD.
- Add workshop photos to the About page.

**Later (only if data supports it):**
- Performance work on the home page, if PageSpeed shows a problem.
- One guide article, such as "How silver findings are priced by weight".
- Export or custom-manufacturing pages, if the client confirms either.

**How to measure:**
- **Search Console:** indexed pages (target 35), impressions and clicks for product queries, average position for "silver findings Jaipur".
- **GA4:** WhatsApp clicks and form enquiries by landing page.
- **Google Business Profile:** calls, direction requests and website clicks.
- **Directly:** ask new buyers how they found the business.
