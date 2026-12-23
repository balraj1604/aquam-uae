import { useState, type FormEvent } from "react";
import { Dialog } from "./Dialog";
import {
  ClientFields,
  newReference,
  readClient,
  type ClientDetails,
} from "./ReservationBag";
import {
  submitNetlify,
  submissionMessage,
  type SubmissionStatus,
} from "../lib/forms";
export function QuoteRequest({
  onClose,
  general = false,
}: {
  onClose: () => void;
  general?: boolean;
}) {
  const [request, setRequest] = useState<{
    reference: string;
    client: ClientDetails;
    status: SubmissionStatus;
  } | null>(null);
  const product = general ? "AQUAM UAE Concierge" : "AQ-1000";
  const prepare = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget,
      client = readClient(form),
      reference = newReference();
    setRequest({ reference, client, status: "sending" });
    form.closest("dialog")?.scrollTo(0, 0);
    const status = await submitNetlify({
      "form-name": "aquam-quote",
      "bot-field": String(new FormData(form).get("bot-field") || ""),
      reference,
      product,
      ...client,
    });
    setRequest({ reference, client, status });
  };
  const download = () => {
    if (!request) return;
    const text = `AQUAM UAE — INQUIRY\n${request.reference}\n${product}\n\n${Object.entries(
      request.client,
    )
      .map(([k, v]) => `${k}: ${v}`)
      .join(
        "\n",
      )}\n\n${submissionMessage(request.status)}\nNo payment collected. Site-specific specification and price require confirmation.\n`;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `${request.reference}-brief.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <Dialog titleId="quote-title" className="quote-dialog" onClose={onClose}>
      <p className="eyebrow">{product}</p>
      <h2 id="quote-title">
        {general ? "Speak to the concierge." : "Request a site proposal."}
      </h2>
      {request ? (
        <div className="quote-ready">
          <p role="status" className="submission-status">
            {submissionMessage(request.status)}
          </p>
          <p className="technical">{request.reference}</p>
          <dl className="spec-sheet">
            <div>
              <dt>Prepared for</dt>
              <dd>{request.client.name}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{request.client.emirate}</dd>
            </div>
          </dl>
          <button className="button button-dark" onClick={download}>
            Download inquiry brief
          </button>
          <p className="small-note">
            Your request is not a confirmed order. No payment is collected.
          </p>
        </div>
      ) : (
        <form
          name="aquam-quote"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={prepare}
        >
          <input type="hidden" name="form-name" value="aquam-quote" />
          <input type="hidden" name="product" value={product} />
          <div hidden>
            <label>
              Leave empty
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <ClientFields quote />
          <p className="small-note form-privacy">
            Submit your contact details and project requirements to AQUAM UAE
            Concierge to respond to this inquiry. No payment is taken.
          </p>
          <button className="button button-dark full-width" type="submit">
            Submit inquiry
          </button>
        </form>
      )}
    </Dialog>
  );
}
