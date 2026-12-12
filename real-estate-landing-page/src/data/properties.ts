import { SITE } from '../config/site';
export type PropertyCategory =
  | 'All'
  | 'Houses'
  | 'Apartments'
  | 'Townhouses'
  | 'Commercial';

export type AvailabilityStatus = 'For Sale' | 'Auction' | 'Under Offer';

export interface Property {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<PropertyCategory, 'All'>;
  location: string;
  corridor: string;
  price: number;
  priceLabel: string;
  sqft: number;
  beds: number;
  baths: number;
  parking: number;
  possession: string;
  status: AvailabilityStatus;
  projectedYield: string;
  appreciation5Yr: string;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  floorPlanSpecs: {
    wing: string;
    dimensions: string;
    orientation: string;
    ceilingHeight: string;
  };
  reraId: string;
}

export const PROPERTIES: Property[] = [
  {
    id: 'the-bluff-residence', code: 'HLP-1001', title: 'The Bluff Residence', subtitle: 'Harbour-view family home with pool and studio', category: 'Houses',
    location: 'Mosman, NSW', corridor: 'Lower North Shore', price: 4250000, priceLabel: '$4,250,000',
    sqft: 612, beds: 5, baths: 4, parking: 2, possession: 'Auction Sat 14 Feb', status: 'Auction',
    projectedYield: 'Est. rent $2,900 / wk', appreciation5Yr: 'Suburb report on request',
    image: './images/hero-villa.jpg', gallery: ['./images/hero-villa.jpg', './images/architectural-interior.jpg'],
    description: 'A light-filled five-bedroom home on a north-facing block, with a heated pool, a self-contained studio and sweeping harbour glimpses from the upper level. Walk to the village, ferry and top schools.',
    highlights: [
      'Heated pool and covered alfresco with outdoor kitchen',
      'Self-contained studio, ideal for guests or work from home',
      'Ducted air conditioning, solar and a 10 kW battery',
      'Walk to Mosman Bay ferry and village cafes',
    ],
    floorPlanSpecs: { wing: 'Two storeys plus studio', dimensions: '612 m² block', orientation: 'North-facing rear', ceilingHeight: '2.7 m ceilings' },
    reraId: 'Sample listing HLP-1001',
  },
  {
    id: 'sky-residence-31', code: 'HLP-1002', title: 'Sky Residence 31', subtitle: 'Top-floor apartment with city and water views', category: 'Apartments',
    location: 'Sydney, NSW', corridor: 'CBD & Waterfront', price: 2890000, priceLabel: '$2,890,000',
    sqft: 238, beds: 3, baths: 3, parking: 2, possession: 'Offers over $2.8M', status: 'For Sale',
    projectedYield: 'Est. rent $2,100 / wk', appreciation5Yr: 'Suburb report on request',
    image: './images/property-penthouse.jpg', gallery: ['./images/property-penthouse.jpg', './images/architectural-interior.jpg'],
    description: 'Full-width living with floor-to-ceiling glass, a wraparound terrace and two secure parking spaces. Building amenities include a pool, gym and concierge.',
    highlights: [
      'Wraparound terrace with water views',
      'Stone kitchen with Miele appliances',
      'Two basement parking spaces and storage cage',
      'Building pool, gym and 24-hour concierge',
    ],
    floorPlanSpecs: { wing: 'Single level, top floor', dimensions: '238 m² internal + terrace', orientation: 'North-east', ceilingHeight: '2.9 m ceilings' },
    reraId: 'Sample listing HLP-1002',
  },
  {
    id: 'hillcrest-house', code: 'HLP-1003', title: 'Hillcrest House', subtitle: 'Federation home with a modern rear extension', category: 'Houses',
    location: 'Hawthorn, VIC', corridor: 'Inner East', price: 3350000, priceLabel: '$3,350,000',
    sqft: 704, beds: 4, baths: 3, parking: 2, possession: 'Auction Sat 21 Feb', status: 'Auction',
    projectedYield: 'Est. rent $2,300 / wk', appreciation5Yr: 'Suburb report on request',
    image: './images/property-estate.jpg', gallery: ['./images/property-estate.jpg', './images/architectural-interior.jpg'],
    description: 'A restored period facade opens to an open-plan extension and a north-facing garden. Moments from Glenferrie Road, trams and the train line.',
    highlights: [
      'Restored original features with a contemporary extension',
      'North-facing garden with a heated lap pool',
      'Study nook and a separate rumpus room',
      'Short walk to Glenferrie station and trams',
    ],
    floorPlanSpecs: { wing: 'Two storeys', dimensions: '704 m² block', orientation: 'North-facing garden', ceilingHeight: '3.2 m front rooms' },
    reraId: 'Sample listing HLP-1003',
  },
  {
    id: 'terrace-collection', code: 'HLP-1004', title: 'The Terrace Collection', subtitle: 'Architect-designed townhouses with rooftop decks', category: 'Townhouses',
    location: 'Fitzroy, VIC', corridor: 'Inner North', price: 1480000, priceLabel: '$1,480,000',
    sqft: 186, beds: 3, baths: 3, parking: 2, possession: 'Offers over $1.45M', status: 'For Sale',
    projectedYield: 'Est. rent $1,250 / wk', appreciation5Yr: 'Suburb report on request',
    image: './images/property-townhouse.jpg', gallery: ['./images/property-townhouse.jpg', './images/architectural-interior.jpg'],
    description: 'Three levels of timber-lined living with a private rooftop deck, a courtyard and secure garaging, set on a quiet leafy street near Brunswick Street.',
    highlights: [
      'Private rooftop deck with city skyline views',
      'Double garage with EV charging point',
      'Timber louvres and a courtyard garden',
      'Near cafes, parks and trams',
    ],
    floorPlanSpecs: { wing: 'Three levels', dimensions: '186 m² total', orientation: 'East-west', ceilingHeight: '2.7 m ceilings' },
    reraId: 'Sample listing HLP-1004',
  },
  {
    id: 'riverbend-retreat', code: 'HLP-1005', title: 'Riverbend Retreat', subtitle: 'Riverfront house with private jetty', category: 'Houses',
    location: 'Hamilton, QLD', corridor: 'Brisbane Riverside', price: 2350000, priceLabel: '$2,350,000',
    sqft: 810, beds: 4, baths: 3, parking: 3, possession: 'Under offer', status: 'Under Offer',
    projectedYield: 'Est. rent $1,900 / wk', appreciation5Yr: 'Suburb report on request',
    image: './images/property-lakehouse.jpg', gallery: ['./images/property-lakehouse.jpg', './images/architectural-interior.jpg'],
    description: 'Glass-fronted living flows to a covered deck and lawn that run to the river. A private jetty and wide frontage make this a rare Brisbane waterfront.',
    highlights: [
      'Private jetty and river frontage',
      'Covered deck with outdoor kitchen',
      'Triple garage with workshop space',
      'Short drive to the CBD and airport',
    ],
    floorPlanSpecs: { wing: 'Single level plus loft', dimensions: '810 m² block', orientation: 'East to the river', ceilingHeight: '2.8 m ceilings' },
    reraId: 'Sample listing HLP-1005',
  },
  {
    id: 'gateway-suites', code: 'HLP-1006', title: 'Gateway Suites', subtitle: 'Commercial suites near Parramatta station', category: 'Commercial',
    location: 'Parramatta, NSW', corridor: 'Western Sydney CBD', price: 1920000, priceLabel: '$1,920,000',
    sqft: 390, beds: 0, baths: 4, parking: 8, possession: 'Expressions of interest', status: 'For Sale',
    projectedYield: 'Est. rent $2,800 / wk', appreciation5Yr: 'Suburb report on request',
    image: './images/property-commercial.jpg', gallery: ['./images/property-commercial.jpg', './images/architectural-interior.jpg'],
    description: 'Flexible, column-free floor plate that can be split into two suites, close to the station, light rail and the city centre.',
    highlights: [
      'Divisible into two separately metered suites',
      'Eight on-site car spaces',
      'Close to Parramatta station and light rail',
      'Currently tenanted: lease details on request',
    ],
    floorPlanSpecs: { wing: 'Single floor, divisible', dimensions: '390 m² net lettable', orientation: 'North-east', ceilingHeight: '3.0 m ceilings' },
    reraId: 'Sample listing HLP-1006',
  },
];

export interface Testimonial {
  id: string; name: string; role: string; propertyBought: string; purchaseMeta: string; quote: string; metricBadge: string;
}
// SAMPLE testimonials: replace with genuine, consented client reviews before going live.
export const TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: 'Sample Client A', role: 'Seller, Mosman', propertyBought: 'The Bluff Residence', purchaseMeta: 'Sample testimonial · Auction',
    quote: `The ${SITE.name} team gave us a realistic price range, ran a clear campaign and kept us informed after every open home.`, metricBadge: 'Sold at auction' },
  { id: 't2', name: 'Sample Client B', role: 'Buyer, Sydney', propertyBought: 'Sky Residence 31', purchaseMeta: 'Sample testimonial · Private treaty',
    quote: 'They found the apartment before it hit the portals, and explained every step to settlement in plain English.', metricBadge: 'Off-market find' },
  { id: 't3', name: 'Sample Client C', role: 'Investor, Parramatta', propertyBought: 'Gateway Suites', purchaseMeta: 'Sample testimonial · Investment purchase',
    quote: `We bought two investments through ${SITE.name} and they now manage both. Rent reviews and maintenance are handled without fuss.`, metricBadge: 'Managed portfolio' },
  { id: 't4', name: 'Sample Client D', role: 'First-time seller, Fitzroy', propertyBought: 'The Terrace Collection', purchaseMeta: 'Sample testimonial · Private treaty',
    quote: `Styling, photography and the open-home schedule were organised for us through the ${SITE.atelierName}. We had multiple offers in the first fortnight.`, metricBadge: 'Multiple offers' },
];

export interface AcquisitionPlan {
  id: string; audience: 'homebuyer' | 'investor'; name: string; tagline: string; highlight?: string;
  paymentStructure: string; commission: string; idealFor: string; features: string[]; ctaLabel: string; popular?: boolean;
}
export const ACQUISITION_PLANS: AcquisitionPlan[] = [
  { id: 'private-treaty', audience: 'homebuyer', name: 'Private Treaty Sale', tagline: 'Set a price and negotiate with buyers directly',
    paymentStructure: 'Marketing budget agreed upfront', commission: 'Fee quoted in writing before you sign', idealFor: 'Sellers who want flexibility on price and timing',
    features: ['Free written appraisal and suburb comparison', 'Professional photography, floor plan and listing copy', 'Listing on the major property portals', 'Scheduled open homes and private inspections', 'Offers presented to you promptly with clear advice'], ctaLabel: 'Request a Free Appraisal' },
  { id: 'auction-campaign', audience: 'homebuyer', name: 'Auction Campaign', tagline: 'Create competition with a fixed sale date',
    highlight: 'Most popular for in-demand suburbs', paymentStructure: 'Marketing budget agreed upfront', commission: 'Fee quoted in writing before you sign', idealFor: 'Homes with strong buyer demand and clear comparables',
    features: ['Pre-auction price guidance and reserve strategy', 'Four-week campaign with video and signage', 'Registered bidder management on the day', 'Experienced auctioneer and bidding strategy', 'Post-auction negotiation if the home passes in'], ctaLabel: 'Plan My Auction', popular: true },
  { id: 'off-market', audience: 'homebuyer', name: 'Off-Market Sale', tagline: 'A quiet, discreet sale to our buyer network',
    paymentStructure: 'Agreed in your agency agreement', commission: 'Fee quoted in writing before you sign', idealFor: 'Sellers who value privacy or a fast result',
    features: ['Introductions to qualified buyers on our database', 'No public listing or signboard', 'Private inspections by appointment', 'Option to move to a public campaign later'], ctaLabel: 'Ask About Off-Market' },
  { id: 'buyer-search', audience: 'investor', name: 'Buyer Search & Alerts', tagline: 'Hear about the right property early',
    paymentStructure: 'Free to join our buyer list', commission: 'No fee to register', idealFor: 'Buyers who want early access and local advice',
    features: ['Saved search alerts by suburb and budget', 'Early notice of upcoming listings', 'Suburb and price guidance', 'Support through auction bidding and offers'], ctaLabel: 'Join the Buyer List' },
  { id: 'rental-management', audience: 'investor', name: 'Rental Management', tagline: 'Let us run your investment property',
    highlight: 'Includes routine inspections', paymentStructure: 'Management fee quoted upfront', commission: 'Fees listed in your management agreement', idealFor: 'Investors who want less admin',
    features: ['Rental appraisal and tenant selection', 'Rent collection and monthly statements', 'Routine inspections and maintenance coordination', 'Compliance with state tenancy rules', 'Online owner portal'], ctaLabel: 'Get a Rental Appraisal', popular: true },
  { id: 'portfolio-review', audience: 'investor', name: 'Portfolio Review', tagline: 'Check how your property is performing',
    paymentStructure: 'Complimentary first review', commission: 'No obligation', idealFor: 'Owners deciding whether to hold, sell or buy more',
    features: ['Current market value and rent estimate', 'Comparison with recent local sales', 'Options to hold, renovate or sell', 'Referral to a broker or accountant if needed'], ctaLabel: 'Book a Review' },
];

export interface FAQItem { question: string; answer: string; category: string; }
export const FAQ_ITEMS: FAQItem[] = [
  { category: 'Selling', question: 'What does it cost to sell with us?',
    answer: 'Our commission and marketing costs are agreed in writing in your agency agreement before the campaign starts. Fees vary with the property and campaign, so we quote after a free appraisal.' },
  { category: 'Selling', question: 'Should I sell by auction or private treaty?',
    answer: 'It depends on your suburb, property type and buyer demand. We compare recent local results and recommend a method, and you decide.' },
  { category: 'Buying', question: 'What happens after I make an offer or win at auction?',
    answer: 'You sign the contract of sale and pay a deposit, usually through your conveyancer or solicitor. Cooling-off rules differ by state and do not apply to auction purchases, so get legal advice before you bid.' },
  { category: 'Buying', question: 'Can overseas buyers purchase property?',
    answer: 'Foreign buyers generally need approval from the Foreign Investment Review Board (FIRB) and may pay extra state duties. Speak to a solicitor or conveyancer before making an offer.' },
  { category: 'Finance', question: 'Can you help with finance?',
    answer: 'We are not mortgage brokers, but we can refer you to an independent broker. The repayment estimator on each listing is a guide only.' },
  { category: 'Appraisals', question: 'How do I get a free appraisal?',
    answer: `Book online or call ${SITE.phoneDisplay}. One of our agents will inspect your property, review recent local sales and send you a written appraisal.` },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(amount);
}
