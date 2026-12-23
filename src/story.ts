/** Pure, scroll-only choreography. No accumulated transforms or elapsed-time state. */
export const chapters = [
  { id: 'arrival', short: 'Arrival', start: 0, target: 0, eyebrow: 'AIR DRIP WATER · UNITED ARAB EMIRATES', title: 'Water, drawn from desert air.', description: 'An invisible resource. An extraordinary ritual. Japanese atmospheric water technology, sculpted for life in the Emirates.', detail: 'AQ-20X / THE DESERT MONOLITH', metric: '20', unit: 'LITRES / DAY', caption: 'From the air around you.' },
  { id: 'intake', short: 'Intake', start: 0.14, target: 0.20, eyebrow: '01 / THE FIRST BREATH', title: 'Purity begins with air.', description: 'A HEPA and activated-carbon intake captures desert dust, fine PM2.5 particles and odours before the air enters the system.', detail: 'HEPA + ACTIVATED CARBON', metric: '01', unit: 'AIR INTAKE', caption: 'A considered first defence.' },
  { id: 'condenser', short: 'Condenser', start: 0.28, target: 0.35, eyebrow: '02 / AN INVISIBLE ABUNDANCE', title: 'Air becomes water.', description: 'A finely engineered condenser draws moisture from Gulf humidity. Microscopic droplets gather, becoming a fresh source of water.', detail: 'OPTIMAL: 27°C / 60% RH', metric: '20–200', unit: 'LITRES / DAY¹', caption: 'Across the core collection.' },
  { id: 'filtration', short: 'Filtration', start: 0.42, target: 0.49, eyebrow: '03 / REFINED, THREE TIMES', title: 'Nothing unnecessary.', description: 'Sediment and carbon pre-filtration. A UF hollow-fibre membrane. A final post-carbon polish. Three precise steps toward a beautifully clean glass.', detail: 'PRE-FILTER → UF MEMBRANE → POLISH', metric: '03', unit: 'FILTER STAGES', caption: 'Precision in every passage.' },
  { id: 'mineral', short: 'Mineral', start: 0.56, target: 0.63, eyebrow: '04 / NATURE, RETURNED', title: 'A little more life.', description: 'A natural-stone bio-mineral chamber enriches the water with minerals. A balanced finish, with quality measured against Japan’s 51 tap-water standards.', detail: 'NATURAL-STONE BIO-MINERAL FILTER', metric: '51', unit: 'QUALITY STANDARDS', caption: 'The Japanese benchmark.' },
  { id: 'uv', short: 'UV-C', start: 0.70, target: 0.77, eyebrow: '05 / QUIETLY PROTECTED', title: 'Pure. Cool. On demand.', description: 'Patented UV-C circulation protects the water as it moves into a 9-litre stainless chilled tank. Ready at 4–10°C. No plumbing. No plastic bottles.', detail: 'JAPAN PATENT NO. 7525218', metric: '4–10°', unit: 'CELSIUS', caption: 'Your daily ritual, perfected.' },
  { id: 'desert', short: 'Desert', start: 0.83, target: 0.998, eyebrow: '06 / A NEW KIND OF OASIS', title: 'At home in the extraordinary.', description: 'Bronze, stone and a single glass of water. The mechanism disappears. What remains is a more considered way to live.', detail: 'ENGINEERED IN TOKYO. AT HOME IN THE UAE.', metric: '水', unit: 'MIZU / WATER', caption: 'The essential, reimagined.' },
] as const;

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const smoothstep = (start: number, end: number, value: number) => {
  const x = clamp((value - start) / (end - start));
  return x * x * (3 - 2 * x);
};
export function evaluateStory(progress: number) {
  const p = clamp(progress);
  let chapter = 0;
  chapters.forEach((item, i) => { if (p >= item.start) chapter = i; });
  const open = smoothstep(0.13, 0.24, p) * (1 - smoothstep(0.83, 0.93, p));
  const reveal = [0.15, 0.28, 0.42, 0.56, 0.70].map(start => smoothstep(start, start + 0.07, p) * (1 - smoothstep(0.83, 0.92, p)));
  const focus = [0.14, 0.28, 0.42, 0.56, 0.70].map((start, i) => smoothstep(start, start + 0.035, p) * (1 - smoothstep([0.28, 0.42, 0.56, 0.70, 0.83][i], [0.28, 0.42, 0.56, 0.70, 0.83][i] + 0.035, p)));
  return {
    p, chapter, open, reveal, focus,
    rotation: -0.42 + Math.sin(p * Math.PI * 1.7) * 0.12 + smoothstep(0.83, 0.96, p) * 0.14,
    dune: smoothstep(0.83, 0.94, p),
    photo: smoothstep(0.925, 0.995, p),
    droplets: 1 - smoothstep(0.83, 0.96, p),
    condensation: smoothstep(0.28, 0.33, p) * (1 - smoothstep(0.42, 0.46, p)),
  };
}
export type StoryState = ReturnType<typeof evaluateStory>;
