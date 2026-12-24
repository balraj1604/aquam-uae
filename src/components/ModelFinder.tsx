import { useState } from "react";
import { products, type Product } from "../data/products";
import { recommendModel } from "../lib/modelFinder";
const demandLabels = [
  "1–15 · Villa / Studio",
  "15–50 · Office / Clinic",
  "50–200 · Estate / Lobby",
  "200+ · Resort / Community",
];
export function ModelFinder({
  onSelect,
  onReserve,
}: {
  onSelect: (p: Product, tab?: number) => void;
  onReserve: (p: Product) => void;
}) {
  const [demand, setDemand] = useState(0),
    [placement, setPlacement] = useState(0),
    [power, setPower] = useState(0);
  const result = recommendModel(demand, placement, power),
    product = products.find((p) => p.id === result.id)!;
  return (
    <details className="model-finder">
      <summary className="text-link">Model Finder <span aria-hidden="true">↗</span></summary>
      <div className="section-heading">
        <div>
          <p className="eyebrow">THREE QUICK CHOICES</p>
          <h3 id="finder-title">Find your system.</h3>
        </div>
        <p>Start with demand. Confirm with a site survey.</p>
      </div>
      <div className="finder-controls">
        {[
          {
            legend: "Daily users / demand",
            labels: demandLabels,
            value: demand,
            set: setDemand,
          },
          {
            legend: "Placement",
            labels: [
              "Indoor air-conditioned",
              "Indoor / Sheltered Outdoor",
              "Industrial Container",
            ],
            value: placement,
            set: setPlacement,
          },
          {
            legend: "Power & display",
            labels: [
              "Single-phase 230V",
              "3-phase 400V",
              "Include 27″ Digital Signage",
            ],
            value: power,
            set: setPower,
          },
        ].map((group) => (
          <fieldset key={group.legend}>
            <legend>{group.legend}</legend>
            {group.labels.map((label, i) => (
              <button
                type="button"
                key={label}
                aria-pressed={group.value === i}
                onClick={() => group.set(i)}
              >
                {label}
              </button>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="finder-result" aria-live="polite">
        <div>
          <p className="eyebrow">
            {result.compatible
              ? "RECOMMENDED STARTING POINT"
              : "SITE REVIEW REQUIRED"}
          </p>
          <h3>
            {result.units > 1 ? `${result.units} × ` : ""}
            {product.name}
          </h3>
          <p>{result.reason}</p>
          <p className="small-note">{result.note}</p>
        </div>
        <div className="button-row">
          <button
            className="text-link"
            onClick={() => onSelect(product, 1)}
          >
            Full Specs
          </button>
          <button
            className="button button-dark"
            onClick={() => onReserve(product)}
          >
            {product.price === null ? "Request Proposal" : "Reserve"}
          </button>
        </div>
      </div>
      <p className="small-note">
        Planning: 1 L/person/day, at the upper end of each band (15 / 50 / 200 /
        300 L). Drinking demand only. Recommendations can require multiple
        units; Reserve adds one unit for review.
      </p>
    </details>
  );
}
