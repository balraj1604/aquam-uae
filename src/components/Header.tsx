import { useState } from "react";
const links = [
  ["Collection", "#collection"],
  ["Purity", "#water-quality"],
  ["Impact", "#impact"],
  ["Heritage", "#heritage"],
  ["FAQ", "#faq"],
];
export function Header({
  count,
  onBag,
}: {
  count: number;
  onBag: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#arrival" aria-label="AQUAM UAE home">
        AQUAM<span className="country-tag technical">UAE</span>
      </a>
      <nav
        className={`main-nav${open ? " is-open" : ""}`}
        id="main-navigation"
        aria-label="Main navigation"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <button
          className="reserve-button"
          onClick={() => {
            setOpen(false);
            onBag();
          }}
        >
          Reserve <span className="technical">({count})</span>
        </button>
      </div>
    </header>
  );
}
