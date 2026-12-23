import type { Product } from '../data/products';
export function ProductVisual({ product, className = '' }: { product: Product; className?: string }) {
  if (product.image) return <img className={`product-image ${className}`} src={product.image} alt={`${product.name} — ${product.finish}`} loading="lazy" />;
  const container = product.id === 'aq-1000';
  return <svg className={`product-elevation ${className}`} viewBox="0 0 400 400" role="img" aria-label={`${product.name} architectural elevation; indicative illustration`}>
    <defs><pattern id={`hatch-${product.id}`} width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0v8" stroke="currentColor" strokeWidth="0.7" opacity="0.25" /></pattern></defs>
    <g fill="none" stroke="currentColor" strokeWidth="1.2">
      {container ? <><path d="M42 135h288v161H42zM330 135l28-20v160l-28 21M42 135l27-20h289" /><path d="M54 151h263v130H54z" fill={`url(#hatch-${product.id})`} /><path d="M260 154h43v125h-43zM274 154v125M285 214h7" /><circle cx="104" cy="209" r="32" /><circle cx="183" cy="209" r="32" />{[104, 183].map(x => <g key={x}><path d={`M${x - 25} 209h50M${x} 184v50M${x - 18} 191l36 36M${x - 18} 227l36-36`} /></g>)}<path d="M42 306h288m-288-5v10m288-10v10" /></> : <><path d="M136 80h121v240H136zM257 80l29-19v238l-29 21M136 80l28-19h122M136 111h121M257 111l29-19" /><path d="M150 131h94v170h-94z" fill={`url(#hatch-${product.id})`} /><path d="M172 116v64h50v-64M182 119v32h30v-32M179 190h36M145 326h103M137 341h120m-120-5v10m120-10v10M120 80v240m-5-240h10m-10 240h10" /><circle cx="237" cy="98" r="3" /></>}
    </g><text x="200" y="365" textAnchor="middle" fill="currentColor" fontFamily="monospace" fontSize="9" letterSpacing="2">{container ? 'INFRASTRUCTURE / ELEVATION' : 'ARCHITECTURAL / ELEVATION'}</text>
  </svg>;
}
