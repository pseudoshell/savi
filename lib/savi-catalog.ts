import type { StaticImageData } from 'next/image';

export type ProductCategory = 'all' | 'cans' | 'bottles' | 'events';

export interface SaviProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  volumeLabel: string;
  packDescription: string;
  priceInr: number;
  unitNote: string;
  availability: string;
  image: string | StaticImageData;
  imageAlt: string;
  description: string;
  highlights: string[];
  idealFor: string;
  tdsRange: string;
  phLevel: string;
}

export const BRAND_IMAGES = {
  hero: '/assets/ads/heroimg.jpg?v=2',
  pureStory: '/assets/ads/puresavi.jpg',
  deccanStory: '/assets/ads/decansavi.jpg',
  processStory: '/assets/ads/processsavi.jpg',
  homeStory: '/assets/ads/homesavi.jpg',
};

export const SAVI_PRODUCTS: SaviProduct[] = [
  {
    id: 'savi-20l-can',
    name: '20L Returnable Dispenser Can',
    subtitle: 'Daily Household & Office Hydration',
    category: 'cans',
    categoryLabel: 'Dispenser Can',
    volumeLabel: '20 Litres',
    packDescription: 'Single sealed jar · Returnable polycarbonate',
    priceInr: 70,
    unitNote: 'per refill',
    availability: 'Same-day Vijayapura delivery',
    image: '/assets/ads/20ltrsavi.jpg',
    imageAlt: 'Savi 20 litre returnable dispenser can with a white dispensing tap and Savi label on a light grey studio background',
    description:
      'Sanitized through an automated 5-wash hot-rinse cycle before touch-free filling and heat-shrunk tamper sealing. Engineered for crisp daily hydration across Vijayapura homes, clinics, and offices.',
    highlights: [
      'Food-grade polycarbonate jar inspected before every refill cycle',
      'Tamper-evident cap seal with hourly batch code stamped at source',
      'Fits all standard tabletop and floor-standing water dispensers',
    ],
    idealFor: 'Families, clinics, institutes, and corporate offices',
    tdsRange: '75 – 95 mg/L',
    phLevel: '7.2 – 7.6',
  },
  {
    id: 'savi-1l-case',
    name: '1L Signature Mineral Case',
    subtitle: 'Dining Tables & Fine Hospitality',
    category: 'bottles',
    categoryLabel: 'Bottled Case',
    volumeLabel: '1 Litre × 12',
    packDescription: 'Sealed carton of 12 bottles',
    priceInr: 180,
    unitNote: '₹15 / bottle',
    availability: 'In stock · Direct plant dispatch',
    image: '/assets/ads/1ltrsavi.jpg',
    imageAlt: 'Savi 1 litre mineral water bottle with a white cap and Savi label on a light grey studio background',
    description:
      'Our flagship table bottle filled at our Solapur Road plant. Balanced with essential calcium and magnesium for a clean, soft finish across dining rooms and hospitality tables.',
    highlights: [
      'Crystal-clear virgin food-grade bottle with crisp minimalist label',
      'Ozonated and UV-treated immediately prior to automated capping',
      'Condensation-resistant finish tailored for hotels and restaurants',
    ],
    idealFor: 'Hotels, restaurants, highway travellers, and home guests',
    tdsRange: '80 – 90 mg/L',
    phLevel: '7.4',
  },
  {
    id: 'savi-500ml-case',
    name: '500ml Everyday Carry Case',
    subtitle: 'Boardrooms, Retail & Commutes',
    category: 'bottles',
    categoryLabel: 'Bottled Case',
    volumeLabel: '500 ml × 24',
    packDescription: 'Sealed carton of 24 bottles',
    priceInr: 220,
    unitNote: '₹9.2 / bottle',
    availability: 'In stock · Retail & office dispatch',
    image: '/assets/ads/500mlsavi.jpg',
    imageAlt: 'Savi 500 ml mineral water bottle with a white cap and Savi label on a light grey studio background',
    description:
      'Portion-balanced hydration designed for boardrooms, retail counters, and warm Vijayapura commutes. Lightweight, leak-proof, and bottled fresh every day.',
    highlights: [
      'Compact 500 ml volume minimizes half-finished waste at meetings',
      'Consistent 85 mg/L mineral balance verified hourly in-plant',
      'Shrink-wrapped 24-pack cartons stack cleanly in retail storage',
    ],
    idealFor: 'Retail counters, offices, travel operators, and clinics',
    tdsRange: '80 – 90 mg/L',
    phLevel: '7.4',
  },
  {
    id: 'savi-250ml-events',
    name: '250ml Event & Banquet Edition',
    subtitle: 'Weddings, Mantapas & Formal Hosting',
    category: 'events',
    categoryLabel: 'Event Supply',
    volumeLabel: '250 ml × 48',
    packDescription: 'Sealed event carton of 48 bottles',
    priceInr: 290,
    unitNote: '₹6.0 / bottle',
    availability: 'Scheduled event truck delivery',
    image: '/assets/ads/250mlsavi.jpg?v=2',
    imageAlt: 'Savi 250 ml mineral water bottle with a white cap and Savi label on a light grey studio background',
    description:
      'Crafted for Vijayapura weddings, reception halls, and formal gatherings. Our local event fleet schedules timed morning and afternoon pallet drops directly to venues.',
    highlights: [
      'Single-serve 250 ml format keeps banquet tables neat with zero waste',
      'Timed morning and afternoon drops across all Vijayapura function halls',
      'Standby reserve stock available for 500+ guest celebrations',
    ],
    idealFor: 'Weddings, kalyana mantapas, conferences, and community events',
    tdsRange: '80 – 90 mg/L',
    phLevel: '7.4',
  },
];

export const VIJAYAPURA_LOCALITIES = [
  { name: 'Chalukya Nagar & Solapur Road', window: 'Under 90 mins' },
  { name: 'BLDE Road & Ashram Road', window: 'Same-day · 2 hrs' },
  { name: 'Adarsh Nagar & Jala Nagar', window: 'Same-day · 2 hrs' },
  { name: 'Station Road & Gandhi Chowk', window: 'Same-day · 2–3 hrs' },
  { name: 'Ibrahimpur & Gol Gumbaz Area', window: 'Same-day · 3 hrs' },
  { name: 'Sindagi Road & Indi Road', window: 'Morning / Evening Slot' },
  { name: 'Afzalpur Takke & Industrial Area', window: 'Scheduled Fleet Route' },
];
