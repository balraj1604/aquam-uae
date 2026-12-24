import { filtrationStages, patent } from "../data/products";
import { media } from "../lib/media";
const steps = ["Air Intake", "Condensation", "Filtration", "Mineralization", "Dispensation"];
export function WaterQuality() {
  return (
    <section id="water-quality" className="water-quality" aria-labelledby="quality-title">
      <div className="quality-image">
        <img src={media("editorial/water-glass-pure.jpg")} alt="A crystal glass of pure water over ripples on dark slate" width={1280} height={720} loading="lazy" decoding="async" />
      </div>
      <div className="quality-editorial">
        <p className="eyebrow">04 / WATER QUALITY & PURITY</p>
        <h2 id="quality-title">From air<br />to glass.</h2>
        <p className="quality-intro">Filtered, mineralized and circulated.<br />No bottle exchange. No water pipe.</p>
        <ol className="quality-stages">
          {filtrationStages.map((stage, i) => (
            <li key={stage.title}>
              <h3><span>{i + 1}.</span> {steps[i]}</h3>
              <p>{stage.title}. {stage.detail}</p>
            </li>
          ))}
        </ol>
        <div className="quality-proof">
          <strong className="quality-number">51</strong>
          <p>Japan Water Supply Act criteria (MHLW), verified in AQUAM’s published AQ-20XR water-quality statement.</p>
        </div>
        <p>Clean, easy to drink, pleasantly mellow taste. AQUAM describes its water as “safe for small children and pregnant women.” Maintain filters and follow storage instructions.</p>
        <a className="text-link" href="https://aquam.jp/products/homeandoffice/" target="_blank" rel="noreferrer">Official water-quality statement ↗</a>
        <p className="small-note">{patent} — cited in the AQUAM engineering deck. AQ-80V uses 3-stage water + ceramic filtration and automatic UV circulation every two hours.</p>
      </div>
    </section>
  );
}
