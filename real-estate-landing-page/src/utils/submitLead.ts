import { SITE } from '../config/site';

export type LeadSource = 'booking' | 'vip-request' | 'newsletter';

/**
 * Sends a lead to your form endpoint (Formspree etc.).
 * Falls back to WhatsApp if configured, otherwise runs in demo mode.
 * Resolves true on success.
 */
export async function submitLead(
  source: LeadSource,
  fields: Record<string, string>,
): Promise<boolean> {
  const payload = { source, site: SITE.name, ...fields };

  if (SITE.formEndpoint) {
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  if (SITE.whatsappNumber) {
    const text = Object.entries(payload)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    window.open(
      `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener',
    );
    return true;
  }

  // Demo mode: no endpoint configured yet.
  console.info('[demo] Lead not sent — set VITE_FORM_ENDPOINT. Payload:', payload);
  return true;
}
