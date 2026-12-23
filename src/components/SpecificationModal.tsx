import { useEffect, useRef, useState } from "react";
import {
  type Product,
  type Spec,
  formatAED,
  depositFor,
  filtrationStages,
  filterInterval,
  typicalYield,
} from "../data/products";
import { media } from "../lib/media";
import { Dialog } from "./Dialog";
import { ProductVisual } from "./ProductElevation";
import { Tabs } from "./Tabs";
const tabs = [
  "Overview",
  "Technical Datasheet",
  "Filtration & Maintenance",
  "UAE Pricing",
];
function SpecTable({ rows }: { rows: Spec[] }) {
  return (
    <dl className="spec-sheet">
      {rows.map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function SpecificationModal({
  product,
  initialTab = 0,
  onClose,
  onAdd,
  onQuote,
}: {
  product: Product;
  initialTab?: number;
  onClose: () => void;
  onAdd: (p: Product) => void;
  onQuote: () => void;
}) {
  const [tab, setTab] = useState(initialTab),
    scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [tab]);
  const price =
    product.price === null ? "Custom Quote" : formatAED(product.price);
  return (
    <Dialog titleId="spec-title" className="spec-dialog" onClose={onClose}>
      <header className="spec-header">
        <p className="eyebrow">AQUAM / UAE COLLECTION</p>
        <h2 id="spec-title">{product.name}</h2>
        <Tabs
          labels={tabs}
          value={tab}
          onChange={setTab}
          id="spec"
          label="Specification sections"
        />
      </header>
      <div className="spec-scroll" ref={scrollRef}>
        <div
          hidden={tab !== 0}
          role="tabpanel"
          id="spec-panel-0"
          aria-labelledby="spec-tab-0"
          tabIndex={0}
        >
          <div className="spec-overview">
            <div className="spec-overview-art">
              <ProductVisual product={product} />
            </div>
            <div>
              <h3>{product.cardDetail}</h3>
              <p>{product.description}</p>
              <p>{product.dailyYield}</p>
              <p>{typicalYield(product)}</p>
              {product.concept && (
                <p className="concept-tag">{product.concept}</p>
              )}
              <p>{product.use}</p>
            </div>
          </div>
        </div>
        <div
          hidden={tab !== 1}
          role="tabpanel"
          id="spec-panel-1"
          aria-labelledby="spec-tab-1"
          tabIndex={0}
        >
          <h3>Technical Datasheet</h3>
          <SpecTable rows={product.specs} />
        </div>
        <div
          hidden={tab !== 2}
          role="tabpanel"
          id="spec-panel-2"
          aria-labelledby="spec-tab-2"
          tabIndex={0}
        >
          <h3>Filtration & Maintenance</h3>
          <p>{product.filtration}</p>
          <ol className="filtration-stages">
            {filtrationStages.map((s) => (
              <li key={s.title}>
                <h4>{s.title}</h4>
                <p>{s.detail}</p>
              </li>
            ))}
          </ol>
          <p>
            {filterInterval(product)}. AED 850 per AF-1/2/3 replacement kit for
            compatible models.
          </p>
          <p>
            Complimentary first-year Dubai filter pack at launch. Industrial
            service is specified per project.
          </p>
          <p>
            {product.autoPause}. Output depends on temperature and humidity.
          </p>
        </div>
        <div
          hidden={tab !== 3}
          role="tabpanel"
          id="spec-panel-3"
          aria-labelledby="spec-tab-3"
          tabIndex={0}
        >
          <h3>UAE Pricing</h3>
          <SpecTable
            rows={[
              ["Model", price],
              [
                "25% refundable deposit",
                product.price === null
                  ? "Based on accepted proposal"
                  : formatAED(depositFor(product.price)),
              ],
              [
                "Warranty",
                "1-year standard · extend to 5 years total for AED 2,400",
              ],
              ["Electrical configuration", product.supply],
              [
                "Delivery",
                "Approximately 3 months, subject to order confirmation",
              ],
              [
                "Launch inclusion",
                "Complimentary first-year Dubai filter pack for residential / commercial units",
              ],
            ]}
          />
          <p className="small-note">
            Final quotation defines taxes, installation, delivery and export
            conformity. No payment is collected on this site.
          </p>
        </div>
      </div>
      <footer className="spec-purchase">
        <a
          className="button button-outline"
          href={media(product.datasheet)}
          download
        >
          Download Spec Sheet (PDF)
        </a>
        <button
          className="button button-dark"
          onClick={() => (product.price === null ? onQuote() : onAdd(product))}
        >
          {product.price === null ? "Request Proposal" : `Reserve · ${price}`}
        </button>
      </footer>
    </Dialog>
  );
}
