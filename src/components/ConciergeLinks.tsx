import { CONCIERGE } from "../data/contact";
export function ConciergeLinks({
  onInquiry,
  compact = false,
}: {
  onInquiry: () => void;
  compact?: boolean;
}) {
  return (
    <div className={`concierge-links${compact ? " compact" : ""}`}>
      {CONCIERGE.whatsappUrl && (
        <a
          className="text-link"
          href={CONCIERGE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp AQUAM UAE Concierge"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M20 11.5a8 8 0 0 1-12 7L3 20l1.5-5A8 8 0 1 1 20 11.5Z M8 7c0 5 4 8 8 8l1-2-3-1-1 1-3-3 1-1-1-2Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
          {!compact && "WhatsApp Concierge"}
        </a>
      )}
      {CONCIERGE.email && (!compact || !CONCIERGE.whatsappUrl) && (
        <a
          className="text-link"
          href={`mailto:${CONCIERGE.email}`}
          aria-label="Email AQUAM UAE Concierge"
        >
          {compact ? <span aria-hidden="true">✉</span> : "Email Concierge ↗"}
        </a>
      )}
      {!CONCIERGE.whatsappUrl && !CONCIERGE.email && (
        <button
          className="text-link"
          onClick={onInquiry}
          aria-label="Contact AQUAM UAE Concierge"
        >
          {compact ? <span aria-hidden="true">✉</span> : "Contact Concierge ↗"}
        </button>
      )}
    </div>
  );
}
