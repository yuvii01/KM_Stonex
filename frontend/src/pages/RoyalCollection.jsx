import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/RoyalCollection.css';
import SEOHead from '../components/SEOHead';
import { stoneKnowledge } from '../stoneKnowledge';

gsap.registerPlugin(ScrollTrigger);

import { gemstoneImages } from '../gemstoneImages';

export const STONE_NAME_MAP = {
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

export const formatStoneDisplayName = (rawName, categoryName) => {
  if (!rawName) return categoryName || 'Natural Stone';
  const cleanKey = rawName.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (STONE_NAME_MAP[cleanKey]) {
    return STONE_NAME_MAP[cleanKey];
  }
  let formatted = rawName
    .replace(/[-_]/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/(agate|quartz|jasper|fossil|stone|calcite|aventurine|fluorite|sodalite|obsidian|wood)/gi, ' $1')
    .replace(/\s+/g, ' ')
    .trim();
  return formatted.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
};

const COLLECTION_DESCRIPTIONS = {
  'table-top': "Handcrafted luxury semi-precious stone table tops, custom-designed as opulent centerpieces for bespoke dining and living spaces.",
  'wash-basin': "Artisanal sculpted gemstone wash basins combining rare natural minerals with sophisticated architectural elegance.",
  'back-panel': "Luminous backlit semi-precious stone back panels engineered for breathtaking ambient feature walls and luxury bar cladding.",
  'agate': "Mesmerizing semi-precious natural agate slabs with translucent concentric banding for luxury backlit architectural applications.",
  'quartz': "Resilient crystalline quartz surfaces blending ethereal beauty with enduring scratch and heat resistance.",
  'gemstone': "Rare specimen-grade gemstone slabs including Malachite and Lapis Lazuli, hand-assembled for elite luxury interiors.",
  'shellstone': "Pearlescent organic shellstone surfaces infused with coastal marine treasures for refined luxury design.",
  'fossil': "Authentic prehistoric fossil stone surfaces preserving deep geological history in museum-grade architectural slabs.",
  'jasper': "Rich, dense natural jasper stone slabs showcasing bold organic veining and deep grounding warmth."
};

// Dummy products to populate the collection
const STONE_TYPES = ["Agate", "Quartz", "Gemstone", "Shellstone", "Fossil", "Jasper"];

const generateDummyProducts = (categoryName, collectionId) => {
  const images = collectionId && gemstoneImages[collectionId.toLowerCase()];

  if (images && images.length > 0) {
    return images.map((img, index) => {
      const isTranslucent = Math.random() > 0.5;
      const rawName = img.split('/').pop().replace(/\.[^/.]+$/, "");
      const displayName = formatStoneDisplayName(rawName, categoryName);

      return {
        id: index + 1,
        name: displayName || `${categoryName} ${index + 1}`,
        stoneType: categoryName,
        isTranslucent: isTranslucent,
        image: img
      };
    });
  }

  return Array.from({ length: 12 }).map((_, index) => {
    const stoneType = STONE_TYPES[index % STONE_TYPES.length];
    const isTranslucent = Math.random() > 0.5;
    return {
      id: index + 1,
      name: `${stoneType} ${categoryName} ${index + 1}`,
      stoneType: stoneType,
      isTranslucent: isTranslucent,
      image: `https://placehold.co/600x800/1a1a1a/d4af37?text=${stoneType}+${categoryName}`
    };
  });
};

const RoyalCollection = ({ showFilters = false }) => {
  const { collectionId } = useParams();
  const gridItemsRef = useRef([]);

  const collectionIdLower = collectionId ? collectionId.toLowerCase() : '';
  const knowledge = stoneKnowledge[collectionIdLower];
  const knowledgeImages = gemstoneImages[collectionIdLower] || [];

  const categoryName = collectionId ? collectionId.replace(/-/g, ' ').toUpperCase() : 'STONE';
  // Use useMemo to avoid re-generating products on every render which breaks images
  const products = React.useMemo(() => generateDummyProducts(categoryName, collectionId), [categoryName, collectionId]);

  const [selectedStoneTypes, setSelectedStoneTypes] = useState([]);
  const [selectedBacklight, setSelectedBacklight] = useState([]);

  // Filter handlers
  const toggleStoneType = (type) => {
    setSelectedStoneTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleBacklight = (value) => {
    setSelectedBacklight(prev =>
      prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
    );
  };

  const filteredProducts = showFilters ? products.filter(product => {
    const matchStone = selectedStoneTypes.length === 0 || selectedStoneTypes.includes(product.stoneType);
    const backlightValue = product.isTranslucent ? 'Translucent' : 'Non-Translucent';
    const matchBacklight = selectedBacklight.length === 0 || selectedBacklight.includes(backlightValue);
    return matchStone && matchBacklight;
  }) : products;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [collectionId]);

  useEffect(() => {
    // Re-trigger animation when filteredProducts change
    gridItemsRef.current = gridItemsRef.current.slice(0, filteredProducts.length);
    gridItemsRef.current.forEach((el, index) => {
      if (el) {
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            delay: index * 0.05, // Faster stagger when filtering
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });
  }, [filteredProducts]);

  return (
    <div className="royal-collection-page page">
      <SEOHead
        pageKey="royalCollection"
        title={`${categoryName} Collection | Royal Gem Surfaces`}
        description={COLLECTION_DESCRIPTIONS[collectionIdLower] || `Handcrafted semi-precious ${categoryName.toLowerCase()} surfaces designed for bespoke luxury interior architecture.`}
        keywords={`${categoryName.toLowerCase()} collection, ${categoryName.toLowerCase()} slabs, semi precious ${categoryName.toLowerCase()}, luxury surfaces Kishangarh, Royal Gem Surfaces`}
      />

      <section className="collection-header">
        <h1>THE {categoryName} COLLECTION</h1>
        <p>{COLLECTION_DESCRIPTIONS[collectionIdLower] || `Handcrafted semi-precious ${categoryName.toLowerCase()} surfaces designed for bespoke luxury interior architecture.`}</p>
      </section>


      <section className="collection-layout">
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
            <div className="filter-group">
              <h3>Back Light</h3>
              <label className="custom-checkbox">
                <input
                  type="checkbox"
                  checked={selectedBacklight.includes('Translucent')}
                  onChange={() => toggleBacklight('Translucent')}
                />
                <span className="checkmark"></span>
                Translucent <span className="helper-text">(allows light to pass)</span>
              </label>
              <label className="custom-checkbox">
                <input
                  type="checkbox"
                  checked={selectedBacklight.includes('Non-Translucent')}
                  onChange={() => toggleBacklight('Non-Translucent')}
                />
                <span className="checkmark"></span>
                Non-Translucent <span className="helper-text">(does not allow light to pass)</span>
              </label>
            </div>
          </aside>
        )}

        <div className="collection-grid-container">
          <div className="collection-grid">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="collection-item"
                ref={el => gridItemsRef.current[index] = el}
              >
                <div className="item-image-container">
                  <img src={product.image} alt={product.name} />
                  <div className="item-overlay">
                    <div className="item-details">
                      <h3>{product.name}</h3>
                      {/* <button className="btn-view-details">View Details</button> */}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
                    <img src={raw.src} alt={raw.label || `${categoryName} Raw Material`} />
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
              <img src={knowledgeImages[1] || knowledgeImages[0] || 'https://placehold.co/600x400/1a1a1a/d4af37?text=Why+Used'} alt="Architectural Benefits" />
            </div>
          </div>

          <div className="knowledge-block">
            <div className="knowledge-text">
              <h2>Luxury Interior Design Applications</h2>
              <p>{knowledge.whereUsed}</p>
            </div>
            <div className="knowledge-image">
              <img src={knowledgeImages[2] || knowledgeImages[0] || 'https://placehold.co/600x400/1a1a1a/d4af37?text=Where+Used'} alt="Interior Design Applications" />
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default RoyalCollection;
