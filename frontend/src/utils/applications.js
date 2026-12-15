export const KM_APPLICATIONS = [
  {
    id: 'flooring',
    slug: 'flooring',
    name: 'Flooring',
    tagline: 'ARCHITECTURAL FLOORING COLLECTIONS',
    description: 'Premium stone flooring that adds timeless beauty to every space.',
    recommendedFinishes: 'Polished, Honed & Leather',
    idealThickness: '16mm – 20mm Calibrated Slabs',
    image: '/applications/flooring.jpg',
    seoKeywords: 'marble flooring, granite flooring, bookmatched villa flooring, Italian marble flooring Kishangarh',
  },
  {
    id: 'feature-walls-bookmatch',
    slug: 'feature-walls-bookmatch',
    name: 'Feature Walls & Bookmatch',
    tagline: 'STATEMENT WALLS & BACKLIT PANELS',
    description: 'Create stunning focal points with statement walls and bookmatched slabs.',
    recommendedFinishes: 'High-Gloss Polished & Backlit Translucent',
    idealThickness: '16mm – 20mm Sequential Lots',
    image: '/applications/feature-walls.jpg',
    seoKeywords: 'bookmatched marble walls, backlit stone back panels, feature walls, onyx wall cladding Kishangarh',
  },
  {
    id: 'staircases',
    slug: 'staircases',
    name: 'Staircases',
    tagline: 'ARCHITECTURAL TREADS & RISERS',
    description: 'Elevate your stairs with elegant stone finishes that blend strength and style.',
    recommendedFinishes: 'Honed, Leathered, Flamed & Anti-Slip',
    idealThickness: '16mm – 30mm Bullnose & Chamfered',
    image: '/applications/staircases.jpg',
    seoKeywords: 'marble staircase treads, granite steps, architectural stone staircases Kishangarh',
  },
  {
    id: 'bathrooms-vanity',
    slug: 'bathrooms-vanity',
    name: 'Bathrooms & Vanity',
    tagline: 'SERENE BATHS & BESPOKE VANITIES',
    description: 'Luxurious marble and onyx for bathrooms that feel serene and refined.',
    recommendedFinishes: 'Polished, Honed & Matte Sealed',
    idealThickness: '16mm – 20mm Precision Cut',
    image: '/applications/bathrooms-vanity.jpg',
    seoKeywords: 'marble bathroom vanity tops, stone wash basins, onyx powder room countertops',
  },
  {
    id: 'kitchens-countertops',
    slug: 'kitchens-countertops',
    name: 'Kitchens & Countertops',
    tagline: 'HIGH-PERFORMANCE CULINARY SURFACES',
    description: 'Durable and stylish natural stones built for kitchen countertops and islands.',
    recommendedFinishes: 'Polished, Leather & Satin Matte',
    idealThickness: '16mm – 30mm Heavy-Duty Slabs',
    image: '/applications/kitchens-countertops.jpg',
    seoKeywords: 'granite kitchen countertops, quartz countertops, good granites Kishangarh, kitchen island stone tops',
  },
  {
    id: 'mandir-luxury-interiors',
    slug: 'mandir-luxury-interiors',
    name: 'Mandir & Luxury Interiors',
    tagline: 'SACRED SPACES & BESPOKE INTERIORS',
    description: 'Perfect natural stone for spiritual spaces and luxurious interior designs.',
    recommendedFinishes: 'Mirror Polished & Backlit Gemstone',
    idealThickness: '16mm – 20mm Hand-Selected Lots',
    image: '/applications/mandir-luxury-interiors.jpg',
    seoKeywords: 'mandir marble, puja room marble, temple marble, Makrana white marble, bespoke dining tabletops',
  },
];

export const APPLICATION_STONE_TYPES = [
  {
    id: 'italian-marble',
    name: 'Italian Marble',
    hint: 'Statuario, Calacatta, Carrara & imported luxury marble',
    items: [
      { id: 'italian-all', label: 'All', chipLabel: 'All Italian Marble', isAll: true, stoneType: 'Italian Marble', dotHex: '#ede8e0' },
      { id: 'italian-white', label: 'White Italian Marble', stoneType: 'Italian Marble', colors: ['White'], dotColor: 'White' },
      { id: 'italian-beige', label: 'Beige & Cream Italian', stoneType: 'Italian Marble', colors: ['Beige', 'Cream'], dotColor: 'Beige' },
      { id: 'italian-black', label: 'Black Italian Marble', stoneType: 'Italian Marble', colors: ['Black'], dotColor: 'Black' },
      { id: 'italian-brown', label: 'Brown & Red Italian', stoneType: 'Italian Marble', colors: ['Brown', 'Red'], dotColor: 'Brown' },
      { id: 'italian-yellow', label: 'Yellow & Gold Italian', stoneType: 'Italian Marble', colors: ['Yellow', 'Gold'], dotColor: 'Gold' },
    ],
  },
  {
    id: 'marble-by-color',
    name: 'Marble by Color',
    hint: 'Makrana, Indian & imported marble curated by shade',
    items: [
      { id: 'marble-all', label: 'All', chipLabel: 'All Marble', isAll: true, stoneType: 'Marble by Color', dotHex: '#e6e0d6' },
      { id: 'marble-white', label: 'White Marble', stoneType: 'Marble by Color', colors: ['White'], dotColor: 'White' },
      { id: 'marble-beige', label: 'Beige Marble', stoneType: 'Marble by Color', colors: ['Beige', 'Cream'], dotColor: 'Beige' },
      { id: 'marble-black', label: 'Black Marble', stoneType: 'Marble by Color', colors: ['Black'], dotColor: 'Black' },
      { id: 'marble-grey', label: 'Grey Marble', stoneType: 'Marble by Color', colors: ['Grey'], dotColor: 'Grey' },
      { id: 'marble-brown', label: 'Brown Marble', stoneType: 'Marble by Color', colors: ['Brown'], dotColor: 'Brown' },
      { id: 'marble-green', label: 'Green Marble', stoneType: 'Marble by Color', colors: ['Green'], dotColor: 'Green' },
      { id: 'marble-pink', label: 'Pink Marble', stoneType: 'Marble by Color', colors: ['Pink'], dotColor: 'Pink' },
      { id: 'marble-blue', label: 'Blue Marble', stoneType: 'Marble by Color', colors: ['Blue'], dotColor: 'Blue' },
      { id: 'marble-yellow', label: 'Yellow Marble', stoneType: 'Marble by Color', colors: ['Yellow', 'Gold'], dotColor: 'Yellow' },
      { id: 'marble-multicolor', label: 'Multicolor Marble', stoneType: 'Marble by Color', colors: ['Multicolor'], dotColor: 'Multicolor' },
    ],
  },
  {
    id: 'granites-by-color',
    name: 'Granites by Color',
    hint: 'South & North Indian architectural granites by shade',
    items: [
      { id: 'granite-all', label: 'All', chipLabel: 'All Granites', isAll: true, stoneType: 'Granites by Color', dotHex: '#3f3b38' },
      { id: 'granite-black', label: 'Black Granite', stoneType: 'Granites by Color', colors: ['Black'], dotColor: 'Black' },
      { id: 'granite-white', label: 'White Granite', stoneType: 'Granites by Color', colors: ['White'], dotColor: 'White' },
      { id: 'granite-gold', label: 'Gold Granite', stoneType: 'Granites by Color', colors: ['Gold', 'Yellow'], dotColor: 'Gold' },
      { id: 'granite-blue', label: 'Blue Granite', stoneType: 'Granites by Color', colors: ['Blue'], dotColor: 'Blue' },
      { id: 'granite-brown', label: 'Brown Granite', stoneType: 'Granites by Color', colors: ['Brown'], dotColor: 'Brown' },
      { id: 'granite-red', label: 'Red Granite', stoneType: 'Granites by Color', colors: ['Red'], dotColor: 'Red' },
      { id: 'granite-green', label: 'Green Granite', stoneType: 'Granites by Color', colors: ['Green'], dotColor: 'Green' },
      { id: 'granite-grey', label: 'Grey Granite', stoneType: 'Granites by Color', colors: ['Grey'], dotColor: 'Grey' },
      { id: 'granite-pink', label: 'Pink Granite', stoneType: 'Granites by Color', colors: ['Pink'], dotColor: 'Pink' },
      { id: 'granite-cream', label: 'Cream Granite', stoneType: 'Granites by Color', colors: ['Cream', 'Beige'], dotColor: 'Cream' },
      { id: 'granite-multicolor', label: 'Multicolor Granite', stoneType: 'Granites by Color', colors: ['Multicolor'], dotColor: 'Multicolor' },
    ],
  },
  {
    id: 'exotic-and-quartzite',
    name: 'Exotic & Quartzite',
    hint: 'Natural quartzite & exotic statement slabs',
    items: [
      { id: 'exotic-all', label: 'All', chipLabel: 'All Exotic & Quartzite', isAll: true, stoneType: 'Exotic and Quartzite', dotHex: '#9e8669' },
      { id: 'exotic-quartzite', label: 'Quartzite Slabs', stoneType: 'Exotic and Quartzite', subKey: 'quartzite', dotHex: '#8d9ba3' },
      { id: 'exotic-statement', label: 'Exotic Granite & Marble', stoneType: 'Exotic and Quartzite', subKey: 'exotic', dotHex: '#d4af37' },
    ],
  },
  {
    id: 'more-luxury-stones',
    name: 'More Luxury Stones',
    hint: 'Onyx, Travertines, Semi-Precious Stones & Quartz Surface',
    items: [
      { id: 'more-all', label: 'All', chipLabel: 'All More Luxury Stones', isAll: true, stoneType: 'More Luxury Stones', dotHex: '#9e4736' },
      { id: 'more-onyx', label: 'Onyx', stoneType: 'More Luxury Stones', subKey: 'onyx', dotHex: '#e5b95c' },
      { id: 'more-travertine', label: 'Travertines', stoneType: 'More Luxury Stones', subKey: 'travertine', dotHex: '#d8c8ae' },
      { id: 'more-semi-precious', label: 'Semi-Precious Stones', stoneType: 'More Luxury Stones', subKey: 'semi-precious', dotHex: '#2f5fa8' },
      { id: 'more-quartz', label: 'Quartz Surface', stoneType: 'More Luxury Stones', subKey: 'quartz', dotHex: '#f4f2ee' },
    ],
  },
  {
    id: 'other-natural-stones',
    name: 'Other Natural Stones',
    hint: 'Sandstones, Limestones, Slate & Basalt',
    items: [
      { id: 'other-all', label: 'All', chipLabel: 'All Other Natural Stones', isAll: true, stoneType: 'Other Natural Stones', dotHex: '#8c7a6b' },
      { id: 'other-sandstone', label: 'Sandstones', stoneType: 'Other Natural Stones', subKey: 'sandstone', dotHex: '#c87a52' },
      { id: 'other-limestone', label: 'Limestones', stoneType: 'Other Natural Stones', subKey: 'limestone', dotHex: '#b9b29f' },
      { id: 'other-slate', label: 'Slate', stoneType: 'Other Natural Stones', subKey: 'slate', dotHex: '#59636b' },
      { id: 'other-basalt', label: 'Basalt', stoneType: 'Other Natural Stones', subKey: 'basalt', dotHex: '#2c3033' },
    ],
  },
  {
    id: 'cobbles-and-stones',
    name: 'Cobbles & Stones',
    hint: 'Paving & landscape cobbles and pebbles',
    items: [
      { id: 'cobbles-all', label: 'All', chipLabel: 'All Cobbles & Stones', isAll: true, stoneType: 'Cobbles & Stones', dotHex: '#6b655e' },
      { id: 'cobbles-granite', label: 'Granite Cobbles', stoneType: 'Cobbles & Stones', subKey: 'granite-cobbles', dotHex: '#46494c' },
      { id: 'cobbles-sandstone', label: 'Sandstone Cobbles', stoneType: 'Cobbles & Stones', subKey: 'sandstone-cobbles', dotHex: '#b87654' },
      { id: 'cobbles-pebbles', label: 'Landscaping Pebbles', stoneType: 'Cobbles & Stones', subKey: 'landscaping-pebbles', dotHex: '#c9bba8' },
    ],
  },
];

export const ALL_COLLECTION_SUBITEMS = APPLICATION_STONE_TYPES.flatMap((group) => group.items);

export function productMatchesCollectionSubItem(product, subItem) {
  if (!product || !subItem) return false;
  if (!productMatchesStoneType(product, subItem.stoneType)) return false;

  if (Array.isArray(subItem.colors) && subItem.colors.length > 0) {
    const productColor = String(product.colorValue || product.color || '').toLowerCase();
    const matchesColor = subItem.colors.some((c) => productColor === c.toLowerCase());
    if (!matchesColor) return false;
  }

  if (subItem.subKey) {
    const rawMat = String(product.rawMaterial || product.material || product.stoneCategory || '').toLowerCase();
    const displayMat = String(product.displayMaterial || '').toLowerCase();
    const variety = String(product.variety || product.type || '').toLowerCase();
    const name = String(product.name || '').toLowerCase();
    const pavingCat = String(product.pavingCategory || '').toLowerCase();
    const isSemiPrecious = Boolean(
      product.isRoyalGemStone ||
      displayMat.includes('semi precious') ||
      ['agate', 'shellstone', 'gemstone', 'fossil', 'jasper', 'royal gemstone'].some((k) => rawMat.includes(k))
    );

    switch (subItem.subKey) {
      case 'quartzite':
        return rawMat === 'quartzite' || displayMat === 'quartzite' || variety.includes('quartzite') || name.includes('quartzite') || name.includes('macaubas');
      case 'exotic':
        return !(rawMat === 'quartzite' || displayMat === 'quartzite' || variety.includes('quartzite') || name.includes('quartzite'));
      case 'onyx':
        return rawMat.includes('onyx') || displayMat.includes('onyx');
      case 'travertine':
        return rawMat.includes('travertine') || displayMat.includes('travertine') || variety.includes('travertine') || name.includes('travertine');
      case 'semi-precious':
        return isSemiPrecious;
      case 'quartz':
        return !isSemiPrecious && (rawMat === 'quartz' || displayMat === 'quartz');
      case 'sandstone':
        return rawMat.includes('sandstone') || displayMat.includes('sandstone') || variety.includes('sandstone');
      case 'limestone':
        return rawMat.includes('limestone') || displayMat.includes('limestone') || variety.includes('limestone') || variety.includes('kota') || name.includes('kota');
      case 'slate':
        return rawMat.includes('slate') || displayMat.includes('slate') || variety.includes('slate');
      case 'basalt':
        return rawMat.includes('basalt') || displayMat.includes('basalt') || variety.includes('basalt');
      case 'granite-cobbles':
        return (
          (pavingCat === 'cobbles' || name.includes('cobble')) &&
          (name.includes('granite') || name.includes('sadarali') || variety.includes('granite cobbles'))
        );
      case 'sandstone-cobbles':
        return (
          (pavingCat === 'cobbles' || name.includes('cobble')) &&
          (name.includes('sandstone') ||
            variety.includes('sandstone cobbles') ||
            ['agra', 'mandana', 'modak', 'raj green', 'sagar', 'teakwood', 'mint', 'rainbow', 'autumn', 'kandla', 'multi', 'ocean'].some((k) => name.includes(k)))
        );
      case 'landscaping-pebbles':
        return pavingCat === 'stones' || name.includes('pebble') || variety.includes('pebble');
      default:
        return true;
    }
  }

  return true;
}

const ITALIAN_MARBLE_KEYWORDS = [
  'statuario',
  'calacatta',
  'botticino',
  'bottochino',
  'perlato',
  'rosso levanto',
  'arabescato',
  'bianco lasa',
  'giallo siena',
  'portoro',
  'carrara',
  'nero marquina',
  'michelangelo',
  'emperador',
  'volakas',
  'armani',
  'crema marfil',
  'venatino',
  'dyna',
  'grey william',
  'william',
  'travertino',
];

const EXOTIC_STONE_KEYWORDS = [
  'quartzite',
  'macaubas',
  'exotic',
  'alaska',
  'patagonia',
  'copacabana',
  'portoro',
  'michelangelo',
  'azul',
  'fusion gold',
  'astoria',
  'paradiso',
  'monalisa',
  'aurora',
];

function productMatchesStoneType(product, stoneTypeName) {
  if (!product || !stoneTypeName) return false;
  const rawMat = String(product.rawMaterial || product.material || product.stoneCategory || product.category || '').toLowerCase();
  const displayMat = String(product.displayMaterial || '').toLowerCase();
  const origin = String(product.origin || '').toLowerCase();
  const variety = String(product.variety || product.type || '').toLowerCase();
  const name = String(product.name || '').toLowerCase();
  const isSemiPrecious = Boolean(
    product.isRoyalGemStone ||
    displayMat.includes('semi precious') ||
    ['agate', 'shellstone', 'gemstone', 'fossil', 'jasper', 'royal gemstone'].some((k) => rawMat.includes(k))
  );

  const isPaving = Boolean(
    product.isPavingLandscape ||
    rawMat.includes('paving') ||
    displayMat.includes('paving') ||
    ['cobbles', 'pavers', 'stones'].includes(String(product.pavingCategory || '').toLowerCase())
  );

  const isMarble = !isPaving && (rawMat === 'marble' || displayMat === 'marble');
  const isGranite = !isPaving && (rawMat === 'granite' || displayMat === 'granite');
  const isQuartzite = !isPaving && (rawMat === 'quartzite' || displayMat === 'quartzite' || variety.includes('quartzite') || name.includes('quartzite') || name.includes('macaubas'));

  switch (stoneTypeName) {
    case 'Italian Marble': {
      if (!isMarble) return false;
      const importedOrigin = ['italian', 'italy', 'imported', 'spanish', 'turkish', 'greece', 'vietnamese', 'statuario']
        .some((k) => origin.includes(k) || variety.includes(k));
      const matchedName = ITALIAN_MARBLE_KEYWORDS.some((k) => name.includes(k));
      return importedOrigin || matchedName;
    }
    case 'Marble by Color': {
      return isMarble;
    }
    case 'Granites by Color': {
      return isGranite;
    }
    case 'Exotic and Quartzite': {
      if (isPaving) return false;
      if (isQuartzite) return true;
      if (variety.includes('exotic') || origin.includes('alaska') || origin.includes('imported')) return true;
      return EXOTIC_STONE_KEYWORDS.some((k) => name.includes(k));
    }
    case 'More Luxury Stones': {
      if (isPaving) return false;
      if (isSemiPrecious) return true;
      if (rawMat.includes('onyx') || displayMat.includes('onyx')) return true;
      if (rawMat.includes('travertine') || displayMat.includes('travertine') || variety.includes('travertine') || name.includes('travertine')) return true;
      if (!isSemiPrecious && (rawMat === 'quartz' || displayMat === 'quartz')) return true;
      return false;
    }
    case 'Other Natural Stones': {
      if (isPaving) return false;
      return ['sandstone', 'limestone', 'slate', 'basalt', 'kota']
        .some((k) => rawMat.includes(k) || displayMat.includes(k) || variety.includes(k) || name.includes(k));
    }
    case 'Cobbles & Stones': {
      return isPaving || name.includes('cobble') || name.includes('pebble');
    }
    default:
      return false;
  }
}

export const CANONICAL_APPLICATIONS = KM_APPLICATIONS.map((app) => app.name);

const ALIAS_ENTRIES = [
  ['flooring', 'Flooring'],
  ['interior flooring', 'Flooring'],
  ['interior-flooring', 'Flooring'],
  ['flooring & grand lobbies', 'Flooring'],
  ['outdoor flooring & paving', 'Flooring'],
  ['outdoor-flooring', 'Flooring'],
  ['outdoor-flooring-paving', 'Flooring'],
  ['driveways & pathways', 'Flooring'],
  ['driveways-pathways', 'Flooring'],
  ['swimming pool areas', 'Flooring'],
  ['swimming-pool', 'Flooring'],
  ['swimming-pool-areas', 'Flooring'],

  ['feature walls & bookmatch', 'Feature Walls & Bookmatch'],
  ['feature-walls-bookmatch', 'Feature Walls & Bookmatch'],
  ['feature walls', 'Feature Walls & Bookmatch'],
  ['feature-walls', 'Feature Walls & Bookmatch'],
  ['wall cladding', 'Feature Walls & Bookmatch'],
  ['wall-cladding', 'Feature Walls & Bookmatch'],
  ['feature wall cladding', 'Feature Walls & Bookmatch'],
  ['elevation/facade cladding', 'Feature Walls & Bookmatch'],
  ['elevation cladding', 'Feature Walls & Bookmatch'],
  ['elevation-cladding', 'Feature Walls & Bookmatch'],
  ['elevation-facade-cladding', 'Feature Walls & Bookmatch'],
  ['building facades', 'Feature Walls & Bookmatch'],
  ['back panel', 'Feature Walls & Bookmatch'],
  ['back-panel', 'Feature Walls & Bookmatch'],
  ['back panel (backlit / feature wall)', 'Feature Walls & Bookmatch'],

  ['staircases', 'Staircases'],
  ['staircase', 'Staircases'],

  ['bathrooms & vanity', 'Bathrooms & Vanity'],
  ['bathrooms-vanity', 'Bathrooms & Vanity'],
  ['bathroom & vanity', 'Bathrooms & Vanity'],
  ['bathroom-vanity', 'Bathrooms & Vanity'],
  ['luxury bathroom vanities', 'Bathrooms & Vanity'],
  ['wash basin', 'Bathrooms & Vanity'],
  ['wash-basin', 'Bathrooms & Vanity'],
  ['wash basin & vanity bowl', 'Bathrooms & Vanity'],

  ['kitchens & countertops', 'Kitchens & Countertops'],
  ['kitchens-countertops', 'Kitchens & Countertops'],
  ['kitchen countertops', 'Kitchens & Countertops'],
  ['kitchen-countertops', 'Kitchens & Countertops'],
  ['kitchen countertops & islands', 'Kitchens & Countertops'],
  ['countertops', 'Kitchens & Countertops'],

  ['mandir & luxury interiors', 'Mandir & Luxury Interiors'],
  ['mandir-luxury-interiors', 'Mandir & Luxury Interiors'],
  ['pooja room & temples', 'Mandir & Luxury Interiors'],
  ['pooja-room-temples', 'Mandir & Luxury Interiors'],
  ['puja room', 'Mandir & Luxury Interiors'],
  ['mandir', 'Mandir & Luxury Interiors'],
  ['table tops & furniture', 'Mandir & Luxury Interiors'],
  ['table-tops-furniture', 'Mandir & Luxury Interiors'],
  ['table top', 'Mandir & Luxury Interiors'],
  ['table-top', 'Mandir & Luxury Interiors'],
  ['table top & luxury furniture', 'Mandir & Luxury Interiors'],
  ['garden & landscaping', 'Mandir & Luxury Interiors'],
  ['garden-landscaping', 'Mandir & Luxury Interiors'],
  ['outdoor patios & decks', 'Mandir & Luxury Interiors'],
  ['architectural columns', 'Mandir & Luxury Interiors'],
];

const ALIAS_MAP = new Map(ALIAS_ENTRIES);

function mapSingleApplication(rawValue) {
  if (!rawValue || typeof rawValue !== 'string') return null;
  const trimmed = rawValue.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (ALIAS_MAP.has(lower)) return ALIAS_MAP.get(lower);

  const slug = lower.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  if (ALIAS_MAP.has(slug)) return ALIAS_MAP.get(slug);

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
}

function normalizeApplicationList(values) {
  const list = Array.isArray(values) ? values : (values ? [values] : []);
  const seen = new Set();
  for (const item of list) {
    const mapped = mapSingleApplication(item);
    if (mapped) seen.add(mapped);
  }
  return CANONICAL_APPLICATIONS.filter((app) => seen.has(app));
}

export function normalizeApplications(productOrArray) {
  if (Array.isArray(productOrArray)) {
    return normalizeApplicationList(productOrArray);
  }
  if (!productOrArray || typeof productOrArray !== 'object') {
    return [];
  }
  const combined = [
    ...(Array.isArray(productOrArray.applications) ? productOrArray.applications : []),
    ...(Array.isArray(productOrArray.interior) ? productOrArray.interior : []),
    ...(Array.isArray(productOrArray.exterior) ? productOrArray.exterior : []),
    ...(Array.isArray(productOrArray.gemstoneApplications) ? productOrArray.gemstoneApplications : []),
    ...(productOrArray.applicationType ? [productOrArray.applicationType] : []),
  ];
  return normalizeApplicationList(combined);
}

export function resolveApplicationFromParam(param) {
  if (!param) return null;
  const decoded = decodeURIComponent(String(param)).trim();
  const canonicalName = mapSingleApplication(decoded);
  if (!canonicalName) return null;
  return KM_APPLICATIONS.find((app) => app.name === canonicalName) || null;
}

export function productMatchesApplication(product, targetAppNameOrSlug) {
  const canonical = mapSingleApplication(targetAppNameOrSlug);
  if (!canonical) return false;
  return normalizeApplications(product).includes(canonical);
}

export function getDefaultApplicationsForMaterial(materialOrCategory) {
  const m = String(materialOrCategory || '').toLowerCase();
  if (m.includes('paving') || m.includes('cobble') || m.includes('pebble')) {
    return ['Flooring'];
  }
  if (m.includes('granite')) {
    return ['Flooring', 'Kitchens & Countertops', 'Staircases', 'Bathrooms & Vanity', 'Feature Walls & Bookmatch'];
  }
  if (m.includes('marble')) {
    return ['Flooring', 'Feature Walls & Bookmatch', 'Staircases', 'Bathrooms & Vanity', 'Kitchens & Countertops', 'Mandir & Luxury Interiors'];
  }
  if (m.includes('onyx')) {
    return ['Feature Walls & Bookmatch', 'Bathrooms & Vanity', 'Mandir & Luxury Interiors'];
  }
  if (m.includes('travertine')) {
    return ['Flooring', 'Bathrooms & Vanity'];
  }
  if (m.includes('quartzite')) {
    return ['Flooring', 'Feature Walls & Bookmatch', 'Staircases', 'Kitchens & Countertops', 'Bathrooms & Vanity'];
  }
  if (m.includes('quartz')) {
    return ['Kitchens & Countertops', 'Bathrooms & Vanity', 'Staircases', 'Flooring'];
  }
  if (m.includes('sandstone') || m.includes('limestone') || m.includes('slate') || m.includes('basalt') || m.includes('kota')) {
    return ['Flooring', 'Feature Walls & Bookmatch', 'Staircases'];
  }
  if (m.includes('royal') || m.includes('gem') || m.includes('agate') || m.includes('shellstone') || m.includes('jasper') || m.includes('fossil')) {
    return ['Feature Walls & Bookmatch', 'Bathrooms & Vanity', 'Mandir & Luxury Interiors'];
  }
  return ['Flooring', 'Feature Walls & Bookmatch', 'Mandir & Luxury Interiors'];
}
