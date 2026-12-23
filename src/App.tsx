import { useEffect, useState } from "react";
import {
  addons,
  products,
  type AddonId,
  type BagItem,
  type Product,
} from "./data/products";
import { CONCIERGE } from "./data/contact";
import { WaterQuality } from "./components/WaterQuality";
import { Heritage } from "./components/Heritage";
import { OwnershipAndBcp } from "./components/OwnershipAndBcp";
import { FaqSection } from "./components/FaqSection";
import { ConciergeLinks } from "./components/ConciergeLinks";
import { Header } from "./components/Header";
import { ScrollShowcase } from "./components/ScrollShowcase";
import { Spaces } from "./components/Spaces";
import { Collection } from "./components/Collection";
import { Impact } from "./components/Impact";
import { SpecificationModal } from "./components/SpecificationModal";
import { ReservationBag, type Reservation } from "./components/ReservationBag";
import { QuoteRequest } from "./components/QuoteRequest";

const STORAGE_KEY = "aquam-reservation-v2";
function loadBag(): BagItem[] {
  try {
    const saved: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]",
    );
    if (!Array.isArray(saved)) return [];
    const result: BagItem[] = [];
    for (const item of saved.slice(0, 5)) {
      if (item?.productId === "aq-80") item.productId = "aq-80v";
      if (
        !item ||
        typeof item !== "object" ||
        !products.some(
          (product) => product.id === item.productId && product.price !== null,
        )
      )
        continue;
      if (
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99 ||
        !Array.isArray(item.addons)
      )
        continue;
      if (result.some((row) => row.productId === item.productId)) continue;
      const selected = [
        ...new Set<AddonId>(
          item.addons.filter((id: unknown): id is AddonId =>
            addons.some((addon) => addon.id === id),
          ),
        ),
      ];
      result.push({
        key: item.productId,
        productId: item.productId,
        addons: selected,
        quantity: item.quantity,
      });
    }
    return result;
  } catch {
    return [];
  }
}
export default function App() {
  const [items, setItems] = useState<BagItem[]>(loadBag);
  const [product, setProduct] = useState<Product | null>(null);
  const [initialTab, setInitialTab] = useState(0);
  const [generalInquiry, setGeneralInquiry] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<Reservation | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* The reservation remains usable with storage disabled. */
    }
  }, [items]);
  const add = (selected: Product) => {
    if (selected.price === null) {
      setProduct(null);
      setGeneralInquiry(false);
      setQuoteOpen(true);
      return;
    }
    setItems((previous) =>
      previous.some((item) => item.productId === selected.id)
        ? previous.map((item) =>
            item.productId === selected.id
              ? { ...item, quantity: Math.min(99, item.quantity + 1) }
              : item,
          )
        : [
            ...previous,
            {
              key: selected.id,
              productId: selected.id,
              addons: [],
              quantity: 1,
            },
          ],
    );
    setConfirmation(null);
    setProduct(null);
    setBagOpen(true);
    setAnnouncement(`${selected.name} added to your reservation.`);
  };
  const toggleAddon = (key: string, addon: AddonId) =>
    setItems((previous) =>
      previous.map((item) =>
        item.key === key
          ? {
              ...item,
              addons: item.addons.includes(addon)
                ? item.addons.filter((id) => id !== addon)
                : [...item.addons, addon],
            }
          : item,
      ),
    );
  const select = (selected: Product, tab = 0) => {
    setInitialTab(tab);
    setProduct(selected);
  };
  const quote = () => {
    setProduct(null);
    setGeneralInquiry(false);
    setQuoteOpen(true);
  };
  const inquiry = () => {
    setGeneralInquiry(true);
    setQuoteOpen(true);
  };
  return (
    <>
      <a className="skip-link" href="#collection">
        Skip to collection
      </a>
      <Header
        count={items.reduce((sum, item) => sum + item.quantity, 0)}
        onBag={() => setBagOpen(true)}
        onInquiry={inquiry}
      />
      <main>
        <ScrollShowcase />
        <WaterQuality />
        <Spaces />
        <Collection onSelect={select} onReserve={add} onQuote={quote} />
        <Impact />
        <OwnershipAndBcp />
        <Heritage />
        <FaqSection />
        <section className="closing section-shell" id="concierge">
          <p className="eyebrow">09 / AQUAM UAE CONCIERGE</p>
          <h2>Specify your water source.</h2>
          <p>
            Share your daily demand, placement and power supply.
            <br />
            We’ll help define the system.
          </p>
          <ConciergeLinks onInquiry={inquiry} />
          <button className="button button-outline" onClick={inquiry}>
            Send a project inquiry
          </button>
          <p className="small-note">{CONCIERGE.locationLabel}</p>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <div className="footer-top">
          <a className="wordmark" href="#arrival">
            AQUAM<span className="country-tag technical">UAE</span>
          </a>
          <p>Engineered by AQUAM, Inc., Tokyo</p>
          <ConciergeLinks onInquiry={inquiry} />
        </div>
        <div className="footer-bottom technical">
          <span>© {new Date().getFullYear()} AQUAM UAE</span>
          <span>UNITED ARAB EMIRATES / AED</span>
          <a href="#arrival">BACK TO TOP ↑</a>
        </div>
      </footer>
      <span className="sr-only" role="status">
        {announcement}
      </span>
      {product && (
        <SpecificationModal
          key={product.id}
          product={product}
          initialTab={initialTab}
          onClose={() => setProduct(null)}
          onAdd={add}
          onQuote={quote}
        />
      )}
      {bagOpen && (
        <ReservationBag
          items={items}
          confirmation={confirmation}
          onClose={() => setBagOpen(false)}
          onQuantity={(key, quantity) =>
            setItems((previous) =>
              previous.map((item) =>
                item.key === key
                  ? { ...item, quantity: Math.max(1, Math.min(99, quantity)) }
                  : item,
              ),
            )
          }
          onRemove={(key) =>
            setItems((previous) => previous.filter((item) => item.key !== key))
          }
          onAddon={toggleAddon}
          onConfirm={setConfirmation}
          onEdit={() => setConfirmation(null)}
        />
      )}
      {quoteOpen && (
        <QuoteRequest
          general={generalInquiry}
          onClose={() => setQuoteOpen(false)}
        />
      )}
    </>
  );
}
