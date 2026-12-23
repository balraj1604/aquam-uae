# AQUAM UAE storefront

Run `npm run dev` for local development, `npm run build` for the checked production build, and `npm run preview` to serve `dist/` locally. Vite uses `base: './'`; image paths are relative, including the cleaned product image.

## Experience

- `src/story.ts`: pure, normalized, reversible seven-chapter choreography.
- `src/models.ts`: procedural AQ-20X, five illustrative mechanical assemblies, particles, water rings and desert terrain. The mechanism is an explanatory visualization, not a manufacturing CAD drawing.
- `src/scene.ts`: dynamically loaded Three.js renderer, studio environment, PBR materials, responsive camera, resource disposal and deterministic updates.
- Reduced-motion visitors receive a static product visual with the same chapter content. WebGL failure also falls back to the product image.
- Prices, model specifications and credentials are the supplied brief's content. Unprovided dimensions and electrical details are deferred to final specification rather than invented.

## Reservations

The bag is persisted locally under `aquam-reservation-v1`; saved values are validated on load. Add-ons apply per unit, and the 25% deposit includes selected add-ons. Client details remain in React memory and are not written to local storage. The pro-forma captures a snapshot of the bag with a unique reference and prints using the browser's Print / Save PDF dialog.

This is a static storefront. It does not collect payments, submit orders or transmit enquiries. The UI states this at the relevant steps. AQ-1000 enquiries can be downloaded as a text brief for sharing with an AQUAM representative. Payment processing and a reservation backend require a later integration.

## Product-image cleanup

`public/images/aq-20xr.png` is retained unchanged. It contains a red measurement grid. The storefront uses `public/images/aq-20xr-clean.png`, cleaned with the built-in imagegen tool. Review against the original before using as an official product photograph.

Final prompt:

> Use case: precise-object-edit. Asset type: AQUAM AQ-20XR storefront product image. Edit target: the provided white atmospheric water generator photo. Remove only the red measurement grid and the red coordinate numbers overlaid on the photograph, reconstructing the product behind the lines. Preserve the exact product silhouette, geometry, grille, ventilation holes, side access details, tap, black top, small existing AQUAM markings, perspective, proportions, lighting and white background. Do not redesign, add anything, add lettering, or change the product model. Clean faithful product photograph, original portrait composition.
