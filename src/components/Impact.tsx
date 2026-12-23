import { useState } from "react";
import { products, formatAED } from "../data/products";
import {
  calculateImpact,
  calculateRunningCost,
  defaultYield,
  type OperatingMode,
} from "../lib/impact";
import { Tabs } from "./Tabs";
const num = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 0 }),
  dec = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 2 });
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const dubai = [56, 55, 57, 46, 45, 41, 50, 52, 53, 55, 59, 52],
  abuDhabi = [58, 62, 60, 52, 48, 44, 49, 53, 56, 54, 62, 57];
function ClimateChart() {
  const x = (i: number) => 50 + i * 66,
    y = (v: number) => 270 - (v - 30) * 5;
  const line = (a: number[]) =>
    a.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join(" ");
  return (
    <figure className="climate-chart">
      <div className="section-heading">
        <div>
          <p className="eyebrow">UAE CLIMATE / VERIFIED OBSERVATIONS</p>
          <h3>Measure the air at your site.</h3>
        </div>
        <p>2024 monthly mean relative humidity</p>
      </div>
      <div className="chart-legend">
        <span>━ Dubai</span>
        <span>┄ Abu Dhabi</span>
        <span>··· 40% RH threshold</span>
      </div>
      <div
        className="diagram-scroll"
        role="region"
        aria-label="Dubai and Abu Dhabi humidity chart"
        tabIndex={0}
      >
        <svg
          viewBox="0 0 820 320"
          className="climate-svg"
          role="img"
          aria-labelledby="climate-title climate-desc"
        >
          <title id="climate-title">
            Dubai and Abu Dhabi monthly relative humidity, 2024
          </title>
          <desc id="climate-desc">
            Dubai monthly RH: {dubai.join(", ")} percent. Abu Dhabi:{" "}
            {abuDhabi.join(", ")} percent. Generation may pause at or below 40%
            RH; this is not a yield forecast.
          </desc>
          {[30, 40, 50, 60, 70].map((v) => (
            <g key={v}>
              <path d={`M50 ${y(v)}H776`} className="chart-grid" />
              <text x="35" y={y(v) + 4} textAnchor="end">
                {v}%
              </text>
            </g>
          ))}
          <path d={line(dubai)} className="chart-dubai" />
          <path d={line(abuDhabi)} className="chart-abu" />
          <path d={`M50 ${y(40)}H776`} className="chart-threshold" />
          {months.map((m, i) => (
            <text key={m} x={x(i)} y="301" textAnchor="middle">
              {m}
            </text>
          ))}
        </svg>
      </div>
      <figcaption className="small-note">
        <a
          href="https://uaestat.fcsc.gov.ae/vis?df%5Bag%5D=FCSA&df%5Bds%5D=FCSC-RDS&df%5Bid%5D=DF_CLIMATE_HUMID&df%5Bvs%5D=3.7.0"
          target="_blank"
          rel="noreferrer"
        >
          NCM / UAE.Stat · 2024 airport monthly means ↗
        </a>
        . Indoor conditions differ. Generation may pause at ≤15°C or ≤40% RH.
      </figcaption>
      <details>
        <summary>View monthly data</summary>
        <div
          className="diagram-scroll"
          tabIndex={0}
          role="region"
          aria-label="Monthly RH data"
        >
          <table>
            <caption className="sr-only">Monthly mean RH, percent</caption>
            <thead>
              <tr>
                <th scope="col">Station</th>
                {months.map((m) => (
                  <th scope="col" key={m}>
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { city: "Dubai", data: dubai },
                { city: "Abu Dhabi", data: abuDhabi },
              ].map((row) => (
                <tr key={row.city}>
                  <th scope="row">{row.city}</th>
                  {row.data.map((v, i) => (
                    <td key={i}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
export function Impact() {
  const [productId, setProductId] = useState("aq-20x"),
    [units, setUnits] = useState(1),
    [years, setYears] = useState(1),
    [mode, setMode] = useState<OperatingMode>("typical"),
    [view, setView] = useState(0);
  const [tariff, setTariff] = useState(0.38),
    [benchmark, setBenchmark] = useState("2.5"),
    [custom, setCustom] = useState(1);
  const [yieldOverride, setYieldOverride] = useState<number | null>(null),
    [energyOverride, setEnergyOverride] = useState<number | null>(null),
    [filterOverride, setFilterOverride] = useState<number | null>(null),
    [capitalOverride, setCapitalOverride] = useState<number | null>(null),
    [bonus, setBonus] = useState(true);
  const p = products.find((p) => p.id === productId)!;
  const daily = yieldOverride ?? defaultYield(p, mode),
    energy = energyOverride ?? (p.activeKw === null ? null : p.activeKw * 24),
    filters =
      filterOverride ??
      (p.filterMonths === null ? null : (850 * 12) / p.filterMonths);
  const result = calculateRunningCost({
    product: p,
    units,
    years,
    dailyYield: daily,
    dailyKwh: energy,
    tariff,
    benchmark: benchmark === "custom" ? custom : Number(benchmark),
    annualFilter: filters,
    capitalPerUnit: capitalOverride ?? p.price,
    launchBonus: bonus,
  });
  const impact = calculateImpact(daily, units, years),
    cost = result.costs;
  const changeProduct = (id: string) => {
    setProductId(id);
    setYieldOverride(null);
    setEnergyOverride(null);
    setFilterOverride(null);
    setCapitalOverride(null);
  };
  const readNumber = (value: string) =>
    value === "" ? null : Math.max(0, Number(value));
  return (
    <section
      id="impact"
      className="impact-band section-shell"
      aria-labelledby="impact-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">05 / IMPACT & ROI</p>
          <h2 id="impact-title">
            What your water costs.
            <br />
            What it can replace.
          </h2>
        </div>
        <p className="heading-aside">
          Transparent assumptions.
          <br />
          Editable for your site.
        </p>
      </div>
      <Tabs
        labels={["Running Cost & Payback", "Plastic & CO₂"]}
        value={view}
        onChange={setView}
        id="impact-view"
        label="Calculator view"
      />
      <div className="calculator-controls">
        <label>
          Model
          <select
            value={productId}
            onChange={(e) => changeProduct(e.target.value)}
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Units
          <div className="unit-stepper">
            <button
              aria-label="Decrease units"
              disabled={units === 1}
              onClick={() => setUnits((u) => u - 1)}
            >
              −
            </button>
            <output>{units}</output>
            <button
              aria-label="Increase units"
              disabled={units === 20}
              onClick={() => setUnits((u) => u + 1)}
            >
              +
            </button>
          </div>
        </label>
        <label>
          Time horizon
          <select
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
          >
            {[1, 3, 5].map((y) => (
              <option key={y} value={y}>
                {y} {y === 1 ? "year" : "years"}
              </option>
            ))}
          </select>
        </label>
        <label>
          Operating mode
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as OperatingMode);
              setYieldOverride(null);
            }}
          >
            <option value="typical">Typical Indoor AC</option>
            <option value="peak">Coastal Peak</option>
          </select>
        </label>
        <label>
          Electricity tariff · AED/kWh
          <input
            type="number"
            min="0"
            max="10"
            step="0.01"
            value={tariff}
            onChange={(e) => setTariff(Math.max(0, Number(e.target.value)))}
          />
        </label>
        <label>
          Water comparison
          <select
            value={benchmark}
            onChange={(e) => setBenchmark(e.target.value)}
          >
            <option value="2.5">Premium bottled · AED 2.50/L</option>
            <option value="0.85">5-gallon UAE jugs · AED 0.85/L</option>
            <option value="custom">Custom AED/L</option>
          </select>
        </label>
        {benchmark === "custom" && (
          <label>
            Custom benchmark · AED/L
            <input
              type="number"
              min="0"
              step="0.01"
              value={custom}
              onChange={(e) => setCustom(Math.max(0, Number(e.target.value)))}
            />
          </label>
        )}
      </div>
      <details className="calculator-assumptions">
        <summary>Review / edit site assumptions</summary>
        <div className="calculator-controls">
          <label>
            Production · L/day/unit
            <input
              type="number"
              min="0"
              max={p.output}
              step="1"
              value={daily}
              onChange={(e) =>
                setYieldOverride(
                  Math.min(p.output, Math.max(0, Number(e.target.value))),
                )
              }
            />
          </label>
          <label>
            Electricity · kWh/day/unit
            <input
              type="number"
              min="0"
              step="0.1"
              value={energy ?? ""}
              onChange={(e) => setEnergyOverride(readNumber(e.target.value))}
            />
            {energy === null && (
              <small>
                Enter measured energy; 18.5 A does not establish kWh.
              </small>
            )}
          </label>
          <label>
            Annual filters · AED/unit
            <input
              type="number"
              min="0"
              step="50"
              value={filters ?? ""}
              onChange={(e) => setFilterOverride(readNumber(e.target.value))}
            />
            {filters === null && <small>Enter the annual service quote.</small>}
          </label>
          {p.price === null && (
            <label>
              Quoted equipment price · AED/unit
              <input
                type="number"
                min="0"
                step="100"
                value={capitalOverride ?? ""}
                onChange={(e) => setCapitalOverride(readNumber(e.target.value))}
              />
            </label>
          )}
        </div>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={bonus}
            onChange={(e) => setBonus(e.target.checked)}
          />
          Include launch first-year filter pack (residential / commercial)
        </label>
      </details>
      <p className="small-note assumption-copy">
        {yieldOverride !== null
          ? "Your production input."
          : mode === "peak"
            ? "Coastal Peak uses the model’s rated test output; it is a scenario, not a UAE annual forecast."
            : p.typicalOutput !== null
              ? "Typical output: documented at 25°C / 50% RH."
              : `Indoor planning assumption: ${p.id === "aq-80v" ? "40" : "50"}% of maximum, not a measured model yield.`}{" "}
        Energy defaults to 24 hours at active input, a conservative scenario
        rather than measured consumption. Assumes all produced water is used,
        365 days/year; edit inputs for your site. AED 0.38/kWh is an editable
        planning rate, not a verified DEWA tariff.
      </p>
      <div className="calculator-results" aria-live="polite">
        <div
          role="tabpanel"
          id="impact-view-panel-0"
          aria-labelledby="impact-view-tab-0"
          hidden={view !== 0}
        >
          <div className="metric-grid">
            <article>
              <span>Annual water</span>
              <strong>
                {num.format(result.annualLitres)} <small>L</small>
              </strong>
            </article>
            <article>
              <span>Annual electricity</span>
              <strong>
                {cost ? formatAED(cost.electricity) : "Enter site energy"}
              </strong>
            </article>
            <article>
              <span>Annual filters · recurring</span>
              <strong>
                {cost ? formatAED(cost.filters) : "Enter service quote"}
              </strong>
            </article>
            <article>
              <span>Effective AED/litre · {years}-year ownership</span>
              <strong>
                {cost?.effectivePerLitre != null
                  ? formatAED(cost.effectivePerLitre)
                  : "Requires site costs"}
              </strong>
            </article>
            <article>
              <span>Annual savings · recurring</span>
              <strong>
                {cost ? formatAED(cost.annualSavings) : "Requires site costs"}
              </strong>
            </article>
            <article>
              <span>Estimated payback</span>
              <strong>
                {cost?.payback == null
                  ? "Requires site costs"
                  : cost.payback > 7
                    ? "Beyond service life"
                    : `${dec.format(cost.payback)} years`}
              </strong>
            </article>
          </div>
          {cost && (
            <>
              <p className="small-note">
                First-year filters: {formatAED(cost.firstYearFilters)}.
                First-year savings: {formatAED(cost.firstYearSavings)}.
                Operating cost: {formatAED(cost.operatingPerLitre)}/L across{" "}
                {years} {years === 1 ? "year" : "years"}. Effective cost
                includes equipment; financing, tax, installation, servicing
                beyond filters and backup power are excluded.
              </p>
              {cost.payback !== null && cost.payback > 7 && (
                <p className="payback-note">
                  Value driven by independence, purity & zero plastic rather
                  than direct payback.
                </p>
              )}
            </>
          )}
        </div>
        <div
          role="tabpanel"
          id="impact-view-panel-1"
          aria-labelledby="impact-view-tab-1"
          hidden={view !== 1}
        >
          <div className="metric-grid">
            <article>
              <span>500 ml bottle equivalents</span>
              <strong>{num.format(impact.bottles500ml)}</strong>
            </article>
            <article>
              <span>Gross plastic displacement</span>
              <strong>
                {num.format(impact.plasticKg)} <small>kg</small>
              </strong>
            </article>
            <article>
              <span>Gross bottled-water CO₂ displacement</span>
              <strong>
                {dec.format(impact.co2Tonnes)} <small>t</small>
              </strong>
            </article>
            <article>
              <span>5-gallon / 18.9 L jug equivalents</span>
              <strong>{num.format(impact.jugs5Gal)}</strong>
            </article>
          </div>
          <p className="small-note">
            Across {years} {years === 1 ? "year" : "years"}. Supplied AQUAM
            benchmark: 20 g plastic and 200 g CO₂ per 500 ml bottle. Gross
            displacement, not net lifecycle savings; electricity and filters are
            excluded. Reusable jugs and bottles are alternative volume
            equivalents, not additive savings. Bottle factors do not apply to
            reusable jugs.
          </p>
        </div>
      </div>
      <ClimateChart />
    </section>
  );
}
