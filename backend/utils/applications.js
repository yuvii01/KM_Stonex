const CANONICAL_APPLICATIONS = [
  'Flooring',
  'Feature Walls & Bookmatch',
  'Staircases',
  'Bathrooms & Vanity',
  'Kitchens & Countertops',
  'Mandir & Luxury Interiors',
];

const APPLICATION_ALIASES = {
  Flooring: [
    'Flooring',
    'flooring',
    'Interior Flooring',
    'interior-flooring',
    'Flooring & Grand Lobbies',
    'Outdoor Flooring & Paving',
    'outdoor-flooring',
    'outdoor-flooring-paving',
    'Driveways & Pathways',
    'driveways-pathways',
    'Swimming Pool Areas',
    'swimming-pool',
    'swimming-pool-areas',
  ],
  'Feature Walls & Bookmatch': [
    'Feature Walls & Bookmatch',
    'feature-walls-bookmatch',
    'feature-walls',
    'Wall Cladding',
    'wall-cladding',
    'Feature Wall Cladding',
    'Elevation/Facade Cladding',
    'Elevation Cladding',
    'elevation-cladding',
    'elevation-facade-cladding',
    'Building Facades',
    'Back Panel',
    'back-panel',
    'Back Panel (Backlit / Feature Wall)',
  ],
  Staircases: [
    'Staircases',
    'staircases',
    'Staircase',
    'staircase',
  ],
  'Bathrooms & Vanity': [
    'Bathrooms & Vanity',
    'bathrooms-vanity',
    'Bathroom & Vanity',
    'bathroom-vanity',
    'Luxury Bathroom Vanities',
    'Wash Basin',
    'wash-basin',
    'Wash Basin & Vanity Bowl',
  ],
  'Kitchens & Countertops': [
    'Kitchens & Countertops',
    'kitchens-countertops',
    'Kitchen Countertops',
    'kitchen-countertops',
    'Kitchen Countertops & Islands',
    'Countertops',
  ],
  'Mandir & Luxury Interiors': [
    'Mandir & Luxury Interiors',
    'mandir-luxury-interiors',
    'Pooja Room & Temples',
    'pooja-room-temples',
    'Puja Room',
    'Mandir',
    'Table Tops & Furniture',
    'table-tops-furniture',
    'Table Top',
    'table-top',
    'Table Top & Luxury Furniture',
    'Garden & Landscaping',
    'garden-landscaping',
    'Outdoor Patios & Decks',
    'Architectural Columns',
  ],
};

const ALIAS_TO_CANONICAL = new Map();
for (const canonical of CANONICAL_APPLICATIONS) {
  ALIAS_TO_CANONICAL.set(canonical.toLowerCase(), canonical);
  const aliases = APPLICATION_ALIASES[canonical] || [];
  for (const alias of aliases) {
    ALIAS_TO_CANONICAL.set(alias.toLowerCase(), canonical);
  }
}

const mapSingleApplication = (rawValue) => {
  if (!rawValue || typeof rawValue !== 'string') return null;
  const trimmed = rawValue.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (ALIAS_TO_CANONICAL.has(lower)) {
    return ALIAS_TO_CANONICAL.get(lower);
  }
  const slug = lower.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  if (ALIAS_TO_CANONICAL.has(slug)) {
    return ALIAS_TO_CANONICAL.get(slug);
  }
  if (lower.includes('floor') || lower.includes('paving') || lower.includes('driveway') || lower.includes('pool')) {
    return 'Flooring';
  }
  if (lower.includes('wall') || lower.includes('cladding') || lower.includes('facade') || lower.includes('bookmatch') || lower.includes('back panel')) {
    return 'Feature Walls & Bookmatch';
  }
  if (lower.includes('stair')) {
    return 'Staircases';
  }
  if (lower.includes('bath') || lower.includes('vanity') || lower.includes('basin')) {
    return 'Bathrooms & Vanity';
  }
  if (lower.includes('kitchen') || lower.includes('countertop')) {
    return 'Kitchens & Countertops';
  }
  if (lower.includes('mandir') || lower.includes('pooja') || lower.includes('puja') || lower.includes('temple') || lower.includes('table') || lower.includes('decor') || lower.includes('furniture') || lower.includes('luxury')) {
    return 'Mandir & Luxury Interiors';
  }
  return null;
};

const normalizeApplicationList = (values) => {
  const list = Array.isArray(values) ? values : (values ? [values] : []);
  const seen = new Set();
  for (const item of list) {
    const mapped = mapSingleApplication(item);
    if (mapped) seen.add(mapped);
  }
  return CANONICAL_APPLICATIONS.filter((app) => seen.has(app));
};

const normalizeProductApplications = (product) => {
  if (!product || typeof product !== 'object') return [];
  const combined = [
    ...(Array.isArray(product.applications) ? product.applications : []),
    ...(Array.isArray(product.interior) ? product.interior : []),
    ...(Array.isArray(product.exterior) ? product.exterior : []),
    ...(Array.isArray(product.gemstoneApplications) ? product.gemstoneApplications : []),
    ...(product.applicationType ? [product.applicationType] : []),
  ];
  return normalizeApplicationList(combined);
};

const expandApplicationAliases = (inputValue) => {
  const canonical = mapSingleApplication(inputValue);
  if (!canonical) return inputValue ? [inputValue] : [];
  const aliases = APPLICATION_ALIASES[canonical] || [canonical];
  return Array.from(new Set([canonical, ...aliases]));
};

module.exports = {
  CANONICAL_APPLICATIONS,
  normalizeApplicationList,
  normalizeProductApplications,
  expandApplicationAliases,
};
