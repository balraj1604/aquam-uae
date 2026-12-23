import { useId } from "react";
import type { Product } from "../data/products";
export function ProductElevation({
  model,
}: {
  model: NonNullable<Product["elevation"]>;
}) {
  const titleId = useId();
  const container = model === "aq-1000",
    commercial = model === "aq-200";
  const left = commercial ? 114 : 160,
    width = commercial ? 212 : 120;
  return (
    <svg
      className="product-elevation"
      viewBox="0 0 440 480"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>
        {`${model.toUpperCase()} architectural front elevation, schematic, not for construction`}
      </title>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M30 405H410" stroke="#8C6849" />
        {container ? (
          <>
            <rect x="40" y="200" width="280" height="175" />
            <path d="M40 214H320M40 360H320M285 200V375" />
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={`M${52 + i * 14} 222V352`} />
            ))}
            <path d="M320 340H350V295M350 295C350 283 400 283 400 295V368C400 381 350 381 350 368Z M350 295C350 307 400 307 400 295M375 283V249H330" />
            <path
              d="M40 390V420M320 390V420M40 415H320M36 419L44 411M316 419L324 411"
              stroke="#8C6849"
            />
            <path d="M180 190V148H60" stroke="#8C6849" />
          </>
        ) : (
          <>
            <rect x={left} y="95" width={width} height="292" />
            <path
              d={`M${left} 111H${left + width}M${left + 12} 387V402M${left + width - 12} 387V402`}
            />
            <rect
              x={left + width * 0.24}
              y="158"
              width={width * 0.52}
              height="93"
            />
            <path
              d={`M${left + width * 0.5} 158V177H${left + width * 0.6}V188M${left + width * 0.3} 239H${left + width * 0.7}`}
            />
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                d={`M${left + 18} ${284 + i * 8}H${left + width - 18}`}
              />
            ))}
            <path
              d={`M${left - 18} 95H${left - 42}M${left - 18} 387H${left - 42}M${left - 34} 95V387M${left - 38} 99L${left - 30} 91M${left - 38} 391L${left - 30} 383M${left} 415H${left + width}M${left} 407V423M${left + width} 407V423`}
              stroke="#8C6849"
            />
          </>
        )}
      </g>
      <g className="elevation-label" fill="currentColor">
        <text x="30" y="40">
          {model.toUpperCase()} / FRONT ELEVATION
        </text>
        {container ? (
          <>
            <text x="60" y="140">
              10–20 FT MODULE
            </text>
            <text x="330" y="235">
              EXTERNAL
            </text>
            <text x="330" y="250">
              POTABLE TANK
            </text>
            <text x="180" y="435" textAnchor="middle">
              SITE-ENGINEERED FOOTPRINT
            </text>
          </>
        ) : (
          <>
            <text x="220" y="435" textAnchor="middle">
              {commercial ? "1,250" : "531"} mm
            </text>
            <text
              transform={`translate(${left - 48} 245) rotate(-90)`}
              textAnchor="middle"
            >
              {commercial ? "1,600" : "1,160"} mm
            </text>
          </>
        )}
      </g>
    </svg>
  );
}
export function ProductVisual({ product }: { product: Product }) {
  return product.elevation ? (
    <div className="elevation-wrap">
      <ProductElevation model={product.elevation} />
      <span className="elevation-caption technical">
        Architectural elevation · Official photos on request
      </span>
    </div>
  ) : (
    <img
      src={product.image}
      alt={`${product.name}${product.concept ? " · UAE concept finish" : ""}`}
      width={864}
      height={1152}
      loading="lazy"
      decoding="async"
    />
  );
}
