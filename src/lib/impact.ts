import type { Product } from "../data/products";
export function calculateImpact(output: number, units: number, years: number) {
  const dailyLiters = output * units,
    bottles500ml = dailyLiters * 2 * 365 * years;
  return {
    dailyLiters,
    bottles500ml,
    plasticKg: bottles500ml * 0.02,
    co2Tonnes: (bottles500ml * 0.2) / 1000,
    jugs5Gal: Math.round((dailyLiters * 365 * years) / 18.9),
  };
}
export type OperatingMode = "typical" | "peak";
export function defaultYield(p: Product, mode: OperatingMode) {
  return mode === "peak"
    ? p.output
    : (p.typicalOutput ?? p.output * (p.id === "aq-80v" ? 0.4 : 0.5));
}
export interface CostInput {
  product: Product;
  units: number;
  years: number;
  dailyYield: number;
  dailyKwh: number | null;
  tariff: number;
  benchmark: number;
  annualFilter: number | null;
  capitalPerUnit: number | null;
  launchBonus: boolean;
}
export function calculateRunningCost(input: CostInput) {
  const {
    product,
    units,
    years,
    dailyYield,
    dailyKwh,
    tariff,
    benchmark,
    annualFilter,
    capitalPerUnit,
    launchBonus,
  } = input;
  const annualLitres = dailyYield * units * 365;
  if (dailyKwh === null || annualFilter === null || annualLitres <= 0)
    return { annualLitres, costs: null };
  const electricity = dailyKwh * 365 * tariff * units;
  const filters = annualFilter * units;
  const filterCredit = launchBonus && product.id !== "aq-1000" ? filters : 0;
  const operatingTotal = (electricity + filters) * years - filterCredit;
  const annualSavings = annualLitres * benchmark - electricity - filters;
  const firstYearSavings = annualSavings + filterCredit;
  const capital = capitalPerUnit === null ? null : capitalPerUnit * units;
  const payback =
    capital === null
      ? null
      : capital === 0
        ? 0
        : firstYearSavings > 0 && capital <= firstYearSavings
          ? capital / firstYearSavings
          : annualSavings > 0
            ? 1 + (capital - firstYearSavings) / annualSavings
            : Infinity;
  return {
    annualLitres,
    costs: {
      electricity,
      filters,
      firstYearFilters: filters - filterCredit,
      operatingTotal,
      annualSavings,
      firstYearSavings,
      payback,
      effectivePerLitre:
        capital === null
          ? null
          : (capital + operatingTotal) / (annualLitres * years),
      operatingPerLitre: operatingTotal / (annualLitres * years),
    },
  };
}
