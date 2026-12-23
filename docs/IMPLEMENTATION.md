# AQUAM UAE v2

Run `npm run dev`, `npm run build`, or `npm run preview`. The development and preview URL is `/`. Production output is `dist/`, with `base: './'` so the same bundle works at a root domain or a subpath such as `/aquam-uae/`.

## Cinematic sequence

`ScrollShowcase.tsx` renders the supplied 168 WebP frames into a HiDPI HTML5 2D canvas. The poster is preloaded in HTML; every eighth frame loads first, followed by four concurrent background requests. Decoded-frame fallback preserves the last available image on slow or interrupted connections. Animation uses time-adjusted damping, runs only when needed, and pauses outside the stage or in hidden tabs. All compressed frames remain preloaded; the decoded cache is bounded to 48 frames, preserving keyframes and a moving window around the playhead. Mobile bitmap decoding is reduced to 720 px wide to further limit memory use. All bitmaps, listeners and pending fetches are cleaned up on unmount.

The stage spans 520 small viewport heights. Arrival, mechanism and desert overlays follow the damped frame position. Responsive cover geometry keeps the monolith outside the copy and callouts. Reduced motion disables interpolation and smooth navigation. Chapter links work with keyboard input. No WebGL or procedural rendering remains.

All public imagery is in `public/media/` and resolves through `import.meta.env.BASE_URL`. Fonts are Plus Jakarta Sans and JetBrains Mono. The obsolete `public/images/` assets have been removed.

## Collection and reservations

All six models use the supplied stand-free photography. Prices, yields, specifications and institutional claims reproduce the supplied brief. Unprovided commercial dimensions and power requirements are explicitly deferred to final specification.

The reservation drawer supports quantities, per-unit filter and warranty selections, a 25% refundable deposit, and the balance before UAE delivery. Product selections persist under `aquam-reservation-v2`, with saved values validated before use. Personal contact details remain in session memory. Confirmation snapshots the order and creates a unique reference, copyable summary and print layout. AQ-1000 has a downloadable custom quote brief.

This static storefront does not send orders, collect payments or transmit enquiries. The relevant form and confirmation screens explain this. A live reservation/payment service is a separate integration.

## Verification

`npm run build` runs TypeScript checks and Vite production bundling. `npm run verify` checks the six-model pricing, add-on/quantity arithmetic, engineering-confirmation placeholders, calculator benchmark/default/maximum/multi-unit scenarios, React rendering without warnings, media inventory, typography and relative root/subpath asset paths.

## Executive review upgrade · 23 December 2026

The four specification tabs use keyboard navigation (left/right arrows, Home/End) and native modal focus handling. All six comparison rows open the matching datasheet, with a keyboard-accessible model button and sticky model column. Product specifications reproduce the user-supplied executive list in session `01a2a3fb-88b8-7e92-ad9a-c7dd27814497`; AQ-200 weight remains provisional, and unstated measurements use “Confirmed on engineering spec sheet.”

The dark impact section includes six model selectors, 1–20 units, 1/3/5-year horizons, four KPIs, a proportional impact chart, climate chart, six-item UAE checklist and five-stage purification schematic. Institutional proof is retained. `src/lib/impact.ts` implements the supplied 200 g CO₂ / 0.02 kg plastic per 500 ml bottle benchmark. Figures are gross displacement at rated output, not net lifecycle savings; reusable jug equivalents are not additional plastic savings. Tree equivalence uses tree-years to preserve the time basis.

Climate humidity observations are the [NCM / UAE.Stat 2024 monthly means](https://uaestat.fcsc.gov.ae/vis?df%5Bag%5D=FCSA&df%5Bds%5D=FCSC-RDS&df%5Bid%5D=DF_CLIMATE_HUMID&df%5Bvs%5D=3.7.0) for Dubai and Abu Dhabi airport stations. The separately labeled bronze seasonal yield index is illustrative, not calibrated AQUAM performance, and does not change the calculator. Coastal planning ranges are not described as uniform year-round monthly averages. The 35% RH / 10°C threshold is scoped to AQ-20X/20XR; AQ-1000 chilled output and order-specific conformity remain subject to confirmation.

This pass passed the production build and verification script, including server-rendered component checks and dark-theme text contrast. Live desktop/mobile browser verification was unavailable: browser connectors were absent, native browser windows could not be accessed, and the sandbox prevented local HTTP access. No deployment was performed.

Earlier pass, before this upgrade: desktop (1440 × 900) and mobile (390 × 844) layouts and local reservation interactions were inspected in Chrome using a temporary self-contained fixture generated from the source. That verification does not cover the new impact visuals or tab styling. The environment prevented a preview server from binding a local port, so HTTP delivery at the GitHub Pages path was checked statically, not with a live server.
