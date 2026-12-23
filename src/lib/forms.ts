export type SubmissionStatus = "sending" | "submitted" | "local";
export const submissionMessage = (status: SubmissionStatus) =>
  status === "submitted"
    ? "Submitted to AQUAM UAE Concierge"
    : status === "sending"
      ? "Submitting to AQUAM UAE Concierge…"
      : "Saved in this session only — submission unavailable. Download or copy your summary and contact the concierge.";
export async function submitNetlify(
  fields: Record<string, string>,
): Promise<SubmissionStatus> {
  const controller = new AbortController(),
    timer = window.setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(fields).toString(),
      signal: controller.signal,
    });
    const preview =
      /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname) ||
      window.location.hostname.endsWith(".github.io");
    return response.ok && (!preview || response.headers.has("x-nf-request-id"))
      ? "submitted"
      : "local";
  } catch {
    return "local";
  } finally {
    clearTimeout(timer);
  }
}
