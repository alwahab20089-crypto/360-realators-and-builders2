# Premium Real Estate Landing Page

A luxury real-estate landing page built with React 19, Vite 7, Tailwind CSS 4 and Framer Motion.
Includes property showcase with detail modal, shortlist drawer, booking modal, pricing/plans, testimonials, FAQ and lead forms.

## Quick start
```bash
npm install
npm run dev        # local dev server
npm run build      # outputs a single self-contained dist/index.html
```

## Make it yours (5 minutes)
1. **Brand, phone, email, address, registration line:** edit `src/config/site.ts`.
2. **Page title and meta tags:** edit `index.html`.
3. **Colors:** the palette is defined in `src/index.css` and used across components.
4. **Properties, testimonials, FAQ, pricing plans:** edit `src/data/properties.ts`.
5. **Images:** replace the files in `public/images/` (keep the same names, or update the paths in the data file).
6. **Brochure button:** put a PDF in `public/` and set `brochureUrl` in `src/config/site.ts` (the button is hidden while empty).

## Receiving leads (forms)
All three forms (booking modal, VIP request, newsletter) go through `src/utils/submitLead.ts`.

- **Formspree / Getform / any JSON endpoint:** copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT`.
- **WhatsApp fallback:** set `VITE_WHATSAPP` (digits with country code). The lead opens pre-filled in WhatsApp.
- **Neither set:** demo mode. The form shows success but nothing is sent.

## Deploy
- **Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- Set `VITE_FORM_ENDPOINT` in the host's environment variables.
- Because the build is a single file, you can also upload `dist/index.html` to any static host.

## Placeholder content: replace before going live
All names, testimonials, ratings, prices, yields, registration numbers (RERA IDs) and the "4.96 verified buyer score" are **fictional demo content**. Replace them with real, verifiable information. Publishing invented testimonials or credentials for a real business can be misleading and may be unlawful in your jurisdiction.

## Images and licensing
The images in `public/images/` are demo visuals. Before selling or deploying commercially, confirm you hold the rights to use them or swap them for your own or licensed photos (Unsplash, Pexels and similar sites have their own license terms).

## Fonts and libraries
Fonts load from Google Fonts (Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono, all open licenses). Icons: lucide-react. Animation: framer-motion.

## Australian version notes
- Content is localised for Australia (AUD, m², auction / private treaty, weekly rent, state licence line). All names, listings, stats and testimonials are **sample content**.
- Before sending to a real agency, swap in their branding (`src/config/site.ts`) and real listings.
- Australian rules to keep in mind: do not publish invented testimonials, results or prices (Australian Consumer Law, misleading conduct); real estate advertising, agent licences and underquoting rules are set by each state; cold commercial emails must follow the Spam Act 2003 (identify yourself and include an unsubscribe option). This is not legal advice.
