import { useState, type FormEvent } from "react";
import {
  addons,
  bagTotal,
  depositFor,
  emirates,
  formatAED,
  productById,
  unitTotal,
  type AddonId,
  type BagItem,
} from "../data/products";
import { scrollBehavior } from "../lib/media";
import { Dialog } from "./Dialog";
import { Invoice } from "./Invoice";
import { ProductVisual } from "./ProductElevation";
import { submitNetlify, type SubmissionStatus } from "../lib/forms";
export interface ClientDetails {
  name: string;
  email: string;
  mobile: string;
  emirate: string;
  notes: string;
}
export interface Reservation {
  reference: string;
  date: string;
  items: BagItem[];
  client: ClientDetails;
  total: number;
  status: SubmissionStatus;
}
export function newReference() {
  return `AQM-UAE-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
}
export function readClient(form: HTMLFormElement): ClientDetails {
  const data = new FormData(form),
    field = (name: string) => String(data.get(name) ?? "").trim();
  return {
    name: field("name"),
    email: field("email"),
    mobile: field("mobile"),
    emirate: field("emirate"),
    notes: field("notes"),
  };
}
export function ClientFields({ quote = false }: { quote?: boolean }) {
  return (
    <div className="client-fields">
      <label className="field-wide">
        Full Name <span>*</span>
        <input
          name="name"
          required
          autoComplete="name"
          maxLength={120}
          pattern={".*\\S.*"}
        />
      </label>
      <label>
        Email <span>*</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={180}
        />
      </label>
      <label>
        UAE Phone / WhatsApp <span>*</span>
        <input
          name="mobile"
          type="tel"
          required
          autoComplete="tel"
          maxLength={24}
          onInput={(event) => {
            const input = event.currentTarget,
              normalized = input.value.replace(/[\s()\-]/g, "");
            input.setCustomValidity(
              /^(?:\+971|00971|0)\d{8,9}$/.test(normalized)
                ? ""
                : "Enter a UAE number, for example +971 50 123 4567.",
            );
          }}
        />
      </label>
      <label className="field-wide">
        Emirate <span>*</span>
        <select name="emirate" required defaultValue="">
          <option value="" disabled>
            Select your emirate
          </option>
          {emirates.map((emirate) => (
            <option key={emirate}>{emirate}</option>
          ))}
        </select>
      </label>
      <label className="field-wide">
        {quote ? "Project requirements / daily water demand" : "Delivery Notes"}
        <textarea name="notes" rows={3} maxLength={1500} />
      </label>
    </div>
  );
}
export function ReservationBag({
  items,
  confirmation,
  onClose,
  onQuantity,
  onRemove,
  onAddon,
  onConfirm,
  onEdit,
}: {
  items: BagItem[];
  confirmation: Reservation | null;
  onClose: () => void;
  onQuantity: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
  onAddon: (key: string, addon: AddonId) => void;
  onConfirm: (reservation: Reservation) => void;
  onEdit: () => void;
}) {
  const [checkout, setCheckout] = useState(false);
  const total = bagTotal(items),
    deposit = depositFor(total);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!items.length) return;
    const form = event.currentTarget;
    const reservation: Reservation = {
      reference: newReference(),
      date: new Date().toISOString(),
      items: items.map((item) => ({ ...item, addons: [...item.addons] })),
      client: readClient(form),
      total,
      status: "sending",
    };
    const fields = {
      "form-name": "aquam-reservation",
      "bot-field": String(new FormData(form).get("bot-field") || ""),
      reference: reservation.reference,
      ...reservation.client,
      items: JSON.stringify(reservation.items),
      total: String(total),
    };
    onConfirm(reservation);
    const status = await submitNetlify(fields);
    onConfirm({ ...reservation, status });
  };
  return (
    <Dialog titleId="bag-title" onClose={onClose} className="bag-dialog">
      {confirmation ? (
        <Invoice reservation={confirmation} onEdit={onEdit} />
      ) : (
        <>
          <div className="bag-header">
            <p className="eyebrow">AQUAM UAE / RESERVATION</p>
            <h2 id="bag-title">
              Your reservation
              <span className="technical">
                ({items.reduce((count, item) => count + item.quantity, 0)})
              </span>
            </h2>
            <p>Review your system, options and delivery details.</p>
          </div>
          {!items.length ? (
            <div className="empty-bag">
              <span className="empty-mark" aria-hidden="true">
                A
              </span>
              <h3>Nothing reserved yet.</h3>
              <p>Choose a model to prepare a pro-forma invoice.</p>
              <button
                className="button button-dark"
                onClick={() => {
                  onClose();
                  document
                    .getElementById("collection")
                    ?.scrollIntoView({ behavior: scrollBehavior() });
                }}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <>
              <div className="bag-items">
                {items.map((item) => {
                  const product = productById(item.productId)!;
                  return (
                    <article key={item.key} className="bag-item">
                      <div className="bag-item-top">
                        <div className="bag-item-art">
                          <ProductVisual product={product} />
                        </div>
                        <div className="bag-item-content">
                          <div className="bag-item-heading">
                            <h3>{product.name}</h3>
                            <button
                              className="remove-button"
                              onClick={() => onRemove(item.key)}
                              aria-label={`Remove ${product.name}`}
                            >
                              Remove
                            </button>
                          </div>
                          <p>{product.finish}</p>
                          <span className="technical">
                            {formatAED(product.price!)}
                          </span>
                          <div className="bag-item-bottom">
                            <div className="quantity">
                              <button
                                aria-label={`Decrease ${product.name} quantity`}
                                disabled={item.quantity <= 1}
                                onClick={() =>
                                  onQuantity(item.key, item.quantity - 1)
                                }
                              >
                                −
                              </button>
                              <output
                                className="technical"
                                aria-label={`${product.name} quantity`}
                              >
                                {item.quantity}
                              </output>
                              <button
                                aria-label={`Increase ${product.name} quantity`}
                                disabled={item.quantity >= 99}
                                onClick={() =>
                                  onQuantity(item.key, item.quantity + 1)
                                }
                              >
                                +
                              </button>
                            </div>
                            <strong className="technical">
                              {formatAED(unitTotal(item) * item.quantity)}
                            </strong>
                          </div>
                        </div>
                      </div>
                      <fieldset className="bag-addons">
                        <legend>
                          Optional service <span>· per unit</span>
                        </legend>
                        {addons.map((addon) => (
                          <label key={addon.id}>
                            <input
                              type="checkbox"
                              checked={item.addons.includes(addon.id)}
                              onChange={() => onAddon(item.key, addon.id)}
                              aria-label={`${addon.name} for ${product.name}`}
                            />
                            <span>
                              {addon.name}
                              <small>{addon.detail}</small>
                            </span>
                            <span className="technical">
                              + {formatAED(addon.price)}
                            </span>
                          </label>
                        ))}
                      </fieldset>
                    </article>
                  );
                })}
              </div>
              <div className="bag-totals" aria-live="polite">
                <div>
                  <span>Total Order Value</span>
                  <strong className="technical">{formatAED(total)}</strong>
                </div>
                <div className="deposit-total">
                  <span>
                    25% Refundable Deposit<small>AFTER CONFIRMATION</small>
                  </span>
                  <strong className="technical">{formatAED(deposit)}</strong>
                </div>
                <div>
                  <span>Balance Before UAE Delivery</span>
                  <strong className="technical">
                    {formatAED(total - deposit)}
                  </strong>
                </div>
              </div>
              <p className="fulfilment-note">
                Engineered by AQUAM, Inc., Tokyo. Allow approximately 3 months,
                subject to order confirmation.
              </p>
              {!checkout ? (
                <>
                  <button
                    className="button button-dark full-width"
                    onClick={() => setCheckout(true)}
                  >
                    Continue
                  </button>
                  <p className="small-note">
                    Reservation summary only; no online payment.
                  </p>
                </>
              ) : (
                <form
                  name="aquam-reservation"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={submit}
                  className="checkout-form"
                >
                  <input
                    type="hidden"
                    name="form-name"
                    value="aquam-reservation"
                  />
                  <div hidden>
                    <label>
                      Leave empty
                      <input
                        name="bot-field"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </label>
                  </div>
                  <div className="form-heading">
                    <h3>A few details.</h3>
                    <span className="technical">* REQUIRED</span>
                  </div>
                  <ClientFields />
                  <p className="small-note form-privacy">
                    Submit your details and selected systems to AQUAM UAE
                    Concierge for order follow-up. No payment is taken.
                  </p>
                  <button
                    className="button button-dark full-width"
                    type="submit"
                  >
                    Submit reservation request
                  </button>
                </form>
              )}
            </>
          )}
        </>
      )}
    </Dialog>
  );
}
