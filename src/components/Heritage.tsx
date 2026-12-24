const milestones = [
  ["2020", "6th Japan Resilience Award · Grand Prize", "最優秀賞"],
  [
    "2023",
    "Air Drip Coffee flagship showroom opens in Shibuya",
    "Air-made water, served in the café.",
  ],
  [
    "2024",
    "Noto Peninsula earthquake emergency relief",
    "AQ-200 deployed for emergency water.",
  ],
  [
    "DEC 2024",
    "First atmospheric water generator at Atsuta Jingu, Nagoya",
    "熱田神宮",
  ],
  [
    "2025",
    "Tokyo Port Brewing air-water brew · AQ-20XR",
    "SusHi Tech Tokyo 2025 pitch · 2nd Place.",
  ],
  [
    "MAY 2026",
    "SANEI Corporation capital & business alliance",
    "Manufacturing and business collaboration.",
  ],
  [
    "JUN 2026",
    "Yahagi Construction Engineering Center · AQ-20X",
    "ZEB & CASBEE Wellness Office S-Rank.",
  ],
  [
    "AUG 2026",
    "Kumamoto M7.1 earthquake relief",
    "AQ-20XR + RO-2500 delivered ~1,000 L/day for different water uses.",
  ],
];
export function Heritage() {
  return (
    <section
      id="heritage"
      className="heritage section-shell"
      aria-labelledby="heritage-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            06 / TOKYO · EST. 2019 · <span lang="ja">東京発</span>
          </p>
          <h2 id="heritage-title">
            <span lang="ja">全ての人にきれいな水を</span>
            <br />
            <span className="heritage-translation">
              Clean water for everyone.
            </span>
          </h2>
        </div>
        <div className="heading-aside">
          <p>
            AQUAM, Inc. <span lang="ja">株式会社アクアム</span>
            <br />
            Founded March 2019 · Shibuya, Tokyo
          </p>
          <p>
            CEO Yuyu Kawasaki
            <br />
            <span lang="ja">代表取締役 河﨑 悠有</span>
          </p>
        </div>
      </div>
      <ol className="heritage-timeline">
        {milestones.map(([date, title, note]) => (
          <li key={date}>
            <span className="technical">{date}</span>
            <div>
              <h3>{title}</h3>
              <p>{note}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="evidence-row">
        <h3>Installed & Demonstrated</h3>
        <p>
          Atsuta Jingu · BLUE FRONT SHIBAURA · Toranomon Hills Forum · Yahagi
          Construction · Nakama City Hall · Nishio City Welfare Center · Air
          Drip Coffee
        </p>
      </div>
      <p className="small-note">
        BLUE FRONT SHIBAURA: 2025 broadcast demonstration. Toranomon Hills
        Forum: 2026 programme deployment. These dates are separate from the June
        2026 Yahagi installation.
      </p>
      <div className="evidence-row">
        <h3>As Seen On</h3>
        <p>TV Tokyo WBS · Fuji TV · TBS · Newsweek Japan · Chunichi Shimbun</p>
      </div>
      <p className="small-note">
        AQUAM pitch-deck highlights: Tokyo 2025 World Athletics & SusHi Tech
        Global Abu Dhabi. These are deck references, separate from the official
        website timeline.
      </p>
      <a
        className="text-link"
        href="https://aquam.jp/news/"
        target="_blank"
        rel="noreferrer"
      >
        AQUAM news archive ↗
      </a>
      <a
        className="text-link source-link"
        href="https://aquam.jp/about/"
        target="_blank"
        rel="noreferrer"
      >
        Company profile ↗
      </a>
    </section>
  );
}
