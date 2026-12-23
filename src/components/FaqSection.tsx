import { useState } from "react";
import { Tabs } from "./Tabs";
const groups = [
  {
    name: "Water Quality & Taste",
    items: [
      [
        "Is the water tested?",
        "AQUAM reports AQ-20XR water verified against Japan’s 51 Water Supply Act criteria (MHLW). Follow the model’s filter and hygiene instructions.",
      ],
      [
        "How does it taste?",
        "AQUAM describes a clean, easy-to-drink, pleasantly mellow taste after natural mineral-stone filtration.",
      ],
      [
        "Can children drink it?",
        "The official wording is “safe for small children and pregnant women.” This describes maintained AQUAM water; follow individual medical guidance where needed.",
      ],
      [
        "Is the water hot or chilled?",
        "AQ-20X, AQ-20XR, AQ-60V and AQ-200 dispense at 4–10°C. AQ-80V dispenses at room temperature. Residential units do not supply hot water.",
      ],
    ],
  },
  {
    name: "Installation & UAE Climate",
    items: [
      [
        "How much will a home unit make?",
        "AQ-20X / 20XR: up to 22 L/day at 27°C / 60% RH; about 12 L/day at 25°C / 50% RH. Lower indoor humidity reduces production.",
      ],
      [
        "When can generation pause?",
        "Generation may pause at 15°C or lower, or 40% RH or lower. Airport humidity is not a prediction of the air inside your room.",
      ],
      [
        "Can I put it outdoors?",
        "AQ-20X / 20XR are indoor-only: avoid sunlight, splashes and heat sources. AQ-80V is the indoor/outdoor stand model.",
      ],
      [
        "What does installation need?",
        "A stable level floor, 20 cm clearance and the correct dedicated electrical supply. No plumbing for residential units. Allow 48 hours initially and discard the first litre; check weight and access for larger units.",
      ],
    ],
  },
  {
    name: "Maintenance & Filters",
    items: [
      [
        "How often do filters change?",
        "AF-1/2/3: annually for AQ-20X / 20XR; every 6 months for AQ-60V / 80V, adjusted for conditions. The compatible kit is user-replaceable.",
      ],
      [
        "What does a kit cost?",
        "The Japanese set is ¥24,200; the UAE kit is AED 850. Launch orders include a complimentary first-year Dubai filter pack for residential and commercial units.",
      ],
      [
        "What if I leave it unused?",
        "The stored-water guideline is 10 days. After 10 days unused, drain and restart. Long shutdowns require drain mode, cleaning and a new filter per the manual.",
      ],
      [
        "Should I switch it off each night?",
        "Keep power on for hygiene circulation. After an hour without dispensing, discard the first 100 mL. Expect compressor/fan sound; residential units have no drip tray.",
      ],
    ],
  },
  {
    name: "Ordering & Warranty",
    items: [
      [
        "What does Reserve do?",
        "It prepares a pro-forma invoice and sends a request when submission is available. No payment is taken. The concierge confirms final scope and a 25% refundable deposit.",
      ],
      [
        "How long is delivery?",
        "Plan for approximately 3 months, subject to factory confirmation. The final quotation sets export configuration, taxes, shipping and installation.",
      ],
      [
        "What warranty is included?",
        "One year standard; extend to five years total for AED 2,400. AQUAM’s published service-life guideline is seven years.",
      ],
      [
        "Is the bronze AQ-20X the Japan edition?",
        "The imagery shows a UAE Brushed-Bronze Concept Finish. The official Japan edition features wood-panel finishing. Confirm the ordered finish with the concierge.",
      ],
    ],
  },
  {
    name: "Emergency & BCP",
    items: [
      [
        "Does it work during a water outage?",
        "Yes, if electrical power and suitable air conditions remain available. It is an extra source alongside stored water.",
      ],
      [
        "Does it work during a power outage?",
        "Generation stops without power. Arrange correctly sized backup power or a generator and keep an emergency reserve.",
      ],
      [
        "How much emergency water should a business store?",
        "Tokyo’s business guideline uses three days of reserves at three litres per person per day. Do not subtract weather-dependent generation from the stored reserve.",
      ],
      [
        "Is RO-2500 water drinking water?",
        "No. RO-2500 treats pool, river or tank water for handwashing and sanitation, up to 2,500 L/day. It is not for drinking or seawater.",
      ],
    ],
  },
];
export function FaqSection() {
  const [category, setCategory] = useState(0);
  return (
    <section id="faq" className="faq section-shell" aria-labelledby="faq-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">08 / QUESTIONS & ANSWERS</p>
          <h2 id="faq-title">Before you reserve.</h2>
        </div>
        <a
          className="text-link"
          href="https://aquam.jp/faq/"
          target="_blank"
          rel="noreferrer"
        >
          Source: AQUAM’s official FAQs ↗
        </a>
      </div>
      <Tabs
        labels={groups.map((g) => g.name)}
        value={category}
        onChange={setCategory}
        id="faq"
        label="FAQ categories"
      />
      {groups.map((group, i) => (
        <div
          key={group.name}
          hidden={category !== i}
          role="tabpanel"
          id={`faq-panel-${i}`}
          aria-labelledby={`faq-tab-${i}`}
          className="faq-panel"
        >
          {group.items.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      ))}
    </section>
  );
}
