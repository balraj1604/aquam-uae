import { useRef } from "react";
export function Tabs({
  labels,
  value,
  onChange,
  id,
  label,
}: {
  labels: readonly string[];
  value: number;
  onChange: (n: number) => void;
  id: string;
  label: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {labels.map((text, i) => (
        <button
          type="button"
          key={text}
          ref={(el) => {
            refs.current[i] = el;
          }}
          role="tab"
          id={`${id}-tab-${i}`}
          aria-controls={`${id}-panel-${i}`}
          aria-selected={i === value}
          tabIndex={i === value ? 0 : -1}
          onClick={() => onChange(i)}
          onKeyDown={(e) => {
            const next =
              e.key === "ArrowRight"
                ? (i + 1) % labels.length
                : e.key === "ArrowLeft"
                  ? (i + labels.length - 1) % labels.length
                  : e.key === "Home"
                    ? 0
                    : e.key === "End"
                      ? labels.length - 1
                      : null;
            if (next !== null) {
              e.preventDefault();
              onChange(next);
              refs.current[next]?.focus();
            }
          }}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
