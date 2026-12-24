import { useId } from "react";
import type { Product } from "../data/products";

/** Sculptural concept studies; specifications remain in the datasheet. */
export function ProductElevation({ model }: { model: NonNullable<Product["elevation"]> }) {
  const id = useId().replace(/:/g, "");
  const wide = model === "aq-1000", commercial = model === "aq-200";
  const x = wide ? 66 : commercial ? 112 : 151;
  const y = wide ? 197 : commercial ? 108 : 80;
  const w = wide ? 268 : commercial ? 184 : 118;
  const h = 405 - y, depth = wide ? 46 : 40;
  return (
    <svg className="product-elevation" viewBox="0 0 440 480" role="img" aria-labelledby={`${id}-title`}>
      <title id={`${id}-title`}>{`${model.toUpperCase()} dark graphite sculptural concept study; final configuration by proposal`}</title>
      <defs>
        <linearGradient id={`${id}-front`} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#514a41" /><stop offset=".15" stopColor="#46413a" /><stop offset=".8" stopColor="#2c2b28" /><stop offset="1" stopColor="#34322d" />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="0" x2="1"><stop stopColor="#242422" /><stop offset="1" stopColor="#171818" /></linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#736b5c" /><stop offset="1" stopColor="#393832" /></linearGradient>
        <radialGradient id={`${id}-shadow`}><stop stopColor="#302a22" stopOpacity=".26" /><stop offset="1" stopColor="#302a22" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-recess`} x1="0" x2="0" y1="0" y2="1"><stop stopColor="#0e1010" /><stop offset="1" stopColor="#282926" /></linearGradient>
      </defs>
      <ellipse cx="226" cy="420" rx={wide ? 190 : 142} ry="27" fill={`url(#${id}-shadow)`} />
      <path d={`M${x} ${y}l${depth} -22h${w}l-${depth} 22Z`} fill={`url(#${id}-top)`} />
      <path d={`M${x+w} ${y}l${depth} -22v${h}l-${depth} 22Z`} fill={`url(#${id}-side)`} />
      <path d={`M${x} ${y}h${w}v${h}H${x}Z`} fill={`url(#${id}-front)`} />
      <path d={`M${x} ${y}h${w}`} stroke="#b3a388" strokeOpacity=".32" />
      {wide ? (
        <g>
          {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${x+16+i*16} ${y+23}v${h-42}`} stroke={i % 2 ? "#191b19" : "#70695b"} strokeOpacity=".3" strokeWidth="3" />)}
          <path d={`M${x+18} ${y+10}h56v7h-56Z`} fill="#1c201f" />
        </g>
      ) : (
        <g>
          <path d={`M${x+w*.23} ${y+65}h${w*.54}v83H${x+w*.23}Z`} fill={`url(#${id}-recess)`} />
          <path d={`M${x+w*.48} ${y+66}v15h8v9`} stroke="#96968c" strokeWidth="3" fill="none" />
          <path d={`M${x+w*.28} ${y+143}h${w*.44}`} stroke="#706b5f" strokeWidth="2" />
          <circle cx={x+w*.5} cy={y+37} r="2" fill="#b4c2be" />
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${x+16} ${y+h-88+i*4}h${w-32}`} stroke="#151917" strokeOpacity=".65" />)}
        </g>
      )}
      <path d={`M${x+4} 405h${w-8}v5h-${w-8}Z`} fill="#191b19" />
    </svg>
  );
}
export function ProductVisual({ product }: { product: Product }) {
  return product.elevation ? <ProductElevation model={product.elevation} /> : (
    <div className={`product-photo product-photo-${product.id}`}>
      <img src={product.image} alt={`${product.name}${product.concept ? " · UAE concept finish" : ""}`} width={864} height={1152} loading="lazy" decoding="async" />
    </div>
  );
}
