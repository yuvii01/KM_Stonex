/**
 * SEO Configuration for KM Stonex
 * Manages meta tags, canonical URLs, and structured data
 */

export const SEO_CONFIG = {
  siteName: 'KM Stonex',
  baseUrl: 'https://kmstonex.com',
  siteDescription: 'Premium granite, marble, and architectural natural stone supplier in Kishangarh, Rajasthan. Direct quarry sourcing for luxury residential and commercial projects.',
  defaultImage: '/logo2.png',
  phone: '+91-9256901351',
  email: 'infokmstonex@gmail.com',
  socialLinks: {
    facebook: 'https://www.facebook.com/kmstonex',
    instagram: 'https://www.instagram.com/kmstonex',
    linkedin: 'https://www.linkedin.com/company/kmstonex',
  },
};

export const PAGE_METADATA = {
  home: {
    title: 'KM Stonex - Premium Granite, Marble & Natural Stone Atelier in Kishangarh',
    description: 'Explore premium quality granite, imported Italian marble, sandstone, quartz & onyx at KM Stonex. Premier stone studio in Kishangarh, Rajasthan with direct quarry sourcing.',
    keywords: 'KM Stonex, granite supplier kishangarh, marble supplier rajasthan, natural stone atelier, south indian granite, italian marble, sandstone, royal gemstones',
    path: '/',
  },
  about: {
    title: 'About KM Stonex - Natural Stone Heritage & Quarry Excellence',
    description: 'Learn about KM Stonex - your trusted natural stone partner since 2008 in Kishangarh, Rajasthan. Discover our quarry heritage, craftsmanship, and global logistics.',
    keywords: 'about KM Stonex, stone supplier kishangarh, granite quarry rajasthan, stone processing facility',
    path: '/about',
  },
  granite: {
    title: 'Premium Granite Slabs & Sizing - KM Stonex Kishangarh',
    description: 'Browse 150+ hand-selected granite varieties from South India, Rajasthan, and international quarries. Black Galaxy, Alaska White, Tan Brown, and bespoke cuts.',
    keywords: 'granite supplier, south indian granite, black galaxy, alaska white, granite slabs kishangarh',
    path: '/category/granite',
  },
  marble: {
    title: 'Imported & Indian Marble Slabs - KM Stonex Luxury Collection',
    description: 'Discover hand-picked Italian Statuario, Botticino, and legendary Indian Makrana marble. High luminosity, flawless book-match sets for luxury architecture.',
    keywords: 'imported marble, italian marble, makrana marble, statuario, luxury flooring kishangarh',
    path: '/category/marble',
  },
  sandstone: {
    title: 'Exotic Sandstone & Natural Paving - KM Stonex',
    description: 'Weather-resistant Indian sandstone, Kandla Grey, Teakwood, and Rainbow sandstone for facades, landscape paving, and poolside decks.',
    keywords: 'sandstone supplier, kandla grey, teakwood sandstone, landscape paving, exterior cladding',
    path: '/category/sandstone',
  },
  quartz: {
    title: 'Engineered Quartz Surfaces - Calacatta & Contemporary Slabs',
    description: 'Ultra-durable, non-porous engineered quartz slabs for luxury kitchen countertops, seamless backsplashes, and high-traffic commercial spaces.',
    keywords: 'engineered quartz, calacatta quartz, quartz countertops, kitchen surfaces',
    path: '/category/quartz',
  },
  onyx: {
    title: 'Translucent Onyx & Backlit Stone Slabs - KM Stonex',
    description: 'Exquisite translucent onyx slabs with breathtaking natural banding. Ideal for backlit feature walls, reception desks, and bar counters.',
    keywords: 'onyx slabs, backlit stone, translucent marble, luxury wall cladding',
    path: '/category/onyx',
  },
  pavingLandscape: {
    title: 'Cobbles, Pavers & Landscape Stone - KM Stonex',
    description: 'Granite cobbles, sandstone pavers, and landscaping pebbles engineered for endurance, slip resistance, and outdoor elegance.',
    keywords: 'cobblestones, stone pavers, driveway paving, landscape pebbles, outdoor stone',
    path: '/category/paving-landscape',
  },
  otherNaturalStones: {
    title: 'Quartzite, Limestone, Slate & Basalt - KM Stonex',
    description: 'Architectural natural stones including Brazilian Quartzite, Kota Limestone, Multi-color Slate, and volcanic Basalt.',
    keywords: 'quartzite slabs, limestone, slate stone, basalt, architectural surfaces',
    path: '/category/other-natural-stones',
  },
  royalGemStones: {
    title: 'Royal Gemstones & Semi-Precious Stone Collection - KM Stonex',
    description: 'Rare semi-precious stone slabs handcrafted from Agate, Jasper, Petrified Wood, and Mother of Pearl. Bespoke luxury for ultra-prime interiors.',
    keywords: 'semi precious stone slabs, agate slab, backlit gemstone, luxury stone furniture',
    path: '/royal-gem-stones',
  },
  homeDecor: {
    title: 'Bespoke Stone Home Decor & Furniture - KM Stonex Atelier',
    description: 'Handcrafted natural stone decor, monolithic marble dining tables, sculptural basins, and artisanal tabletop accessories.',
    keywords: 'stone home decor, marble dining table, stone washbasin, luxury stone accessories',
    path: '/home-decor',
  },
  blogs: {
    title: 'KM Stonex Architectural Journal - Stone Selection & Design Insights',
    description: 'Expert architectural advice on natural stone selection, finish types, maintenance routines, and luxury interior trends.',
    keywords: 'stone blog, granite selection guide, marble care, architectural stone journal',
    path: '/blogs',
  },
  getQuote: {
    title: 'Send Requirement & Get Instant Quote - KM Stonex',
    description: 'Submit your architectural stone requirements or request custom slab sizing. Our stone specialists respond within hours with competitive factory pricing.',
    keywords: 'granite quote, marble price inquiry, wholesale stone kishangarh, bulk stone export',
    path: '/get-quote',
  },
};

/**
 * Generate SEO meta tags for a page
 * @param {string} pageKey - Key from PAGE_METADATA
 * @param {object} overrides - Override default metadata
 * @returns {object} Meta tag configuration
 */
export const getPageSEO = (pageKey, overrides = {}) => {
  const page = PAGE_METADATA[pageKey] || PAGE_METADATA.home;
  const full = { ...page, ...overrides };

  return {
    title: full.title,
    description: full.description,
    keywords: full.keywords,
    canonical: `${SEO_CONFIG.baseUrl}${full.path}`,
    ogType: 'website',
    ogImage: full.image || SEO_CONFIG.defaultImage,
    ogUrl: `${SEO_CONFIG.baseUrl}${full.path}`,
  };
};

export const getOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SEO_CONFIG.siteName,
  url: SEO_CONFIG.baseUrl,
  logo: `${SEO_CONFIG.baseUrl}/logo2.png`,
  description: SEO_CONFIG.siteDescription,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kali Dungri, Khatoli',
    addressLocality: 'Kishangarh',
    addressRegion: 'Rajasthan',
    postalCode: '305801',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: SEO_CONFIG.phone,
    contactType: 'Sales & Customer Service',
    areaServed: ['IN', 'AE', 'US', 'GB'],
    availableLanguage: ['English', 'Hindi'],
  },
  sameAs: Object.values(SEO_CONFIG.socialLinks),
});

export const getLocalBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'HomeGoodsStore',
  name: SEO_CONFIG.siteName,
  image: `${SEO_CONFIG.baseUrl}/logo2.png`,
  url: SEO_CONFIG.baseUrl,
  telephone: SEO_CONFIG.phone,
  priceRange: '₹₹ - ₹₹₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kali Dungri, Khatoli',
    addressLocality: 'Kishangarh',
    addressRegion: 'Rajasthan',
    postalCode: '305801',
    addressCountry: 'IN',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
    ],
    opens: '10:00',
    closes: '19:00',
  },
  sameAs: Object.values(SEO_CONFIG.socialLinks),
});

export const getProductSchema = (productName, description, image) => {
  const name = typeof productName === 'object' ? productName.name : productName;
  const desc = typeof productName === 'object' ? (productName.description || 'Premium natural stone') : description;
  const img = typeof productName === 'object' ? (productName.image || SEO_CONFIG.defaultImage) : image;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: name,
    image: img?.startsWith('http') ? img : `${SEO_CONFIG.baseUrl}${img}`,
    description: desc,
    brand: {
      '@type': 'Brand',
      name: SEO_CONFIG.siteName,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '150',
    },
  };
};

export const getBreadcrumbSchema = (breadcrumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: (breadcrumbs || []).map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${SEO_CONFIG.baseUrl}${item.path}`,
  })),
});
