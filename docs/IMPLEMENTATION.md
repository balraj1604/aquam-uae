# AQUAM UAE v2

Run `npm run dev`, `npm run build`, or `npm run preview`. The development and preview URL is `/aquam-uae/`. Production output is `dist/`, configured for GitHub Pages at `https://balraj1604.github.io/aquam-uae/`.

## Cinematic sequence

`ScrollShowcase.tsx` renders the supplied 168 WebP frames into a HiDPI HTML5 2D canvas. The poster is preloaded in HTML; every eighth frame loads first, followed by four concurrent background requests. Decoded-frame fallback preserves the last available image on slow or interrupted connections. Animation uses time-adjusted damping, runs only when needed, and pauses outside the stage or in hidden tabs. All compressed frames remain preloaded; the decoded cache is bounded to 48 frames, preserving keyframes and a moving window around the playhead. Mobile bitmap decoding is reduced to 720 px wide to further limit memory use. All bitmaps, listeners and pending fetches are cleaned up on unmount.

The stage spans 520 small viewport heights. Arrival, mechanism and desert overlays follow the damped frame position. Responsive cover geometry keeps the monolith outside the copy and callouts. Reduced motion disables interpolation and smooth navigation. Chapter links work with keyboard input. No WebGL or procedural rendering remains.

All public imagery is in `public/media/` and resolves through `import.meta.env.BASE_URL`. Fonts are Plus Jakarta Sans and JetBrains Mono. The obsolete `public/images/` assets have been removed.

## Collection and reservations

All six models use the supplied stand-free photography. Prices, yields, specifications and institutional claims reproduce the supplied brief. Unprovided commercial dimensions and power requirements are explicitly deferred to final specification.

The reservation drawer supports quantities, per-unit filter and warranty selections, a 25% refundable deposit, and the balance before UAE delivery. Product selections persist under `aquam-reservation-v2`, with saved values validated before use. Personal contact details remain in session memory. Confirmation snapshots the order and creates a unique reference, copyable summary and print layout. AQ-1000 has a downloadable custom quote brief.

This static storefront does not send orders, collect payments or transmit enquiries. The relevant form and confirmation screens explain this. A live reservation/payment service is a separate integration.

## Verification

`npm run build` runs TypeScript checks and Vite production bundling. `npm run verify` checks the six-model pricing, add-on/quantity arithmetic, media inventory, typography and GitHub Pages output paths.

Desktop (1440 × 900) and mobile (390 × 844) layouts and local reservation interactions were inspected in Chrome using a temporary self-contained fixture generated from the source. The environment prevented a preview server from binding a local port, so HTTP delivery at the GitHub Pages path was checked statically, not with a live server.
