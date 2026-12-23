export function recommendModel(
  demand: number,
  placement: number,
  power: number,
) {
  const litres = [15, 50, 200, 300][demand];
  if (placement === 2)
    return {
      id: "aq-1000",
      units: 1,
      compatible: power === 1,
      reason:
        "Container architecture with external potable storage for community-scale demand.",
      note:
        power === 1
          ? "Indoor yield and power design need site validation; custom UAE 400V export / renewable integration."
          : "A container requires engineered three-phase or renewable power. Signage is not integrated; review the selected power option.",
    };
  if (placement === 1)
    return {
      id: "aq-80v",
      units: Math.ceil(litres / 32),
      compatible: power !== 2,
      reason:
        "AQ-80V supports outdoor placement and room-temperature dispense.",
      note: `Sizing uses an explicit 32 L/day planning allowance (40% of the 80 L maximum), not a published indoor test. ${power === 2 ? "It has no 27-inch signage; an indoor AQ-60V would need a different placement." : "Verify site humidity and a 230V single-phase circuit."}`,
    };
  if (power === 2)
    return {
      id: "aq-60v",
      units: Math.ceil(litres / 24),
      compatible: true,
      reason:
        "27-inch vertical LCD with chilled water. Sized at the documented ~24 L/day indoor output.",
      note: "Requires indoor placement, floor-load checks and a suitable single-phase supply.",
    };
  if (power === 1 && demand >= 2)
    return {
      id: demand === 3 ? "aq-1000" : "aq-200",
      units: demand === 3 ? 1 : Math.ceil(litres / 100),
      compatible: demand !== 3,
      reason:
        demand === 3
          ? "Community demand warrants a site-engineered container proposal."
          : "Commercial chilled dispense for larger premises with three-phase infrastructure.",
      note:
        demand === 3
          ? "Provide an industrial container location; the selected indoor placement is unsuitable."
          : "100 L/day per unit is a 50%-of-maximum planning allowance, not a measured indoor yield. UAE 400V export needs factory confirmation.",
    };
  return {
    id: demand === 0 ? "aq-20x" : "aq-20xr",
    units: Math.ceil(litres / 12),
    compatible: true,
    reason:
      "Sized at the documented ~12 L/day indoor AC output per unit, with 4–10°C chilled water.",
    note:
      power === 1
        ? "Residential models need a dedicated 230V single-phase circuit; do not connect directly to 400V."
        : "For larger demands, compare a commercial installation with the concierge.",
  };
}
