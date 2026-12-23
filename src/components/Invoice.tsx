import { useEffect, useRef, useState } from "react";
import {
  addons,
  depositFor,
  formatAED,
  productById,
  unitTotal,
} from "../data/products";
import type { Reservation } from "./ReservationBag";
import { submissionMessage } from "../lib/forms";
export function reservationText(reservation: Reservation) {
  const deposit = depositFor(reservation.total);
  return [
    `AQUAM UAE — PRO-FORMA INVOICE`,
    reservation.reference,
    new Date(reservation.date).toLocaleDateString("en-GB"),
    "",
    ...reservation.items.flatMap((item) => [
      `${productById(item.productId)!.name} × ${item.quantity}: ${formatAED(unitTotal(item) * item.quantity)}`,
      ...item.addons.map((id) => {
        const addon = addons.find((option) => option.id === id)!;
        return `  ${addon.name}: ${formatAED(addon.price)} per unit`;
      }),
    ]),
    "",
    `Total Order Value: ${formatAED(reservation.total)}`,
    `25% Refundable Deposit After Confirmation: ${formatAED(deposit)}`,
    `Balance Before UAE Delivery: ${formatAED(reservation.total - deposit)}`,
    "",
    `Name: ${reservation.client.name}`,
    `Email: ${reservation.client.email}`,
    `UAE Phone: ${reservation.client.mobile}`,
    `Emirate: ${reservation.client.emirate}`,
    `Delivery Notes: ${reservation.client.notes || "None"}`,
    "",
    "Approximate lead time: 3 months, subject to order confirmation.",
    submissionMessage(reservation.status),
    "No payment collected. Availability, specification, taxes, delivery and deposit terms require concierge confirmation.",
  ].join("\n");
}
export function Invoice({
  reservation,
  onEdit,
}: {
  reservation: Reservation;
  onEdit: () => void;
}) {
  const [copyStatus, setCopyStatus] = useState(""),
    [showText, setShowText] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const deposit = depositFor(reservation.total);
  useEffect(() => {
    headingRef.current?.closest("dialog")?.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reservationText(reservation));
      setCopyStatus("Summary copied.");
    } catch {
      setShowText(true);
      setCopyStatus("Select and copy the summary below.");
    }
  };
  return (
    <div className="reservation-confirmation">
      <div className="confirmation-check" aria-hidden="true">
        ✓
      </div>
      <p className="eyebrow">AQUAM UAE / PRO-FORMA INVOICE</p>
      <h2 id="bag-title" tabIndex={-1} ref={headingRef}>
        Your pro-forma
        <br />
        invoice is ready.
      </h2>
      <p>
        Prepared for {reservation.client.name}. The concierge confirms
        specification, payment and delivery.
      </p>
      <p className="submission-status" role="status">
        {submissionMessage(reservation.status)}
      </p>
      <div className="confirmation-reference">
        <span className="technical">YOUR REFERENCE</span>
        <strong className="technical">{reservation.reference}</strong>
      </div>
      <div className="confirmation-items">
        {reservation.items.map((item) => (
          <div key={item.key}>
            <div>
              <strong>
                {productById(item.productId)!.name}{" "}
                <span className="technical">× {item.quantity}</span>
              </strong>
              {item.addons.map((id) => (
                <small key={id}>
                  {addons.find((addon) => addon.id === id)!.name} ·{" "}
                  {formatAED(addons.find((addon) => addon.id === id)!.price)}
                  /unit
                </small>
              ))}
            </div>
            <strong className="technical">
              {formatAED(unitTotal(item) * item.quantity)}
            </strong>
          </div>
        ))}
      </div>
      <div className="bag-totals">
        <div>
          <span>Total Order Value</span>
          <strong className="technical">{formatAED(reservation.total)}</strong>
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
            {formatAED(reservation.total - deposit)}
          </strong>
        </div>
      </div>
      <dl className="confirmation-client">
        <div>
          <dt>Prepared for</dt>
          <dd>{reservation.client.name}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{reservation.client.email}</dd>
        </div>
        <div>
          <dt>UAE Phone / WhatsApp</dt>
          <dd>{reservation.client.mobile}</dd>
        </div>
        <div>
          <dt>Emirate</dt>
          <dd>{reservation.client.emirate}</dd>
        </div>
        {reservation.client.notes && (
          <div>
            <dt>Delivery Notes</dt>
            <dd>{reservation.client.notes}</dd>
          </div>
        )}
      </dl>
      <p className="small-note">
        Approximately 3 months, engineered by AQUAM, Inc., Tokyo. No payment has
        been collected. This is not a confirmed order or tax invoice.
        Availability, final specification and payment are confirmed with your
        concierge.
      </p>
      <div className="confirmation-actions no-print">
        <button className="button button-dark" onClick={copy}>
          Copy summary
        </button>
        <button
          className="button button-outline"
          onClick={() => window.print()}
        >
          Print / Save PDF
        </button>
        <button
          className="text-link"
          disabled={reservation.status === "sending"}
          onClick={onEdit}
        >
          Edit reservation
        </button>
        <p className="small-note" role="status">
          {copyStatus}
        </p>
        {showText && (
          <textarea
            className="copy-fallback"
            aria-label="Copyable reservation summary"
            readOnly
            value={reservationText(reservation)}
            onFocus={(event) => event.currentTarget.select()}
            rows={8}
          />
        )}
      </div>
    </div>
  );
}
