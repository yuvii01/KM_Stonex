import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/RoyalCollection.css';
import SEOHead from '../components/SEOHead';
import CategorySEOBlock from '../components/CategorySEOBlock';
import { stoneKnowledge } from '../stoneKnowledge';
import { useDemand } from '../context/DemandContext';

gsap.registerPlugin(ScrollTrigger);

import { gemstoneImages } from '../gemstoneImages';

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
  let formatted = rawName
    .replace(/[-_]/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/(quartzite|agate|quartz(?!ite)|jasper|fossil|stone|calcite|aventurine|fluorite|sodalite|obsidian|wood)/gi, ' $1')
    .replace(/\s+/g, ' ')
    .trim();
  return formatted.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
};

const COLLECTION_SLUG_ALIASES = {
  gemstones: 'gemstone',
  shellstones: 'shellstone'
};

const SEMI_PRECIOUS_SLUGS = ['agate', 'quartz', 'gemstone', 'shellstone', 'fossil', 'jasper'];

const COLLECTION_DESCRIPTIONS = {
  'exotic-marble': "Imported rare Italian and international exotic marbles curated in Kishangarh—book-matched Portoro, Statuario, Calacatta Gold, and sculptural natural art slabs.",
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
        return {
          id: idCounter++,
          name: displayName || `${prettyType} ${idx + 1}`,
          stoneType: prettyType,
          image: img
        };
      });
    });
  }

  const images = canonicalSlug && gemstoneImages[canonicalSlug];

  if (images && images.length > 0) {
    return images.map((img, index) => {
      const rawName = img.split('/').pop().replace(/\.[^/.]+$/, "");
      const displayName = formatStoneDisplayName(rawName, categoryName);

      return {
        id: index + 1,
        name: displayName || `${categoryName} ${index + 1}`,
        stoneType: categoryName,
        image: img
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

const IMPLEMENTATION_PREVIEW_MAP = {
  'exotic-marble': '/exotic_marble_images/picasso-room.webp',
  'semi-precious-stones': '/applications/luxury-back-panel.jpg',
  'agate': '/applications/luxury-back-panel.jpg',
  'quartz': '/applications/kitchens-countertops.jpg',
  'quartzite': '/applications/feature-walls.jpg',
  'onyx': '/applications/luxury-back-panel.jpg',
  'gemstone': '/applications/luxury-table-top.jpg',
  'shellstone': '/applications/luxury-wash-basin.jpg',
  'fossil': '/applications/luxury-table-top.jpg',
  'jasper': '/applications/luxury-back-panel.jpg',
  'back-panel': '/applications/luxury-back-panel.jpg',
  'table-top': '/applications/luxury-table-top.jpg',
  'counter-tops': '/applications/kitchens-countertops.jpg',
  'wash-basin': '/applications/luxury-wash-basin.jpg'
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
  const knowledge = stoneKnowledge[canonicalSlug];

  const categoryName = collectionId ? collectionId.replace(/-/g, ' ').toUpperCase() : 'STONE';
  const products = React.useMemo(() => generateCollectionProducts(categoryName, collectionId), [categoryName, collectionId]);

  const knowledgeImages = React.useMemo(() => {
    if (canonicalSlug === 'semi-precious-stones') {
      return products.slice(0, 4).map((p) => p.image);
    }
    return gemstoneImages[canonicalSlug] || [];
  }, [canonicalSlug, products]);

  const [selectedStoneTypes, setSelectedStoneTypes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Filter handlers
  const toggleStoneType = (type) => {
    setSelectedStoneTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
    setCurrentPage(1);
  };

  const filteredProducts = showFilters ? products.filter(product => {
    return selectedStoneTypes.length === 0 || selectedStoneTypes.includes(product.stoneType);
  }) : products;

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
    window.scrollTo(0, 0);
  }, [collectionId]);

  useEffect(() => {
    gridItemsRef.current = gridItemsRef.current.slice(0, paginatedProducts.length);
    gridItemsRef.current.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            delay: index * 0.05,
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });
  }, [safePage, filteredProducts.length, collectionId]);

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


      <section className="collection-layout" ref={layoutTopRef}>
        {showFilters && (
          <aside className="collection-sidebar">
            <div className="filter-group">
              <h3>Stone Type</h3>
              {STONE_TYPES.map(type => (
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
              const implPreview = IMPLEMENTATION_PREVIEW_MAP[canonicalSlug] || '/applications/luxury-back-panel.jpg';
              return (
                <div
                  key={product.id}
                  className={`collection-item ${isPreviewing ? 'show-room' : ''}`}
                  ref={el => gridItemsRef.current[index] = el}
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate('/explore-luxury')}
                >
                  <div className="item-image-container royal-hover-media">
                    <img src={product.image} alt={product.name} loading="lazy" decoding="async" className="royal-img-primary" />
                    <img src={implPreview} alt={`${product.name} implemented view`} loading="lazy" decoding="async" className="royal-img-secondary" />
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
        intro={`Every ${categoryName.toLowerCase()} lot can be custom-sized at our Kishangarh's outlet for seamless luxury residential and hospitality installations across India.`}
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
            heading: 'Mother of Pearl Pearls & Gemstone Finishes',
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
