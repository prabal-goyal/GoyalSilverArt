---
name: goyal-silver-art-website
description: Ongoing project — catalog/inquiry website build for Goyal Silver Art, a Jaipur B2B silver jewellery components wholesaler
metadata:
  type: project
---

Building a catalog + inquiry website (no e-commerce, no prices — "contact for price") for **Goyal Silver Art**, a Jaipur-based B2B manufacturer/wholesaler of silver jewellery components (findings, chains, gemstone necklaces), sourced from their IndiaMART profile. Sole proprietorship, GST-registered 2024, ~10 employees, currently sells only via IndiaMART.

Stack decision: Next.js App Router + TypeScript + Tailwind + shadcn/ui + React Hook Form/Zod, deployed to Vercel — this project's default stack per the user's global preferences.

Only asset on hand at project start: `E:\GoyalSilverArt\images\` — 90 unlabeled WhatsApp-exported product photos (3 exact MD5 duplicates found; many have a handwritten label card in frame usable as real product titles; no gemstone-necklace photos found in initial sampling, so that category may ship as "coming soon").

Contact strategy: WhatsApp click-to-chat as primary CTA everywhere; a `/contact` form as secondary, falling back to `mailto:` (no email service account exists yet — deliberate v1 simplification).

Still blocked on from the client: real phone/WhatsApp number, email, physical address, logo/brand colors, About copy, confirmation on gemstone-necklace photos.

Full plan lives at `E:\GoyalSilverArt\PLAN.md`. Project-specific working instructions are in `E:\GoyalSilverArt\CLAUDE.md`. Build had not started as of 2026-08-06 — still in the review-the-plan stage, no code scaffolded yet.

**Why:** captures decisions made across a multi-turn planning conversation so a future session doesn't have to re-derive the business context, image-triage findings, or the contact-mechanism tradeoff reasoning.

**How to apply:** before resuming work on this project, read `E:\GoyalSilverArt\CLAUDE.md` and `PLAN.md` for full detail; use this memory just to recall current stage/blockers.
