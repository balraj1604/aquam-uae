// Set these Vite environment values at build time, or edit this object here.
// No unverified number or email is published. Without either, CTAs open the inquiry form.
const whatsappNumber =
  (import.meta.env.VITE_CONCIERGE_WHATSAPP as string | undefined)?.replace(
    /\D/g,
    "",
  ) || null;
export const CONCIERGE = {
  whatsappNumber,
  whatsappUrl: whatsappNumber ? `https://wa.me/${whatsappNumber}` : null,
  email: (import.meta.env.VITE_CONCIERGE_EMAIL as string | undefined) || null,
  locationLabel: "Dubai & Abu Dhabi Concierge",
};
