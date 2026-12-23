# AQUAM UAE — Desert Monolith Luxury Storefront & 3D Scroll Showcase

Build a complete, production-ready Vite 6 + React 19 + TypeScript + Three.js luxury e-commerce storefront for **AQUAM (Air Drip Water)** in the United Arab Emirates.

## 1. Visual North Star: Option 1 — Desert Monolith (Aman × Bang & Olufsen × Amouage)
Inspect `docs/reference/zoom-mock-monolith.jpg` if helpful.
- Palette:
  - Travertine Paper: `#F4EFE6`
  - Sandstone Surface: `#EAE1D3`
  - Obsidian Ink: `#141210`
  - Warm Charcoal: `#4A453E`
  - Brushed Bronze: `#8B6B4A`
  - Hairline Rule: `rgba(20, 18, 16, 0.12)`
  - Restrained Crimson Silk Accent: `#8E1B24`
- Typography (load via Google Fonts in `index.html` with graceful fallbacks):
  - Display Serif: `Cormorant Garamond` (300, 400, 500, italic)
  - Body Sans: `DM Sans` (300, 400, 500)
  - Technical Mono: `IBM Plex Mono` (400, 500)
- Aesthetic rules:
  - Museum-grade editorial restraint. Generous architectural whitespace, crisp 1px hairline borders, zero purple/blue gradients, zero generic SaaS cards/pills/glows.
  - All image paths MUST be relative (`./images/...`) and `vite.config.ts` MUST set `base: './'` so the static build works on GitHub Pages subpaths as well as root domains.

## 2. Available Local Assets in `public/images/`
- `./images/hero-desert-aq20x.jpg` — Full-bleed golden-hour desert hero with woman in red silk gown and brushed-bronze/matte-black AQ-20X on travertine plinth
- `./images/pour-closeup-aq20x.jpg` — Close-up chrome gooseneck pour from AQ-20X with red silk sleeve and camel silhouette
- `./images/real-product.png` — Studio cutout of AQ-20X
- `./images/aq-20x.png` — AQ-20X cutout (Luxury Brushed Bronze / Matte Black)
- `./images/aq-20xr.png` — AQ-20XR studio image (Architectural White)
- `./images/aq-60v.png` — AQ-60V cutout (Commercial Signage Edition)
- `./images/aq-200.png` — AQ-200 cutout (Resort & Estate Scale)

## 3. Signature Scroll-Driven 3D Centerpiece (Takumi-Style Choreography)
Create clean, deterministic modules inspired by Takumi's architecture:
- `src/story.ts`: pure progress evaluation over normalized scroll progress `p ∈ [0, 1]` with named stages, smoothstep easing, and chapter targets. Scrolling backward recomputes the exact state seamlessly.
- `src/models.ts`: procedural Three.js architectural geometry & PBR materials for the **AQ-20X monolith** (brushed-bronze outer left/right split panels, matte-obsidian top crown, chrome gooseneck faucet, clear borosilicate glass with chilled water, and 5 distinct internal mechanical sub-assemblies: HEPA+Carbon intake grille, finned copper/bronze atmospheric condenser coils, 3-stage vertical filtration cartridges, natural-stone bio-mineral chamber, and patented UV-C sterilization quartz sleeve + 9 L stainless chilled tank), PLUS a luminous atmospheric water-droplet particle system, subtle concentric water ripple ring, and a sculptural desert dune horizon + travertine plinth for the finale.
- `src/scene.ts`: Three.js renderer (transparent alpha or warm travertine background matching `#F4EFE6`, ACESFilmic tone mapping, warm golden studio lighting), responsive resize, deterministic `update(progress)`, and clean WebGL fallback / `prefers-reduced-motion` support.
- Sticky scroll choreography (~520vh–600vh scroll container):
  1. **0.00–0.14 Arrival (Water & Monolith Centered)**: AQ-20X stands centered surrounded by drifting atmospheric water droplets and gentle ripple rings. Headline: "Water, drawn from desert air." + subtle scroll prompt.
  2. **0.14–0.28 Stage 01 — HEPA + Activated Carbon Air Intake**: Outer bronze shroud glides smoothly outward; top air intake & HEPA/carbon baffle slides out with crisp callout explaining desert dust, PM2.5, and odor capture.
  3. **0.28–0.42 Stage 02 — Atmospheric Condenser**: Finned condenser coils expand into view; droplets visibly condense from ambient Gulf humidity (20–200 L/day across lineup; optimal around 27°C / 60% RH).
  4. **0.42–0.56 Stage 03 — 3-Stage Water Filtration**: Sediment/carbon pre-filter → UF hollow-fiber membrane → post-carbon polish cartridges separate cleanly with callout.
  5. **0.56–0.70 Stage 04 — Natural-Stone Bio-Mineral Filter**: Natural mineral stone chamber illuminates softly; callout explains mineral infusion meeting Japan's 51 tap-water quality standards.
  6. **0.70–0.83 Stage 05 — Patented UV Circulation Sterilization**: Patent No. 7525218 quartz UV-C loop + 9 L chilled tank (4–10°C) glow with restrained subtle optical sheen; zero plumbing, zero plastic bottles.
  7. **0.83–1.00 Desert Landing**: Panels glide closed, monolith reassembles onto a warm travertine plinth as golden-hour dunes rise around it, smoothly crossfading into the full-bleed Desert Monolith Hero (`./images/hero-desert-aq20x.jpg`).
- Include a minimal bottom stage indicator bar (00 Arrival → 01 Intake → 02 Condenser → 03 Filtration → 04 Mineral → 05 UV-C → 06 Desert) that allows clicking to smooth-scroll to any stage.
- Ensure callout cards sit cleanly to the sides on desktop and at the bottom/top on mobile so they NEVER obscure the centered monolith.

## 4. Full Luxury UAE / AED E-Commerce Storefront
Following the scroll-driven Desert Landing:
1. **Desert Monolith Editorial Hero** (`./images/hero-desert-aq20x.jpg`): "Water, drawn from desert air." + concise luxury copy + CTAs ("DISCOVER AQ-20X", "RESERVE — 25% DEPOSIT").
2. **Gooseneck Pour & Engineering Narrative** (`./images/pour-closeup-aq20x.jpg`): Tokyo engineering meets Gulf coastal humidity; UAE operating envelope (optimal ~27°C / 60% RH; automatic standby below ~10–15°C or 35–40% RH).
3. **The Collection (6 Models, UAE Landed AED Pricing, 25% Reservation Deposit)**:
   - `AQ-20X` — Luxury Brushed Bronze / Matte Black, 20 L/day, 9 L chilled tank — **AED 28,900** (25% deposit: **AED 7,225**) — image `./images/aq-20x.png`
   - `AQ-20XR` — Architectural White, 20 L/day — **AED 21,900** (25% deposit: **AED 5,475**) — image `./images/aq-20xr.png`
   - `AQ-80` — Villa & Boutique Hospitality, 80 L/day — **AED 89,000** (25% deposit: **AED 22,250**) — clean architectural line-art/elevation SVG
   - `AQ-60V` — Commercial Signage Edition (27" display, Tokyo 2025 World Athletics), 60 L/day — **AED 135,000** (25% deposit: **AED 33,750**) — image `./images/aq-60v.png`
   - `AQ-200` — Resort & Estate Scale, 200 L/day, 200V 3-phase — **AED 229,000** (25% deposit: **AED 57,250**) — image `./images/aq-200.png`
   - `AQ-1000` — Containerized Infrastructure, 1,000 L/day (~3.5 t) — **Custom Quote** — clean architectural elevation SVG
   - Add-ons: Annual Filter Kit (**AED 850**), 5-Year UAE Extended Warranty (**AED 2,400**).
   - Clicking any model opens a **Model Specification Modal** with full monospaced technical spec sheet, add-on checkboxes, and "ADD TO RESERVATION BAG" (or "REQUEST BESPOKE QUOTE" for AQ-1000).
4. **The Water & Sustainability Impact**:
   - Interactive daily-output / unit impact display grounded in AQUAM's benchmark: 50 L/day saves ~36,500 half-liter bottles, 730 kg plastic, and 7.3 t CO₂/year.
   - Japan 51 tap-water quality standards & Patent No. 7525218.
5. **Hospitality, Credentials & Heritage**:
   - Engineered in Tokyo by AQUAM, Inc. (est. 2019).
   - 6th Japan Resilience Award Grand Prize.
   - Showcased at SusHi Tech Global Abu Dhabi (Nov 2025).
   - Tokyo 2025 World Athletics (12 AQ-60V units deployed).
   - Noto Peninsula earthquake relief.
   - Institutional clients: Mori Building, Nomura Real Estate, Tokyo Metropolitan Government.
6. **Persistent Slide-Over Reservation Bag + Printable Pro-Forma Invoice**:
   - Accessible from the top nav `BAG (N)` button and auto-opens on add.
   - Shows itemized units + add-ons, quantity +/- controls, **UAE Landed Total (AED)**, **25% Reservation Deposit Due Today (AED)**, and **75% Balance on Delivery (~3-month lead time from Tokyo)**.
   - Checkout drawer collects Client Name, Company / Residence, Email, UAE Mobile, Emirate (Dubai, Abu Dhabi, Sharjah, Ras Al Khaimah, Ajman, Fujairah, Umm Al Quwain), Delivery Address, and Notes.
   - Submitting generates a crisp, luxury **Printable Pro-Forma Invoice** modal/view with unique Reservation Reference (`AQM-UAE-2026-XXXX`), itemized AED breakdown, 25% deposit due today, 75% balance on delivery, Tokyo-to-UAE fulfillment terms, and a `PRINT / SAVE PDF` button (`window.print()`) with clean `@media print` CSS.

## 5. Quality & Build Bar
- Zero TypeScript errors (`npm run build` MUST pass cleanly).
- Fully responsive on desktop (1440px) and mobile (390px).
- Clean, semantic, accessible HTML/ARIA.
