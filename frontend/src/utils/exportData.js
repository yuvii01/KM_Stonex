import { COMPANY_INFO } from './constants';

// Exact conversion factor: 1 sq.m = 10.7639 sq.ft
export const SQM_TO_SQFT = 10.7639;

// Standard granite density ~2,700 kg/m³ (typical range 2.65–2.75 g/cm³)
export const GRANITE_DENSITY_KG_M3 = 2700;

export const THICKNESS_OPTIONS = [
  { value: '2', label: '2 cm (20 mm)', mm: 20, kgPerSqm: 54, kgPerSqft: 5.02 },
  { value: '3', label: '3 cm (30 mm)', mm: 30, kgPerSqm: 81, kgPerSqft: 7.52 }
];

export const EXPORT_FINISHES = [
  'Polished',
  'Honed',
  'Leather',
  'Flamed',
  'Lapotra',
  'Bush Hammered',
  'Antique',
  'Sandblasted'
];

export const PACKING_OPTIONS = [
  'ISPM-15 Fumigated Wooden Bundles',
  'ISPM-15 Fumigated Wooden A-Frames',
  'ISPM-15 Fumigated Wooden Crates (Tiles / Cut-to-Size)'
];

export const INCOTERM_OPTIONS = [
  'FOB Mundra',
  'CFR Destination Port',
  'CIF Destination Port',
  'EXW Kishangarh'
];

export const EXPORT_METADATA = {
  companyName: COMPANY_INFO.name || 'KM Stonex',
  factoryAddress: COMPANY_INFO.address || 'Makrana Rd, Kali Dungri, Kishangarh, Rajasthan 305801, India',
  email: COMPANY_INFO.email || 'sales@stoneoindia.com',
  phone: COMPANY_INFO.phone || '9602386590',
  established: COMPANY_INFO.established || '1997',
  portOfLoading: 'Mundra Port, Gujarat, India (Primary)',
  hsCodeSlabs: '6802.93',
  hsCodeSawn: '6802.23',
  hsCodeBlocks: '2516.11',
  defaultLeadTime: '15–25 Days (after deposit / LC)',
  defaultMoq: '1 × 20 ft Container (mix of 2–3 colors allowed)',
  defaultPacking: 'ISPM-15 Fumigated Wooden Bundles / A-Frames',
  defaultPaymentTerms: '30% T/T Advance + 70% against B/L copy, or Irrevocable LC at Sight',
  defaultMaxStoneMt: 24, // Conservative net stone limit leaving ~1.5–2 MT for wood packing
  defaultPackingWeightMt: 1.6,
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3567.89!2d74.8555761!3d26.6517835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396bf3273cae0989%3A0x40c392f780846f8c!2sStoneo%20India!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin',
  mapsUrl: 'https://maps.app.goo.gl/FUWE4KhZWtqct6VF7'
};

/**
 * Pure calculation helper for a single granite slab line item.
 * Slab dimensions in cm (lengthCm x heightCm).
 */
export function calculateExportLine({
  lengthCm = 300,
  heightCm = 160,
  thicknessCm = '2',
  slabCount = 80,
  priceUsdSqm = ''
}) {
  const safeL = Math.max(0, Number(lengthCm) || 0);
  const safeH = Math.max(0, Number(heightCm) || 0);
  const safeCount = Math.max(0, Math.floor(Number(slabCount) || 0));
  const thicknessObj = THICKNESS_OPTIONS.find((t) => t.value === String(thicknessCm)) || THICKNESS_OPTIONS[0];

  const areaPerSlabSqm = (safeL * safeH) / 10000;
  const totalSqm = areaPerSlabSqm * safeCount;
  const totalSqft = totalSqm * SQM_TO_SQFT;
  const weightKg = totalSqm * thicknessObj.kgPerSqm;
  const weightMt = weightKg / 1000;

  const numericPriceSqm = priceUsdSqm !== '' && !isNaN(Number(priceUsdSqm)) && Number(priceUsdSqm) >= 0
    ? Number(priceUsdSqm)
    : null;
  const priceUsdSqft = numericPriceSqm !== null ? numericPriceSqm / SQM_TO_SQFT : null;
  const lineTotalUsd = numericPriceSqm !== null ? totalSqm * numericPriceSqm : null;

  return {
    areaPerSlabSqm,
    totalSqm,
    totalSqft,
    weightKg,
    weightMt,
    kgPerSqm: thicknessObj.kgPerSqm,
    priceUsdSqm: numericPriceSqm,
    priceUsdSqft,
    lineTotalUsd
  };
}

/**
 * Curated export granite catalog using ONLY verified local images in
 * frontend/public/granite_images/ (no external hotlinks, no fabricated prices).
 */
export const EXPORT_GRANITE_CATALOG = [
  { name: 'Absolute Black Granite', color: 'Black', image: '/granite_images/Absolute Black Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 180 cm', videoUrl: '' },
  { name: 'Black Galaxy Granite', color: 'Black', image: '/granite_images/Black Galaxy Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 180 cm', videoUrl: '' },
  { name: 'Black Forest Granite', color: 'Black', image: '/granite_images/Black Forest Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Black Pearl Granite', color: 'Black', image: '/granite_images/Black Pearl Granite.jpg', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 180 cm', videoUrl: '' },
  { name: 'Alaska White Granite', color: 'White', image: '/granite_images/Alaska White Granite.webp', origin: 'North India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 165 cm', videoUrl: '' },
  { name: 'Colonial White Granite', color: 'White', image: '/granite_images/Colonial White Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Kashmir White Granite', color: 'White', image: '/granite_images/Kashmir White Granite.jpg', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'River White Granite', color: 'White', image: '/granite_images/River White Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Moon White Granite', color: 'White', image: '/granite_images/Moon White Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Viscon White Granite', color: 'White', image: '/granite_images/Viscon White Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 180 cm', videoUrl: '' },
  { name: 'P White Granite (Lunar Pearl)', color: 'White', image: '/granite_images/P White Granite (Lunar Pearl).webp', origin: 'North India (Rajasthan)', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '290 × 160 cm', videoUrl: '' },
  { name: 'Thunder White Granite', color: 'White', image: '/granite_images/Thunder White Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Imperial White Granite', color: 'White', image: '/granite_images/Imperial White Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Tan Brown Granite', color: 'Brown', image: '/granite_images/Tan Brown Granite.jpg', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 180 cm', videoUrl: '' },
  { name: 'Coffee Brown Granite', color: 'Brown', image: '/granite_images/Coffee Brown Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Desert Brown Granite', color: 'Brown', image: '/granite_images/Desert Brown Granite.webp', origin: 'North India (Rajasthan)', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '290 × 160 cm', videoUrl: '' },
  { name: 'Alaska Gold Granite', color: 'Gold', image: '/granite_images/Alaska Gold Granite.webp', origin: 'North India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 165 cm', videoUrl: '' },
  { name: 'Colonial Gold Granite', color: 'Gold', image: '/granite_images/Colonial Gold Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Imperial Gold Granite', color: 'Gold', image: '/granite_images/Imperial Gold Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Madura Gold Granite', color: 'Gold', image: '/granite_images/Madura Gold Granite.jpg', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Titanium Gold Granite', color: 'Gold', image: '/granite_images/Titanium Gold Granite.webp', origin: 'South India', defaultFinish: 'Leather', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Magma Gold Granite', color: 'Gold', image: '/granite_images/Magma Gold Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Ivory Fantasy Granite', color: 'Cream', image: '/granite_images/Ivory Fantasy Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Blue Dunes Granite', color: 'Blue', image: '/granite_images/Blue Dunes Granite.jpg', origin: 'North India (Rajasthan)', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '295 × 170 cm', videoUrl: '' },
  { name: 'Vizag Blue Granite', color: 'Blue', image: '/granite_images/Vizag Blue Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Hassan Green Granite', color: 'Green', image: '/granite_images/Hassan Green Granite.jpg', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Kuppam Green Granite', color: 'Green', image: '/granite_images/Kuppam Green Granite.webp', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Jhansi Red Granite', color: 'Red', image: '/granite_images/Jhansi Red Granite.webp', origin: 'North India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '290 × 165 cm', videoUrl: '' },
  { name: 'Lakha Red Granite', color: 'Red', image: '/granite_images/Lakha Red Granite.webp', origin: 'North India (Rajasthan)', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '290 × 165 cm', videoUrl: '' },
  { name: 'New Imperial Red Granite', color: 'Red', image: '/granite_images/New Imperial Red Granite.webp', origin: 'North India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '290 × 165 cm', videoUrl: '' },
  { name: 'Ruby Red Granite', color: 'Red', image: '/granite_images/Ruby Red Granite.jpg', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Rosy Pink Granite', color: 'Pink', image: '/granite_images/Rosy Pink Granite.webp', origin: 'North India (Rajasthan)', defaultFinish: 'Flamed', hsCode: '6802.93', slabSize: '290 × 160 cm', videoUrl: '' },
  { name: 'Chima Pink Granite', color: 'Pink', image: '/granite_images/Chima Pink Granite.webp', origin: 'North India (Rajasthan)', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '290 × 160 cm', videoUrl: '' },
  { name: 'Sadarali Granite', color: 'Grey', image: '/granite_images/Sadarali Granite.webp', origin: 'South India', defaultFinish: 'Flamed', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' },
  { name: 'Narlai Grey Granite', color: 'Grey', image: '/granite_images/Narlai Grey Granite.webp', origin: 'North India (Rajasthan)', defaultFinish: 'Flamed', hsCode: '6802.93', slabSize: '290 × 160 cm', videoUrl: '' },
  { name: 'Paradiso Granite', color: 'Multicolor', image: '/granite_images/Paradiso Granite.jpg', origin: 'South India', defaultFinish: 'Polished', hsCode: '6802.93', slabSize: '300 × 175 cm', videoUrl: '' }
];

export function formatVideoEmbedUrl(url) {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Direct MP4 / WebM / MOV video file
  if (/\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: 'video', src: trimmed };
  }
  // YouTube watch / short / share URL
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (ytMatch) {
    return { type: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0` };
  }
  // Vimeo URL
  const vimeoMatch = trimmed.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
  }
  return { type: 'link', src: trimmed };
}
