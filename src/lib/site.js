// Site-wide contact details, edited in Sveltia CMS (/admin → Site settings).
import settings from "../data/settings.json";
import frightNight from "../data/fright-night.json";

// "519-336-0344" → "tel:+15193360344". Assumes a North American number when 10 digits.
export function telHref(phone) {
  const digits = String(phone ?? "").replace(/\D/g, "");
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

export { settings, frightNight };
