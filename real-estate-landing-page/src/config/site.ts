/**
 * SITE CONFIG: edit this file to rebrand the site for each agency.
 * Colours live in src/index.css, listings/FAQ/services in src/data/properties.ts
 */
export const SITE = {
  name: 'Harbourline Property',
  legalName: 'Harbourline Property Pty Ltd',
  advisorBrand: 'Harbourline',
  atelierName: 'Presentation Studio',
  logo: { main: 'H', word: 'Harbourline', sub: 'Property' },

  // SAMPLE details: replace with the agency's real ones
  phoneDisplay: '(02) 5550 0123',
  phoneHref: 'tel:+61255500123',
  email: 'hello@harbourline.example',
  address: 'Level 2, 45 Sample Street, Sydney NSW 2000',
  hours: 'Mon–Fri 9:00 AM – 5:30 PM · Sat 9:00 AM – 4:00 PM AEST',

  // Licence line in the footer (set to '' to hide). Use the agency's real state licence number.
  registration: 'Licensed Real Estate Agency · NSW Licence No. 0000000 (sample)',

  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '',
  // Digits only, with country code, e.g. 61412345678
  whatsappNumber: (import.meta.env.VITE_WHATSAPP as string | undefined) ?? '',
  brochureUrl: '',
};
