import { useId, useState } from "react";
import { products, formatAED } from "../data/products";
import {
  calculateImpact,
  calculateRunningCost,
  defaultYield,
  type OperatingMode,
} from "../lib/impact";
import { Tabs } from "./Tabs";

const num = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 0 }),
  dec = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 2 }),
  oneDec = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 1 });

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

function formatCompactAED(value: number) {
  if (value >= 1_000_000) return `${oneDec.format(value / 1_000_000)}M`;
  if (value >= 1_000) return `${num.format(Math.round(value / 1_000))}k`;
  return num.format(Math.round(value));
}

function formatCompactLitres(value: number) {
  if (value >= 1_000_000) return `${oneDec.format(value / 1_000_000)}M L`;
  if (value >= 1_000) return `${oneDec.format(value / 1_000)}k L`;
  return `${num.format(Math.round(value))} L`;
}

interface PaybackChartProps {
  modelName: string;
  units: number;
  years: number;
  annualLitres: number;
  benchmark: number;
  benchmarkLabel: string;
  capital: number | null;
  cost: ReturnType<typeof calculateRunningCost>["costs"];
}

function PaybackChart({
  modelName,
  units,
  years,
  annualLitres,
  benchmark,
  benchmarkLabel,
  capital,
  cost,
}: PaybackChartProps) {
  const id = useId().replace(/:/g, "");
  const horizonYears = 5;
  const left = 64,
    right = 608,
    top = 34,
    bottom = 278;
  const plotW = right - left,
    plotH = bottom - top;
  const xAt = (yr: number) => left + (yr / horizonYears) * plotW;

  // Fallback visual when site energy/quote is not yet entered (e.g. AQ-200 / AQ-1000)
  if (!cost || capital === null) {
    const maxL = Math.max(1000, annualLitres * horizonYears * 1.12);
    const yL = (litres: number) => bottom - (litres / maxL) * plotH;
    const linePath = Array.from({ length: horizonYears + 1 }, (_, yr) => {
      const px = xAt(yr),
        py = yL(annualLitres * yr);
      return `${yr === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`;
    }).join(" ");
    const areaPath = `${linePath} L${xAt(horizonYears).toFixed(1)} ${bottom} L${xAt(0).toFixed(1)} ${bottom} Z`;
    const selectedX = xAt(years);
    const selectedY = yL(annualLitres * years);

    return (
      <figure className="payback-visual">
        <div className="payback-visual-head">
          <div>
            <p className="eyebrow">CUMULATIVE ATMOSPHERIC HARVEST · 5-YEAR CURVE</p>
            <p className="payback-caption">
              {modelName} × {units} · Enter quoted energy &amp; equipment cost in site assumptions to overlay AED payback.
            </p>
          </div>
          <span className="payback-badge">
            {formatCompactLitres(annualLitres * years)} in {years} {years === 1 ? "yr" : "yrs"}
          </span>
        </div>
        <svg
          viewBox="0 0 640 326"
          className="payback-svg"
          role="img"
          aria-labelledby={`${id}-title ${id}-desc`}
        >
          <title id={`${id}-title`}>{`${modelName} cumulative atmospheric water harvest over 5 years`}</title>
          <desc id={`${id}-desc`}>
            Cumulative water produced from air reaches {num.format(annualLitres * years)} litres by year {years} and {num.format(annualLitres * horizonYears)} litres by year 5.
          </desc>
          <defs>
            <linearGradient id={`${id}-harvest`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cdb293" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#cdb293" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const val = maxL * t;
            const py = yL(val);
            return (
              <g key={t}>
                <path d={`M${left} ${py.toFixed(1)} H${right}`} className="chart-grid" />
                <text x={left - 12} y={py + 4} textAnchor="end" className="axis-label">
                  {t === 0 ? "0" : formatCompactLitres(val).replace(" L", "")}
                </text>
              </g>
            );
          })}
          <path d={`M${selectedX.toFixed(1)} ${top} V${bottom}`} className="horizon-rule" />
          <path d={areaPath} fill={`url(#${id}-harvest)`} />
          <path d={linePath} className="curve-aquam" />
          {Array.from({ length: horizonYears + 1 }, (_, yr) => (
            <g key={yr}>
              <circle cx={xAt(yr)} cy={yL(annualLitres * yr)} r={yr === years ? 4.5 : 2.5} className={yr === years ? "dot-highlight" : "dot-aquam"} />
              <text x={xAt(yr)} y={bottom + 26} textAnchor="middle" className="axis-label">
                {yr === 0 ? "Start" : `Yr ${yr}`}
              </text>
            </g>
          ))}
          <circle cx={selectedX} cy={selectedY} r="11" className="dot-halo" />
          <text
            x={Math.min(right - 8, selectedX + 14)}
            y={Math.max(top + 16, selectedY - 12)}
            textAnchor={years >= 4 ? "end" : "start"}
            className="callout-label"
          >
            {formatCompactLitres(annualLitres * years)}
          </text>
        </svg>
      </figure>
    );
  }

  const annualSpend = annualLitres * benchmark;
  const aquamAt = (yr: number) => {
    if (yr <= 0) return capital;
    if (yr <= 1) return capital + (cost.electricity + cost.firstYearFilters) * yr;
    return (
      capital +
      (cost.electricity + cost.firstYearFilters) +
      (cost.electricity + cost.filters) * (yr - 1)
    );
  };
  const spendAt = (yr: number) => annualSpend * yr;

  const maxAED = Math.max(
    10000,
    aquamAt(horizonYears),
    spendAt(horizonYears),
    capital * 1.15,
  ) * 1.12;
  const yAt = (aed: number) => bottom - (aed / maxAED) * plotH;

  const aquamPoints = [0, 1, 2, 3, 4, 5].map((yr) => [xAt(yr), yAt(aquamAt(yr))] as const);
  const spendPoints = [0, 1, 2, 3, 4, 5].map((yr) => [xAt(yr), yAt(spendAt(yr))] as const);

  const aquamPath = aquamPoints
    .map(([px, py], i) => `${i === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`)
    .join(" ");
  const spendPath = spendPoints
    .map(([px, py], i) => `${i === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`)
    .join(" ");

  const payback = cost.payback;
  const hasCrossover =
    payback !== null && Number.isFinite(payback) && payback > 0 && payback <= horizonYears;
  const crossX = hasCrossover ? xAt(payback) : null;
  const crossY = hasCrossover ? yAt(spendAt(payback)) : null;

  // Build shaded savings polygon between comparison spend (top) and AQUAM ownership (bottom) after crossover
  let savingsAreaPath = "";
  if (hasCrossover && crossX !== null && crossY !== null) {
    const startYr = payback;
    const postYears = [1, 2, 3, 4, 5].filter((yr) => yr > startYr);
    const topPts = [
      [crossX, crossY],
      ...postYears.map((yr) => [xAt(yr), yAt(spendAt(yr))]),
    ];
    const bottomPts = [
      ...postYears.slice().reverse().map((yr) => [xAt(yr), yAt(aquamAt(yr))]),
    ];
    const allPts = [...topPts, ...bottomPts];
    savingsAreaPath =
      allPts
        .map(([px, py], i) => `${i === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`)
        .join(" ") + " Z";
  }

  const netFiveYear = spendAt(horizonYears) - aquamAt(horizonYears);
  const selectedX = xAt(years);
  const paybackBadge =
    payback === null
      ? "Site costs needed"
      : !Number.isFinite(payback) || payback > 7
        ? "Purity & independence asset"
        : payback < 1.5
          ? `Payback · ${Math.round(payback * 12)} mos`
          : `Payback · ${oneDec.format(payback)} yrs`;

  return (
    <figure className="payback-visual">
      <div className="payback-visual-head">
        <div>
          <p className="eyebrow">CUMULATIVE COST &amp; PAYBACK · 5-YEAR CURVE</p>
          <div className="payback-legend">
            <span>
              <i className="swatch-bronze" aria-hidden="true" />
              AQUAM ownership
            </span>
            <span>
              <i className="swatch-ivory" aria-hidden="true" />
              {benchmarkLabel}
            </span>
            {hasCrossover && (
              <span>
                <i className="swatch-savings" aria-hidden="true" />
                Net savings zone
              </span>
            )}
          </div>
        </div>
        <span className="payback-badge">{paybackBadge}</span>
      </div>

      <svg
        viewBox="0 0 640 326"
        className="payback-svg"
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
      >
        <title id={`${id}-title`}>{`Cumulative 5-year ownership cost of ${modelName} versus ${benchmarkLabel}`}</title>
        <desc id={`${id}-desc`}>
          AQUAM starts at {formatAED(capital)} and reaches {formatAED(aquamAt(horizonYears))} by year 5. {benchmarkLabel} reaches {formatAED(spendAt(horizonYears))} by year 5. {paybackBadge}.
        </desc>
        <defs>
          <linearGradient id={`${id}-savings`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cdb293" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#cdb293" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id={`${id}-aquam-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cdb293" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#cdb293" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const val = maxAED * t;
          const py = yAt(val);
          return (
            <g key={t}>
              <path d={`M${left} ${py.toFixed(1)} H${right}`} className="chart-grid" />
              <text x={left - 12} y={py + 4} textAnchor="end" className="axis-label">
                {t === 0 ? "0" : formatCompactAED(val)}
              </text>
            </g>
          );
        })}

        {/* Selected ownership horizon vertical hairline */}
        <path d={`M${selectedX.toFixed(1)} ${top} V${bottom}`} className="horizon-rule" />
        <text x={selectedX} y={top - 10} textAnchor="middle" className="horizon-label">
          {years} {years === 1 ? "yr" : "yrs"} selected
        </text>

        {/* Subtle area under AQUAM curve */}
        <path
          d={`${aquamPath} L${right} ${bottom} L${left} ${bottom} Z`}
          fill={`url(#${id}-aquam-fade)`}
        />

        {/* Shaded net savings area after payback */}
        {savingsAreaPath && (
          <path d={savingsAreaPath} fill={`url(#${id}-savings)`} />
        )}

        {/* Comparison water spend curve */}
        <path d={spendPath} className="curve-compare" />

        {/* AQUAM ownership curve */}
        <path d={aquamPath} className="curve-aquam" />

        {/* Year nodes & axis labels */}
        {[0, 1, 2, 3, 4, 5].map((yr) => (
          <g key={yr}>
            <circle
              cx={xAt(yr)}
              cy={yAt(aquamAt(yr))}
              r={yr === years ? 4 : 2.2}
              className={yr === years ? "dot-highlight" : "dot-aquam"}
            />
            <circle
              cx={xAt(yr)}
              cy={yAt(spendAt(yr))}
              r={yr === years ? 3.5 : 2}
              className="dot-compare"
            />
            <text x={xAt(yr)} y={bottom + 26} textAnchor="middle" className="axis-label">
              {yr === 0 ? "Start" : `Yr ${yr}`}
            </text>
          </g>
        ))}

        {/* Glowing payback crossover dot + callout */}
        {hasCrossover && crossX !== null && crossY !== null && (
          <g>
            <circle cx={crossX} cy={crossY} r="13" className="dot-halo" />
            <circle cx={crossX} cy={crossY} r="5" className="dot-crossover" />
            <text
              x={crossX + (payback > 3.6 ? -14 : 14)}
              y={Math.max(top + 22, crossY - 14)}
              textAnchor={payback > 3.6 ? "end" : "start"}
              className="callout-label"
            >
              {payback < 1.5
                ? `Breaks even · ${Math.round(payback * 12)} mos`
                : `Breaks even · ${oneDec.format(payback)} yrs`}
            </text>
          </g>
        )}

        {/* End-of-5-year net callout */}
        {netFiveYear > 0 && (
          <text
            x={right}
            y={Math.max(top + 18, (yAt(spendAt(horizonYears)) + yAt(aquamAt(horizonYears))) / 2 + 4)}
            textAnchor="end"
            className="savings-end-label"
          >
            +AED {formatCompactAED(netFiveYear)} by Yr 5
          </text>
        )}
      </svg>
    </figure>
  );
}

interface ImpactVisualScaleProps {
  years: number;
  daily: number;
  peakOutput: number;
  annualLitres: number;
  benchmark: number;
  benchmarkLabel: string;
  cost: ReturnType<typeof calculateRunningCost>["costs"];
  impact: ReturnType<typeof calculateImpact>;
}

function ImpactVisualScale({
  years,
  daily,
  peakOutput,
  annualLitres,
  benchmark,
  benchmarkLabel,
  cost,
  impact,
}: ImpactVisualScaleProps) {
  const annualSpend = annualLitres * benchmark;
  const recurringAquam = cost ? cost.electricity + cost.filters : null;
  const maxBarCost = Math.max(1, annualSpend, recurringAquam ?? 0);
  const electricityPct =
    cost && maxBarCost > 0 ? Math.min(100, (cost.electricity / maxBarCost) * 100) : 0;
  const filtersPct =
    cost && maxBarCost > 0 ? Math.min(100 - electricityPct, (cost.filters / maxBarCost) * 100) : 0;
  const spendPct = maxBarCost > 0 ? Math.min(100, (annualSpend / maxBarCost) * 100) : 0;
  const savingsPct =
    cost && annualSpend > 0 ? Math.round((cost.annualSavings / annualSpend) * 100) : null;

  const bottleTicks = Math.min(24, Math.max(6, Math.round(Math.log10(Math.max(10, impact.bottles500ml)) * 5)));
  const yieldRatio = Math.min(100, Math.round((daily / Math.max(1, peakOutput)) * 100));

  return (
    <div className="impact-visual-strip" aria-label="Visual cost and environmental displacement breakdown">
      <div className="visual-strip-col">
        <p className="eyebrow">
          {cost ? "ANNUAL RECURRING COST COMPARISON" : "ATMOSPHERIC YIELD PROFILE"}
        </p>
        {cost && recurringAquam !== null ? (
          <div className="cost-bars">
            <div className="visual-bar-row">
              <div className="visual-bar-meta">
                <span>{benchmarkLabel}</span>
                <strong className="technical">{formatAED(annualSpend)} / yr</strong>
              </div>
              <div className="visual-bar-track" aria-hidden="true">
                <span className="visual-bar-fill bar-ivory" style={{ width: `${spendPct}%` }} />
              </div>
            </div>
            <div className="visual-bar-row">
              <div className="visual-bar-meta">
                <span>AQUAM running cost · DEWA + filters</span>
                <strong className="technical">{formatAED(recurringAquam)} / yr</strong>
              </div>
              <div className="visual-bar-track" aria-hidden="true">
                <span className="visual-bar-fill bar-bronze" style={{ width: `${electricityPct}%` }} />
                <span className="visual-bar-fill bar-sand" style={{ width: `${filtersPct}%` }} />
              </div>
              <div className="visual-bar-sub technical">
                <span>DEWA {formatAED(cost.electricity)}</span>
                <span>Filters {formatAED(cost.filters)}</span>
                {savingsPct !== null && savingsPct > 0 && (
                  <span className="bar-savings-tag">{savingsPct}% lower recurring cost</span>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="cost-bars">
            <div className="visual-bar-row">
              <div className="visual-bar-meta">
                <span>Selected site output</span>
                <strong className="technical">{num.format(daily)} L / day / unit</strong>
              </div>
              <div className="visual-bar-track" aria-hidden="true">
                <span className="visual-bar-fill bar-bronze" style={{ width: `${yieldRatio}%` }} />
              </div>
            </div>
            <div className="visual-bar-row">
              <div className="visual-bar-meta">
                <span>Rated peak output (27°C / 60% RH)</span>
                <strong className="technical">{num.format(peakOutput)} L / day / unit</strong>
              </div>
              <div className="visual-bar-track" aria-hidden="true">
                <span className="visual-bar-fill bar-ivory" style={{ width: "100%" }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="visual-strip-col">
        <p className="eyebrow">
          PLASTIC &amp; CARBON SCALE · {years} {years === 1 ? "YEAR" : "YEARS"}
        </p>
        <div className="scale-rows">
          <div className="scale-row">
            <div className="scale-row-head">
              <span className="scale-label">
                <svg viewBox="0 0 20 20" className="scale-icon" aria-hidden="true">
                  <path d="M8 2h4v2l1.5 2.5V17a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V6.5L8 4V2Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                500 ml bottles avoided
              </span>
              <strong className="technical">{num.format(impact.bottles500ml)}</strong>
            </div>
            <div className="bottle-rhythm" aria-hidden="true">
              {Array.from({ length: 24 }, (_, i) => (
                <span key={i} className={i < bottleTicks ? "tick-active" : "tick-idle"} />
              ))}
            </div>
          </div>

          <div className="scale-metrics-row">
            <div className="scale-mini">
              <div className="scale-mini-head">
                <span>Plastic displaced</span>
                <strong className="technical">{num.format(impact.plasticKg)} kg</strong>
              </div>
              <div className="visual-bar-track" aria-hidden="true">
                <span
                  className="visual-bar-fill bar-bronze"
                  style={{ width: `${Math.min(100, Math.max(12, Math.log10(Math.max(10, impact.plasticKg)) * 28))}%` }}
                />
              </div>
            </div>
            <div className="scale-mini">
              <div className="scale-mini-head">
                <span>CO₂ displaced</span>
                <strong className="technical">{dec.format(impact.co2Tonnes)} t</strong>
              </div>
              <div className="visual-bar-track" aria-hidden="true">
                <span
                  className="visual-bar-fill bar-sand"
                  style={{ width: `${Math.min(100, Math.max(12, Math.log10(Math.max(10, impact.co2Tonnes * 1000)) * 22))}%` }}
                />
              </div>
            </div>
            <div className="scale-mini">
              <div className="scale-mini-head">
                <span>5-gallon jugs replaced</span>
                <strong className="technical">{num.format(impact.jugs5Gal)}</strong>
              </div>
              <div className="visual-bar-track" aria-hidden="true">
                <span
                  className="visual-bar-fill bar-ivory"
                  style={{ width: `${Math.min(100, Math.max(12, Math.log10(Math.max(10, impact.jugs5Gal)) * 24))}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClimateChart() {
  const id = useId().replace(/:/g, "");
  const x = (i: number) => 50 + i * 66,
    y = (v: number) => 270 - (v - 30) * 5;
  const line = (a: number[]) =>
    a.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join(" ");
  const dubaiArea = `${line(dubai)} L${x(dubai.length - 1)} ${y(30)} L${x(0)} ${y(30)} Z`;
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
          <defs>
            <linearGradient id={`${id}-dubai-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ece6dc" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ece6dc" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 40, 50, 60, 70].map((v) => (
            <g key={v}>
              <path d={`M50 ${y(v)}H776`} className="chart-grid" />
              <text x="35" y={y(v) + 4} textAnchor="end">
                {v}%
              </text>
            </g>
          ))}
          <path d={dubaiArea} fill={`url(#${id}-dubai-fill)`} />
          <path d={line(dubai)} className="chart-dubai" />
          <path d={line(abuDhabi)} className="chart-abu" />
          <path d={`M50 ${y(40)}H776`} className="chart-threshold" />
          {dubai.map((v, i) => (
            <circle key={`d-${i}`} cx={x(i)} cy={y(v)} r={i === 5 || i === 10 ? 3.5 : 2} className="dot-compare" />
          ))}
          {abuDhabi.map((v, i) => (
            <circle key={`a-${i}`} cx={x(i)} cy={y(v)} r="2" className="dot-aquam" />
          ))}
          <text x={x(5)} y={y(41) - 12} textAnchor="middle" className="climate-callout">
            Jun · 41%
          </text>
          <text x={x(10)} y={y(62) - 12} textAnchor="middle" className="climate-callout">
            Nov · 59–62%
          </text>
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
    [years, setYears] = useState(3),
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
  const benchmarkValue = benchmark === "custom" ? custom : Number(benchmark);
  const benchmarkLabel =
    benchmark === "2.5"
      ? "Bottled water · AED 2.50/L"
      : benchmark === "0.85"
        ? "5-Gallon jugs · AED 0.85/L"
        : `Custom · AED ${dec.format(custom)}/L`;
  const capitalPerUnit = capitalOverride ?? p.price;
  const capitalTotal = capitalPerUnit === null ? null : capitalPerUnit * units;

  const result = calculateRunningCost({
    product: p,
    units,
    years,
    dailyYield: daily,
    dailyKwh: energy,
    tariff,
    benchmark: benchmarkValue,
    annualFilter: filters,
    capitalPerUnit,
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
          <p className="eyebrow">05 / IMPACT &amp; ROI</p>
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

      <div className="impact-stage">
        <div className="impact-selectors">
          <fieldset className="pill-group model-pills">
            <legend>Choose your model</legend>
            {products.map((product) => (
              <button
                key={product.id}
                type="button"
                aria-pressed={productId === product.id}
                onClick={() => changeProduct(product.id)}
              >
                {product.name}
              </button>
            ))}
          </fieldset>
          <div className="impact-options">
            <fieldset className="pill-group">
              <legend>Air at your site</legend>
              <button
                type="button"
                aria-pressed={mode === "typical"}
                onClick={() => {
                  setMode("typical");
                  setYieldOverride(null);
                }}
              >
                Indoor AC
              </button>
              <button
                type="button"
                aria-pressed={mode === "peak"}
                onClick={() => {
                  setMode("peak");
                  setYieldOverride(null);
                }}
              >
                Coastal
              </button>
            </fieldset>
            <fieldset className="pill-group">
              <legend>Compare with</legend>
              {[
                ["2.5", "Bottled"],
                ["0.85", "5-Gallon"],
                ["custom", "Custom"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={benchmark === value}
                  onClick={() => setBenchmark(value)}
                >
                  {label}
                </button>
              ))}
            </fieldset>
            <fieldset className="pill-group">
              <legend>Ownership horizon</legend>
              {[1, 3, 5].map((year) => (
                <button
                  key={year}
                  type="button"
                  aria-pressed={years === year}
                  onClick={() => setYears(year)}
                >
                  {year} {year === 1 ? "year" : "years"}
                </button>
              ))}
            </fieldset>
          </div>
          <label className="units-slider" htmlFor="impact-units">
            <span>
              Number of systems <output>{units.toString().padStart(2, "0")}</output>
            </span>
            <input
              id="impact-units"
              type="range"
              min="1"
              max="20"
              step="1"
              value={units}
              onChange={(event) => setUnits(Number(event.target.value))}
              aria-valuetext={`${units} ${units === 1 ? "system" : "systems"}`}
            />
            <span className="range-limits" aria-hidden="true">
              <span>01</span>
              <span>20</span>
            </span>
          </label>
          {benchmark === "custom" && (
            <label className="custom-benchmark">
              Custom water benchmark · AED/L
              <input
                type="number"
                min="0"
                step="0.01"
                value={custom}
                onChange={(event) =>
                  setCustom(Math.max(0, Number(event.target.value)))
                }
              />
            </label>
          )}
        </div>

        <PaybackChart
          modelName={p.name}
          units={units}
          years={years}
          annualLitres={result.annualLitres}
          benchmark={benchmarkValue}
          benchmarkLabel={benchmarkLabel}
          capital={capitalTotal}
          cost={cost}
        />
      </div>

      <div className="impact-highlights" aria-live="polite">
        <article>
          <span>Water from your air</span>
          <strong>
            {num.format(result.annualLitres)}
            <small>L/yr</small>
          </strong>
        </article>
        <article>
          <span>Annual savings · recurring</span>
          <strong>
            {cost ? (
              <>
                <small>AED</small>
                {num.format(cost.annualSavings)}
              </>
            ) : (
              <span className="metric-pending">Site costs required</span>
            )}
          </strong>
          <p>
            Against{" "}
            {benchmark === "2.5"
              ? "bottled water at AED 2.50/L"
              : benchmark === "0.85"
                ? "5-gallon jugs at AED 0.85/L"
                : `your AED ${custom}/L benchmark`}
          </p>
        </article>
        <article>
          <span>Single-use bottles to dispense</span>
          <strong>
            0<small>plastic bottles</small>
          </strong>
          <p>Refill your glass, from your own source.</p>
        </article>
      </div>

      <ImpactVisualScale
        years={years}
        daily={daily}
        peakOutput={p.output}
        annualLitres={result.annualLitres}
        benchmark={benchmarkValue}
        benchmarkLabel={benchmarkLabel}
        cost={cost}
        impact={impact}
      />

      <Tabs
        labels={["Running Cost & Payback", "Plastic & CO₂"]}
        value={view}
        onChange={setView}
        id="impact-view"
        label="Calculator view"
      />
      <div className="calculator-results" aria-live="polite">
        <div
          role="tabpanel"
          id="impact-view-panel-0"
          aria-labelledby="impact-view-tab-0"
          hidden={view !== 0}
        >
          <div className="metric-grid">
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
                {years} {years === 1 ? "year" : "years"} (excluding equipment).
                Illustrative DEWA slab assumption: AED {dec.format(tariff)}/kWh;
                edit below for your tariff.
              </p>
              {cost.payback !== null && cost.payback > 7 && (
                <p className="payback-note">
                  Value driven by independence, purity &amp; zero plastic rather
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

      <details className="calculator-assumptions">
        <summary>Review / edit site assumptions</summary>
        <div className="calculator-controls">
          <label>
            Electricity tariff · AED/kWh
            <input
              type="number"
              min="0"
              max="10"
              step="0.01"
              value={tariff}
              onChange={(event) =>
                setTariff(Math.max(0, Number(event.target.value)))
              }
            />
          </label>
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
          Include Complimentary First-Year Dubai Filter Pack
        </label>
        <p className="small-note assumption-copy">
          Default yield uses typical indoor AC conditions (~25°C / 50% RH) where
          verified by AQUAM. Peak output reflects 27°C / 60% RH. Filter pricing
          reflects the published AED 850 UAE pack at each model&apos;s verified
          interval (annual for AQ-20X/AQ-20XR; every 6 months for
          AQ-80V/AQ-60V).
        </p>
      </details>

      <ClimateChart />
    </section>
  );
}
