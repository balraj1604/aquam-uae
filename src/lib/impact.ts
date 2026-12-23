// AQUAM's supplied bottle-displacement benchmark. These are gross estimates;
// electricity, filters, servicing and actual site yield are not modeled here.
export function calculateImpact(output: number, units: number, years: number) {
  const dailyLiters = output * units;
  const bottles500ml = dailyLiters * 2 * 365 * years;
  const plasticKg = bottles500ml * 0.02;
  const co2Tonnes = (bottles500ml * 0.2) / 1000;
  const jugs5Gal = Math.round((dailyLiters * 365 * years) / 18.9);
  return { dailyLiters, bottles500ml, plasticKg, co2Tonnes, jugs5Gal };
}
