import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/RoyalCollection.css';
import SEOHead from '../components/SEOHead';
import CategorySEOBlock from '../components/CategorySEOBlock';
import { stoneKnowledge } from '../stoneKnowledge';
import { useDemand } from '../context/DemandContext';
import { EXOTIC_MARBLE_PRODUCTS } from '../utils/constants';
import { gemstoneImages } from '../gemstoneImages';

gsap.registerPlugin(ScrollTrigger);

const STONE_NAME_MAP = {
  // Agate
  indianblueagate: "Indian Blue Agate",
  blackagate: "Black Agate",
  mixagate: "Mix Agate",
  crystalagate: "Crystal Agate",
  greyagate: "Grey Agate",
  yellowagate: "Yellow Agate",
  brownagate: "Brown Agate",
  mossagate: "Moss Agate",
  fossilagate: "Fossil Agate",

  // Quartz
  whitequartz: "White Quartz",
  smokeyquartz: "Smokey Quartz",
  rosequartz: "Rose Quartz",
  greenaventurine: "Green Aventurine",
  bluecalcite: "Blue Calcite",
  greenfluorite: "Green Fluorite",
  hemotiedquartz: "Hematoid Quartz",
  amethyst: "Amethyst",
  goldenquartz: "Golden Quartz",
  lightgoldenquartz: "Light Golden Quartz",
  crystalquartz: "Crystal Quartz",
  smokeyquartzdark: "Dark Smokey Quartz",

  // Gemstone
  sodaliteblue: "Blue Sodalite",
  tigereye: "Tiger Eye",
  lapizlazuli: "Lapis Lazuli",
  septaria: "Septarian",
  sodalitepurple: "Purple Sodalite",
  tigereyeblue: "Blue Tiger Eye",
  amazonite: "Amazonite",
  blueapatite: "Blue Apatite",
  blackobsidian: "Black Obsidian",
  blackobsidiansilver: "Silver Black Obsidian",
  labrodorite: "Labradorite",
  malachiteflower: "Malachite Flower",

  // Shellstone
  goldenmop: "Golden Mother of Pearl",
  blackmop: "Black Mother of Pearl",
  whitemop: "White Mother of Pearl",
  greenabelone: "Green Abalone",

  // Fossil
  petrifiedwood: "Petrified Wood",
  yellowfossil: "Yellow Fossil",
  whitepetrifiedwood: "White Petrified Wood",
  petrifiedwoodretro: "Retro Petrified Wood",

  // Jasper
  redjasper: "Red Jasper",
  jamacianjasper: "Jamaican Jasper",
  mockitejasper: "Mookaite Jasper",
  greenjasper: "Green Jasper",
  desertjasper: "Desert Jasper",
  shellfintjasper: "Shell Flint Jasper",
  angeljasper: "Angel Jasper"
};

const formatStoneDisplayName = (rawName, categoryName) => {
  if (!rawName) return categoryName || 'Natural Stone';
  const cleanKey = rawName.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (STONE_NAME_MAP[cleanKey]) {
    return STONE_NAME_MAP[cleanKey];
  }
  const formatted = rawName
    .replace(/[-_]/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/(quartzite|agate|quartz(?!ite)|jasper|fossil|stone|calcite|aventurine|fluorite|sodalite|obsidian|wood)/gi, ' $1')
    .replace(/\s+/g, ' ')
    .trim();
  return formatted.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
};

const COLLECTION_SLUG_ALIASES = {
  gemstones: 'gemstone',
  shellstones: 'shellstone'
};

const SEMI_PRECIOUS_SLUGS = ['agate', 'quartz', 'gemstone', 'shellstone', 'fossil', 'jasper'];
const EXOTIC_COLOR_FILTERS = [
  { name: 'All', swatch: 'conic-gradient(#f5f5f2 0deg 60deg, #d4af37 60deg 120deg, #b1322d 120deg 180deg, #2f7e58 180deg 240deg, #2e65a1 240deg 300deg, #18181b 300deg 360deg)' },
  { name: 'White', swatch: '#f7f6f2' },
  { name: 'Beige', swatch: '#d9c5a0' },
  { name: 'Gold', swatch: 'linear-gradient(135deg, #f3dc8a 0%, #d4af37 52%, #9b761c 100%)' },
  { name: 'Yellow', swatch: '#e6c24a' },
  { name: 'Orange', swatch: '#de7a2d' },
  { name: 'Pink', swatch: '#dca0ad' },
  { name: 'Red', swatch: '#b1322d' },
  { name: 'Purple', swatch: '#8b5cb8' },
  { name: 'Green', swatch: '#2f7e58' },
  { name: 'Blue', swatch: '#2e65a1' },
  { name: 'Grey', swatch: '#8b9097' },
  { name: 'Brown', swatch: '#7c5336' },
  { name: 'Black', swatch: '#141417', isDark: true }
];

const inferStoneColors = (name = '', image = '') => {
  const t = `${name} ${image}`.toLowerCase();
  const colors = new Set();

  if (/\b(white|crystal|equator|alfredo|satin|bubble|angel|patagonia|macaubas)\b/.test(t)) colors.add('White');
  if (/\b(beige|cream|taj mahal|cappuccino|velluto|desert|shell|ariston|retro|light golden|fossil)\b/.test(t)) colors.add('Beige');
  if (/\b(gold|golden|honey|polaris|tiger|sunrise|septaria|bronze|bronzite)\b/.test(t)) colors.add('Gold');
  if (/\b(yellow|mango|amber)\b/.test(t)) colors.add('Yellow');
  if (/\b(orange|sunrise|hematoid|hemotied|salmon)\b/.test(t)) colors.add('Orange');
  if (/\b(pink|rose|lady|salmon)\b/.test(t)) colors.add('Pink');
  if (/\b(red|mookaite|mockite|hematoid|hemotied|mexican red|desert rose)\b/.test(t)) colors.add('Red');
  if (/\b(purple|amethyst)\b/.test(t)) colors.add('Purple');
  if (/\b(green|verde|esmeralda|emerald|avocado|finland|moss|aventurine|fluorite|amazonite|malachite|abalone|abelone|botanic|bonsai)\b/.test(t)) colors.add('Green');
  if (/\b(blue|azul|baltic|sodalite|lapis|lapiz|apatite|calcite|lake|wave|labradorit|labrodorit)\b/.test(t)) colors.add('Blue');
  if (/\b(grey|gray|silver|smokey|chianti|labradorit|labrodorit|meteor|obsidian)\b/.test(t)) colors.add('Grey');
  if (/\b(brown|wooden|coca cola|petrified|bronzite|madeirus|smokey|septaria|jamaican|jamacian|mookaite|mockite|desert|shell flint|shellfint)\b/.test(t)) colors.add('Brown');
  if (/\b(black|nero|obsidian|forest|meteor)\b/.test(t)) colors.add('Black');
  if (/\b(mix|multi|mexican)\b/.test(t)) { colors.add('Beige'); colors.add('Brown'); }
  if (t.includes('sodaliteblue')) { colors.delete('Purple'); colors.add('Blue'); }
  if (t.includes('sodalitepurple')) { colors.delete('Blue'); colors.add('Purple'); }
  if (t.includes('petrifiedwood') && !t.includes('white')) colors.add('Brown');
  if (t.includes('whitepetrifiedwood')) { colors.add('White'); colors.add('Beige'); }
  if (t.includes('gold') && !t.includes('white') && t.includes('goldenmop')) { colors.add('Gold'); colors.add('Beige'); }
  if (t.includes('blackmop')) colors.add('Black');
  if (t.includes('whitemop')) colors.add('White');

  return Array.from(colors);
};

const formatTitleCase = (str) =>
  String(str || '')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

const COLLECTION_DESCRIPTIONS = {
  'exotic-marble': "47 curated imported exotic marble, quartzite, and onyx slabs — Picasso, Paonazzo (Pavonazzo), Amazon Green, Gold Patagonia, Azul Bahia & more. Hover or tap Room View to preview each slab installed.",
  'quartzite': "Ultra-dense Brazilian and exotic quartzites combining flowing marble-like crystalline veins with superior Mohs-7 durability for statement interiors.",
  'onyx': "Luminous translucent Onyx slabs selected for dramatic emerald, honey amber, and ocean-blue veining ideal for backlit architectural masterpieces.",
  'semi-precious-stones': "The complete Rare Aura Semi-Precious Stone Collection spanning hand-crafted Agate, Crystal Quartz, Rare Gemstones, Mother of Pearl Shellstone, Fossil, and Jasper slabs.",
  'back-panel': "Luminous backlit semi-precious stone, onyx, and exotic marble back panels engineered in Kishangarh for breathtaking TV feature walls, hotel lobby facades, bar counters, and serene puja mandir backdrops.",
  'table-top': "Handcrafted semi-precious stone, exotic marble, and quartzite dining tabletops, coffee consoles, and center tables sculpted as bespoke luxury centerpieces.",
  'counter-tops': "Precision-crafted kitchen islands, bar countertops, and bespoke stone worktops featuring quartzite hardness, exotic marble drama, and backlit semi-precious luxury.",
  'wash-basin': "Artisanal carved gemstone, onyx, and marble wash basins combining rare minerals with sculptural architectural elegance for luxury powder rooms.",
  'agate': "Mesmerizing semi-precious natural agate slabs with translucent concentric banding for luxury backlit back panels, countertops, and bespoke tabletops.",
  'quartz': "Resilient crystalline white, rose, and crystal quartz slabs blending luminous backlit aesthetics with scratch and heat resistance for countertops and back panels.",
  'gemstone': "Rare specimen-grade luxury gemstone slabs including Labradorite, Malachite, Tiger Eye, and Lapis Lazuli, hand-assembled in Kishangarh for bespoke stone tops and feature walls.",
  'shellstone': "Pearlescent mother-of-pearl shellstone surfaces featuring White, Golden, and Black Mother of Pearl and green abalone — shimmering luxury pearl stone slabs for back panels, vanities & tabletops.",
  'fossil': "Authentic prehistoric fossil stone surfaces preserving deep geological history in museum-grade luxury architectural slabs and bespoke tabletops.",
  'jasper': "Rich, dense natural jasper semi-precious stone slabs showcasing bold organic veining for earthy luxury countertops, tabletops, and wall panels."
};

const STONE_TYPES = [
  "Exotic Marble",
  "Agate",
  "Quartz",
  "Quartzite",
  "Onyx",
  "Gemstones",
  "Shellstones",
  "Fossil",
  "Jasper"
];

const ITEMS_PER_PAGE = 9;

const generateCollectionProducts = (categoryName, collectionId) => {
  const rawSlug = collectionId ? collectionId.toLowerCase() : '';
  const canonicalSlug = COLLECTION_SLUG_ALIASES[rawSlug] || rawSlug;

  if (canonicalSlug === 'exotic-marble') {
    return EXOTIC_MARBLE_PRODUCTS.map((item) => ({
      ...item,
      id: item.id || `exotic-${item.slug}`,
      stoneType: item.material || 'Exotic Marble',
      image: item.slabImage || item.image,
      roomImage: item.roomImage || '',
      kitchenImage: item.kitchenImage || '',
      isExoticCatalog: true
    }));
  }

  if (canonicalSlug === 'semi-precious-stones') {
    let idCounter = 1;
    return SEMI_PRECIOUS_SLUGS.flatMap((subSlug) => {
      const imgs = gemstoneImages[subSlug] || [];
      const prettyType =
        subSlug === 'gemstone'
          ? 'Gemstones'
          : subSlug === 'shellstone'
            ? 'Shellstones'
            : subSlug.charAt(0).toUpperCase() + subSlug.slice(1);
      return imgs.map((img, idx) => {
        const rawName = img.split('/').pop().replace(/\.[^/.]+$/, "");
        const displayName = formatStoneDisplayName(rawName, prettyType);
        const inferredColors = inferStoneColors(displayName, img);
        return {
          id: idCounter++,
          name: displayName || `${prettyType} ${idx + 1}`,
          stoneType: prettyType,
          image: img,
          color: inferredColors[0] || '',
          colorFamilies: inferredColors
        };
      });
    });
  }

  const images = canonicalSlug && gemstoneImages[canonicalSlug];

  if (images && images.length > 0) {
    return images.map((img, index) => {
      const rawName = img.split('/').pop().replace(/\.[^/.]+$/, "");
      const displayName = formatStoneDisplayName(rawName, categoryName);
      const inferredColors = inferStoneColors(displayName, img);

      return {
        id: index + 1,
        name: displayName || `${categoryName} ${index + 1}`,
        stoneType: categoryName,
        image: img,
        color: inferredColors[0] || '',
        colorFamilies: inferredColors
      };
    });
  }

  return Array.from({ length: 9 }).map((_, index) => {
    const stoneType = STONE_TYPES[index % STONE_TYPES.length];
    return {
      id: index + 1,
      name: `${stoneType} ${categoryName} ${index + 1}`,
      stoneType,
      image: `https://placehold.co/600x800/1a1a1a/d4af37?text=${encodeURIComponent(stoneType)}+${encodeURIComponent(categoryName)}`
    };
  });
};

const RoyalCollection = ({ showFilters = false }) => {
  const { collectionId } = useParams();
  const navigate = useNavigate();
  const gridItemsRef = useRef([]);
  const layoutTopRef = useRef(null);
  const { demands, addDemand, removeDemand } = useDemand();
  const [previewRoomMap, setPreviewRoomMap] = useState({});

  const rawSlug = collectionId ? collectionId.toLowerCase() : '';
  const canonicalSlug = COLLECTION_SLUG_ALIASES[rawSlug] || rawSlug;
  const isExoticMarblePage = canonicalSlug === 'exotic-marble';
  const knowledge = stoneKnowledge[canonicalSlug];

  const categoryName = collectionId ? collectionId.replace(/-/g, ' ').toUpperCase() : 'STONE';
  const displayTitle = formatTitleCase(collectionId || 'Exotic Stones');
  const products = useMemo(() => generateCollectionProducts(categoryName, collectionId), [categoryName, collectionId]);

  const knowledgeImages = useMemo(() => {
    if (canonicalSlug === 'semi-precious-stones') {
      return products.slice(0, 4).map((p) => p.image);
    }
    if (isExoticMarblePage) {
      return [
        '/exotic_marble_images/picasso-room.webp',
        '/exotic_marble_images/paonazzo-room.webp',
        '/exotic_marble_images/amazon-green-room.webp'
      ];
    }
    return gemstoneImages[canonicalSlug] || [];
  }, [canonicalSlug, isExoticMarblePage, products]);

  const [selectedStoneTypes, setSelectedStoneTypes] = useState([]);
  const [selectedColor, setSelectedColor] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const toggleStoneType = (type) => {
    setSelectedStoneTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setCurrentPage(1);
  };

  const availableColorFilters = useMemo(() => {
    const present = new Set();
    products.forEach((p) => {
      if (Array.isArray(p.colorFamilies)) {
        p.colorFamilies.forEach((c) => present.add(c));
      } else if (p.color) {
        present.add(p.color);
      }
    });
    if (present.size === 0) return [];
    return EXOTIC_COLOR_FILTERS.filter((c) => c.name === 'All' || present.has(c.name));
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (showFilters && selectedStoneTypes.length > 0) {
      list = list.filter((product) => selectedStoneTypes.includes(product.stoneType));
    }

    if (selectedColor !== 'All') {
      list = list.filter((p) =>
        (Array.isArray(p.colorFamilies) && p.colorFamilies.includes(selectedColor)) ||
        p.color === selectedColor
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p) => {
        const aliasMatch = Array.isArray(p.aliases) && p.aliases.some((a) => a.toLowerCase().includes(q));
        return (
          (p.name || '').toLowerCase().includes(q) ||
          (p.stoneType || '').toLowerCase().includes(q) ||
          (p.tagline || '').toLowerCase().includes(q) ||
          (p.color || '').toLowerCase().includes(q) ||
          (p.material || '').toLowerCase().includes(q) ||
          aliasMatch
        );
      });
    }

    return list;
  }, [products, showFilters, selectedStoneTypes, selectedColor, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    if (layoutTopRef.current) {
      layoutTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCartToggle = (e, product) => {
    e.stopPropagation();
    const isSaved = demands.some((d) => d.name === product.name);
    if (isSaved) {
      removeDemand(product.name);
    } else {
      addDemand({
        name: product.name,
        image: product.image,
        category: product.stoneType || categoryName,
        material: product.stoneType || categoryName
      });
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    setSelectedStoneTypes([]);
    setSelectedColor('All');
    setSearchQuery('');
    setPreviewRoomMap({});
    window.scrollTo(0, 0);
  }, [collectionId]);

  useEffect(() => {
    const items = gridItemsRef.current.slice(0, paginatedProducts.length);
    items.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            delay: index * 0.04,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              once: true
            }
          }
        );
      }
    });
  }, [safePage, filteredProducts.length, paginatedProducts.length, collectionId]);

  const handleCardClick = (product) => {
    if (isExoticMarblePage) {
      navigate(`/products/${encodeURIComponent(product.name)}`, { state: { product } });
      return;
    }
    navigate('/explore-luxury');
  };

  return (
    <div className="royal-collection-page page">
      <SEOHead
        pageKey="royalCollection"
        title={`${categoryName} Luxury Collection | Semi-Precious Stones & Stone Tops | KM Stonex Kishangarh`}
        description={COLLECTION_DESCRIPTIONS[canonicalSlug] || `Handcrafted luxury ${categoryName.toLowerCase()} slabs, tabletops, countertops, and backlit back panels from KM Stonex Kishangarh.`}
        keywords={`${categoryName.toLowerCase()}, ${categoryName.toLowerCase()} slabs, rare aura ${categoryName.toLowerCase()}, luxury stones Kishangarh, tabletops, countertops, back panels, mother of pearl shellstone, onyx, quartzite, exotic marble, KM Stonex`}
      />

      <section className="collection-header">
        <Link to="/explore-luxury" className="exotic-marble-back-link">
          &larr; Back to Explore Luxury
        </Link>
        <h1>THE {categoryName} COLLECTION</h1>
        <p>{COLLECTION_DESCRIPTIONS[canonicalSlug] || `Handcrafted luxury ${categoryName.toLowerCase()} surfaces designed for bespoke architectural interiors.`}</p>
      </section>

      <div className="royal-exotic-toolbar">
        <div className="royal-exotic-toolbar-top">
          <div className="royal-search-wrap">
            <svg
              className="royal-search-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={`Search ${displayTitle}...`}
              aria-label={`Search ${displayTitle}`}
              className="royal-exotic-search"
            />
            {searchQuery && (
              <button
                type="button"
                className="royal-search-clear"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
              >
                &times;
              </button>
            )}
          </div>

          <span className="royal-exotic-count">
            {filteredProducts.length} / {products.length} stones
          </span>
        </div>

        {availableColorFilters.length > 1 && (
          <div className="royal-exotic-chips" role="group" aria-label={`Filter ${displayTitle} by color`}>
            {availableColorFilters.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`royal-filter-chip ${selectedColor === c.name ? 'active' : ''}`}
                onClick={() => {
                  setSelectedColor(c.name);
                  setCurrentPage(1);
                }}
              >
                <span
                  className={`royal-color-dot ${c.isDark ? 'is-dark' : ''}`}
                  style={{ background: c.swatch }}
                  aria-hidden="true"
                />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <section className="collection-layout" ref={layoutTopRef}>
        {showFilters && (
          <aside className="collection-sidebar">
            <div className="filter-group">
              <h3>Stone Type</h3>
              {STONE_TYPES.map((type) => (
                <label key={type} className="custom-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedStoneTypes.includes(type)}
                    onChange={() => toggleStoneType(type)}
                  />
                  <span className="checkmark"></span>
                  {type}
                </label>
              ))}
            </div>
          </aside>
        )}

        <div className="collection-grid-container">
          <div className="collection-grid">
            {paginatedProducts.map((product, index) => {
              const inCart = demands.some((d) => d.name === product.name);
              const isPreviewing = Boolean(previewRoomMap[product.id]);
              const hasRealRoomPhoto = Boolean(product.roomImage);

              return (
                <div
                  key={product.id}
                  className={`collection-item ${isPreviewing ? 'show-room' : ''}`}
                  ref={(el) => { gridItemsRef.current[index] = el; }}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleCardClick(product)}
                >
                  <div className="item-image-container royal-hover-media">
                    {/* Primary Slab Image */}
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="royal-img-primary"
                    />

                    {/* Dynamic Implemented / Back-Panel View:
                        - Exotic Marbles: uses that exact stone's real unique roomImage
                        - Semi-Precious / Agate / Quartz / Jasper / Gemstone / Shellstone / Fossil / Onyx / Quartzite:
                          builds a dynamic backlit bookmatched feature wall directly from THAT stone's own texture (never a static yellow backdrop!) */}
                    {hasRealRoomPhoto ? (
                      <img
                        src={product.roomImage}
                        alt={`${product.name} implemented back panel view`}
                        loading="lazy"
                        decoding="async"
                        className="royal-img-secondary"
                      />
                    ) : (
                      <div className="royal-dynamic-wall" aria-hidden="true">
                        <div className="royal-wall-glow" style={{ backgroundImage: `url("${product.image}")` }} />
                        <div className="royal-wall-panel">
                          <div className="royal-wall-slab royal-wall-slab-left" style={{ backgroundImage: `url("${product.image}")` }} />
                          <div className="royal-wall-slab royal-wall-slab-right" style={{ backgroundImage: `url("${product.image}")` }} />
                        </div>
                        <div className="royal-wall-console" />
                        <span className="royal-wall-label">Backlit Wall Concept</span>
                      </div>
                    )}

                    <button
                      type="button"
                      className={`km-room-toggle-btn ${isPreviewing ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewRoomMap((prev) => ({ ...prev, [product.id]: !prev[product.id] }));
                      }}
                    >
                      {isPreviewing ? 'Slab View' : 'Room View'}
                    </button>

                    <div className="item-overlay">
                      <div className="item-details">
                        <h3>{product.name}</h3>
                        <button
                          type="button"
                          className={`btn-luxury-cart ${inCart ? 'in-cart' : ''}`}
                          onClick={(e) => handleCartToggle(e, product)}
                          title={inCart ? 'Remove from Quote Basket' : 'Add to Quote Basket'}
                          aria-label={inCart ? `Remove ${product.name} from quote` : `Add ${product.name} to quote`}
                        >
                          {inCart ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="9" cy="21" r="1" />
                              <circle cx="20" cy="21" r="1" />
                              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#ccc' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '16px' }}>No matching stones found.</p>
              <button
                type="button"
                className="royal-filter-chip active"
                onClick={() => {
                  setSelectedColor('All');
                  setSearchQuery('');
                  setSelectedStoneTypes([]);
                  setCurrentPage(1);
                }}
              >
                Reset Filters
              </button>
            </div>
          )}

          {filteredProducts.length > ITEMS_PER_PAGE && (
            <div className="collection-pagination" role="navigation" aria-label="Collection pagination">
              <button
                type="button"
                className="pagination-btn"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage === 1}
              >
                &larr; Previous
              </button>
              <div className="pagination-pages">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      className={`pagination-page-num ${pageNum === safePage ? 'active' : ''}`}
                      onClick={() => handlePageChange(pageNum)}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                className="pagination-btn"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage === totalPages}
              >
                Next &rarr;
              </button>
            </div>
          )}
        </div>
      </section>

      {knowledge && !showFilters && (
        <section className="stone-knowledge-section" style={{ marginTop: '50px' }}>
          {/* 1. Raw Material Importation & Geological Origins */}
          <div className="knowledge-block">
            <div className="knowledge-text">
              <h2>How Is {categoryName} Sourced &amp; Formed? Geological Origins</h2>
              {knowledge.importation && (
                <p style={{ marginBottom: '20px', color: '#e0c080', fontWeight: '400' }}>
                  {knowledge.importation}
                </p>
              )}
              <p>{knowledge.origins}</p>
            </div>
            <div className="knowledge-image" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
              <div className="raw-material-grid">
                {(knowledge.rawMaterialImages && knowledge.rawMaterialImages.length > 0 ? knowledge.rawMaterialImages : [
                  { src: knowledgeImages[0] || 'https://placehold.co/600x400/1a1a1a/d4af37?text=Origins', label: 'Imported Slab Specimen' }
                ]).map((raw, idx) => (
                  <div key={idx} className="raw-material-card">
                    <img src={raw.src} alt={raw.label || `${categoryName} Raw Material`} loading="lazy" decoding="async" />
                    <div className="raw-material-badge">{raw.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="knowledge-block reverse">
            <div className="knowledge-text">
              <h2>Architectural Benefits &amp; Properties</h2>
              <p>{knowledge.whyUsed}</p>
            </div>
            <div className="knowledge-image">
              <img src={knowledgeImages[1] || knowledgeImages[0] || 'https://placehold.co/600x400/1a1a1a/d4af37?text=Why+Used'} alt="Architectural Benefits" loading="lazy" decoding="async" />
            </div>
          </div>

          <div className="knowledge-block">
            <div className="knowledge-text">
              <h2>Luxury Interior Design Applications</h2>
              <p>{knowledge.whereUsed}</p>
            </div>
            <div className="knowledge-image">
              <img src={knowledgeImages[2] || knowledgeImages[0] || 'https://placehold.co/600x400/1a1a1a/d4af37?text=Where+Used'} alt="Interior Design Applications" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>
      )}

      <CategorySEOBlock
        dark={true}
        tag="Custom Fabricated in Kishangarh"
        title={`Order Custom ${categoryName} Back Panels, Tabletops & Countertops`}
        intro={`Every ${categoryName.toLowerCase()} lot can be custom-sized at our Kishangarh outlet for seamless luxury residential and hospitality installations across India.`}
        cards={[
          {
            heading: 'Backlit Feature & Mandir Back Panels',
            text: `Order calibrated backlit ${categoryName.toLowerCase()} panels engineered for uniform warm LED glow behind TV walls, hotel receptions, or sacred puja mandir niches.`,
            link: '/explore-luxury/application/back-panel',
            linkLabel: 'See All Back Panels'
          },
          {
            heading: 'Dining Tabletops, Vanity & Bar Countertops',
            text: `Protectively sealed and honeycomb-reinforced where needed for grand dining tabletops, center tables, and jewel-toned powder-room countertops.`,
            link: '/explore-luxury/application/table-top',
            linkLabel: 'Explore Tabletops'
          },
          {
            heading: 'Mother of Pearl & Gemstone Finishes',
            text: `Pair ${categoryName.toLowerCase()} surfaces with shimmering Mother of Pearl shellstone, sculpted wash basins, or book-matched Italian marble and good granites.`,
            link: '/get-quote',
            linkLabel: 'Request Custom Sizing'
          }
        ]}
      />
    </div>
  );
};

export default RoyalCollection;
