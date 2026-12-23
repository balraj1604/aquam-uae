import { useState } from "react";
import {
  products,
  formatAED,
  typicalYield,
  filterInterval,
  type Product,
} from "../data/products";
import { media } from "../lib/media";
import { ProductVisual } from "./ProductElevation";
import { ModelFinder } from "./ModelFinder";
import { Tabs } from "./Tabs";
const views = [
  "Capacity & Price",
  "Dimensions & Power",
  "Filtration & Climate",
];
export function Collection({
  onSelect,
  onReserve,
  onQuote,
}: {
  onSelect: (p: Product, tab?: number) => void;
  onReserve: (p: Product) => void;
  onQuote: () => void;
}) {
  const [view, setView] = useState(0);
  const headings = [
    ["Model", "Yield: max / typical", "Dispense / tank", "Price"],
    ["Model", "Dimensions / weight", "Electrical supply", "Input power"],
    ["Model", "Filtration", "Replacement cycle", "Climate"],
  ];
  return (
    <section
      className="collection section-shell"
      id="collection"
      aria-labelledby="collection-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">04 / THE COLLECTION</p>
          <h2 id="collection-title">
            Six systems.
            <br />
            One new water source.
          </h2>
        </div>
        <p className="heading-aside">
          22 to 1,000 litres a day at rated conditions.
          <br />
          Indoor output is lower.
        </p>
      </div>
      <ModelFinder onSelect={onSelect} onReserve={onReserve} />
      <div className="product-grid">
        {products.map((p) => (
          <article className="product-card" key={p.id}>
            <button
              className="product-image"
              onClick={() => onSelect(p, 0)}
              aria-label={`Explore ${p.name} overview`}
            >
              <ProductVisual product={p} />
            </button>
            <div className="product-heading">
              <h3>{p.name}</h3>
              <span className="technical">
                {p.price === null ? "Custom Quote" : formatAED(p.price)}
              </span>
            </div>
            <p className="product-finish">{p.cardDetail}</p>
            <p>{p.use}</p>
            <div className="yield-pair">
              <p>{p.dailyYield}</p>
              <p>{typicalYield(p)}</p>
            </div>
            {p.concept && <p className="concept-tag">{p.concept}</p>}
            <a
              className="text-link pdf-link"
              href={media(p.datasheet)}
              download
            >
              Download PDF ↓<span className="sr-only"> · {p.name}</span>
            </a>
            <div className="product-actions">
              <button
                className="button button-outline"
                onClick={() => onSelect(p, 1)}
                aria-label={`Full Datasheet for ${p.name}`}
              >
                Full Datasheet
              </button>
              <button
                className="button button-dark"
                onClick={() => (p.price === null ? onQuote() : onReserve(p))}
                aria-label={
                  p.price === null
                    ? "Request AQ-1000 Proposal"
                    : `Reserve ${p.name}`
                }
              >
                {p.price === null ? "Request Proposal" : "Reserve"}
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="model-comparison">
        <div className="section-heading">
          <h3 id="compare-title">Compare All 6 Models</h3>
          <p>Open a model for its full specification.</p>
        </div>
        <Tabs
          labels={views}
          value={view}
          onChange={setView}
          id="compare"
          label="Comparison view"
        />
        {views.map((_, i) => (
          <div
            hidden={view !== i}
            key={i}
            role="tabpanel"
            id={`compare-panel-${i}`}
            aria-labelledby={`compare-tab-${i}`}
          >
            <div
              className="comparison-scroll"
              role="region"
              aria-label={`${views[i]} table`}
              tabIndex={0}
            >
              <table className="comparison-table">
                <caption className="sr-only">
                  {views[i]} · all six AQUAM models
                </caption>
                <thead>
                  <tr>
                    {headings[i].map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <th scope="row">
                        <button
                          className="comparison-model"
                          onClick={() => onSelect(p, 1)}
                        >
                          {p.name} ↗
                        </button>
                      </th>
                      {(i === 0
                        ? [
                            <>
                              {p.dailyYield}
                              <small>{typicalYield(p)}</small>
                            </>,
                            <>
                              {p.chilled}
                              <small>{p.tank}</small>
                            </>,
                            p.price === null
                              ? "Custom Quote"
                              : formatAED(p.price),
                          ]
                        : i === 1
                          ? [
                              <>
                                {p.dimensions}
                                <small>{p.weight}</small>
                              </>,
                              p.supply,
                              p.power,
                            ]
                          : [p.filtration, filterInterval(p), p.autoPause]
                      ).map((cell, n) => (
                        <td key={n}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
      <p className="collection-note small-note">
        25% refundable deposit arranged with concierge; no online payment. Allow
        approximately 3 months for build and export, subject to order
        confirmation. UAE electrical configuration and delivery scope confirmed
        per order.
      </p>
    </section>
  );
}
