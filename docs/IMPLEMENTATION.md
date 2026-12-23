# AQUAM UAE storefront · 23 December 2026

Run `npm run build` for TypeScript and Vite production output, then `npm run verify` for the regression checks. `npm run dev` and `npm run preview` serve locally where the environment permits listening on a port. No deployment or push is part of this upgrade.

## Structure and facts

Nine numbered bands: arrival, water quality, spaces, collection, impact, ownership, heritage, FAQ and concierge. Inter (300/400/500/600) and IBM Plex Mono (400/500) replace the previous fonts. All CSS font-size declarations are at least 11px. Warm stone, warm sand, charcoal and bronze remain the palette. Bronze is a decorative accent, with darker text on light surfaces and light text on charcoal. Controls have at least 44px touch targets.

`src/data/products.ts` contains the user-approved six-model UAE brief, reconciled against `/tmp/aquam-jp-audit.md`, `/tmp/aquam-codex-review.txt` and `/tmp/aquam-claude-review.txt`. Typical yield is only presented as documented for AQ-20X, AQ-20XR and AQ-60V. Other indoor yields require site measurement. AQ-80V dispenses at room temperature. AQ-200 electrical power in kW is not inferred from its amperage. AQ-1000 weight and power remain explicitly provisional.

`ProductElevation.tsx` supplies schematic SVG elevations for AQ-80V, AQ-200 and AQ-1000. Other product visuals use the requested existing assets. The bronze AQ-20X and interior scenes are labeled concepts. Existing PDFs are linked without modification. `media('datasheets/...')` resolves to `public/datasheets/`; other `media()` paths resolve to `public/media/`. Relative Vite base supports Netlify root and GitHub Pages project paths.

## Animation

The source sequence itself included the excluded person in its later frames. The first 100 clean source frames were resampled to 168 frame files, ending at original frame 100, the empty-desert monolith. Mapping is piecewise: output indices 0–33 use original indices 0–18; 34–119 use 19–85; 120–167 use 86–99 (rounded nearest). Repeated frames slow the clean footage without generating new imagery. The three excluded editorial images were removed from public assets.

The canvas retains damped scrolling and three copy beats, with one filtration callout at a time and a single 1px bottom progress bar. Keyframes load first, then frames nearest the scroll target through a maximum-six-fetch queue. Desktop loads 168 files; mobile loads only every second file, up to 84. Decoding has two workers and a 14-bitmap cache. Reduced motion uses only the poster and static summaries, creates no frame queue, and supports live preference changes. No desert-photo crossfade remains.

## Buying tools

The model finder uses a stated 1 L/person/day drinking allowance, upper-band demand and documented indoor production where available. Commercial sizing allowances are explicitly identified as assumptions. Incompatible outdoor/signage/container/power combinations are called out. Reserve adds one unit; the recommended count remains visible for review.

The cost calculator defaults to typical indoor output, with a separate rated-output coastal scenario. Unpublished indoor yields use visible planning allowances of 40% (AQ-80V) or 50% (industrial). Energy defaults to active input × 24 hours, explicitly a conservative assumption; users can edit daily kWh and litres. AQ-200 requires an energy input. Industrial filter/service budgets and AQ-1000 capital cost require a quote. Missing inputs never become zero-cost assumptions.

Replacement kits are AED 850 annually or AED 1,700 for six-month models. The optional launch inclusion credits the first year's filters for residential/commercial systems. Effective cost includes equipment and operating costs over the chosen horizon; annual savings use recurring costs, with first-year savings also shown. Simple payback above the seven-year service-life guideline is labeled accordingly. Tax, delivery, installation, finance and wider service costs are excluded. Gross bottle/plastic/CO₂ and jug equivalents use the selected production scenario; they are not net lifecycle savings or additive jug/bottle savings.

The climate chart contains only the supplied 2024 NCM/UAE.Stat Dubai and Abu Dhabi mean RH series and the 40% threshold. It does not forecast machine output.

## Forms and concierge

`src/data/contact.ts` is the single contact configuration. Supply `VITE_CONCIERGE_WHATSAPP` (international digits) and `VITE_CONCIERGE_EMAIL` at build time, or edit that object. No approved number or email was found in the supplied reviews, repository or shared sources; the implementation does not invent either. Until configured, concierge CTAs open the project-inquiry form. Direct WhatsApp/email links appear automatically once configured.

The `aquam-reservation` and `aquam-quote` forms have static build-time registrations in `index.html`, matching field names, honeypots, hidden form names, and URL-encoded `fetch('/')` submissions. Successful responses display “Submitted to AQUAM UAE Concierge.” Local previews, GitHub Pages, errors and timeouts keep a printable/copyable pro-forma invoice or downloadable inquiry brief with a clear local-only status. Customer details remain in session memory except when the visitor submits them. No online payments are collected.

[Netlify form detection](https://docs.netlify.com/manage/forms/setup/) must be enabled for the deployment. The forms will register on the next deployment; no live submission or notification delivery has been tested or triggered here.

## Verification and files

Checks cover model facts, six real PDFs, relative base paths, prices/deposits, filter cycles and launch credit, payback edge cases, model suitability, mocked form transport success/failure, declared text contrast, font minimums the 168-file asset inventory, warning-free server rendering, nine unique chapter numbers, 20 FAQs and reduced-motion markup. Live browser validation was blocked: local HTTP listen returned EPERM, native browsers had no accessible windows, and Chromium launch was denied by the sandbox.

Modified existing files:
- `index.html`, `src/App.tsx`, `src/style.css`
- `src/data/products.ts`, `src/lib/media.ts`, `src/lib/impact.ts`
- `src/components/Collection.tsx`, `Dialog.tsx`, `Header.tsx`, `Impact.tsx`, `Invoice.tsx`, `QuoteRequest.tsx`, `ReservationBag.tsx`, `ScrollShowcase.tsx`, `Spaces.tsx`, `SpecificationModal.tsx`
- `scripts/verify.mjs`, this document and generated `tsconfig.tsbuildinfo`
- Retimed `public/media/frames/frame-0003.webp` through `frame-0168.webp`; removed the three excluded editorial assets.

Added:
- `src/data/contact.ts`, `src/lib/forms.ts`, `src/lib/modelFinder.ts`
- `src/components/ConciergeLinks.tsx`, `FaqSection.tsx`, `Heritage.tsx`, `ModelFinder.tsx`, `OwnershipAndBcp.tsx`, `ProductElevation.tsx`, `Tabs.tsx`, `WaterQuality.tsx`

Pre-existing duplicate-frame deletions, PDF files and `scripts/generate-datasheets.py` were retained as found. The six supplied PDFs were not regenerated.
