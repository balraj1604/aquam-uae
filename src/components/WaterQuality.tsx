import { filtrationStages, patent } from "../data/products";
export function WaterQuality() {
  return (
    <section
      id="water-quality"
      className="water-quality section-shell"
      aria-labelledby="quality-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 / WATER QUALITY & TASTE</p>
          <h2 id="quality-title">From air to glass.</h2>
        </div>
        <p className="heading-aside">
          Filtered, mineralized and circulated.
          <br />
          No bottle exchange. No water pipe.
        </p>
      </div>
      <ol className="quality-stages">
        {filtrationStages.map((s, i) => (
          <li key={s.title}>
            <span className="stage-mark technical">
              {String.fromCharCode(65 + i)} /
            </span>
            <h3>{s.title}</h3>
            <p>{s.detail}</p>
          </li>
        ))}
      </ol>
      <div className="quality-proof">
        <div>
          <strong className="quality-number technical">51</strong>
          <p>
            Japan Water Supply Act criteria (MHLW), verified in AQUAM’s
            published AQ-20XR water-quality statement.
          </p>
        </div>
        <div>
          <h3>
            Clean, easy to drink,
            <br />
            pleasantly mellow taste.
          </h3>
          <p>
            AQUAM describes its water as “safe for small children and pregnant
            women.” Maintain filters and follow storage instructions.
          </p>
          <a
            className="text-link"
            href="https://aquam.jp/products/homeandoffice/"
            target="_blank"
            rel="noreferrer"
          >
            Official water-quality statement ↗
          </a>
        </div>
      </div>
      <p className="small-note">
        {patent} — cited in the AQUAM engineering deck. AQ-80V uses 3-stage
        water + ceramic filtration and automatic UV circulation every two hours.
      </p>
    </section>
  );
}
