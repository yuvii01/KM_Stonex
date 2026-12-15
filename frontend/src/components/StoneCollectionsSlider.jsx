import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/StoneCollectionsSlider.css';

const COLLECTION_TABS = [
  {
    id: 'italian-marble',
    label: 'Italian Marble',
    initialIndex: 2,
    items: [
      {
        name: 'Calacatta',
        image: '/quartz_images/Calacatta_Classic.jpg',
        path: '/category/marble?type=imported',
        alt: 'Calacatta Italian marble slab by KM Stonex',
      },
      {
        name: 'Michelangelo',
        image: '/marble/pink.png',
        path: '/category/marble?type=imported',
        alt: 'Michelangelo Italian marble slab with warm gold veining',
      },
      {
        name: 'Carrara',
        image: '/quartz_images/Bianco_Carrara.jpg',
        path: '/category/marble?type=imported',
        alt: 'Carrara white Italian marble slab by KM Stonex',
      },
      {
        name: 'Nero Marquina',
        image: '/quartz_images/Nero_Marquina.jpg',
        path: '/category/marble?type=imported',
        alt: 'Nero Marquina black marble slab with white veining',
      },
      {
        name: 'Statuario',
        image: '/indian_marble_images/Indian statuario marble.png',
        path: '/category/marble?type=statuario',
        alt: 'Statuario white architectural marble slab',
      },
    ],
  },
  {
    id: 'granites-by-color',
    label: 'Granites by Color',
    initialIndex: 2,
    items: [
      {
        name: 'Black Granite',
        image: '/home_prod/black.png',
        path: '/category/granite?category=Black',
        alt: 'Black Granite slab by KM Stonex',
      },
      {
        name: 'White Granite',
        image: '/home_prod/white.png',
        path: '/category/granite?category=White',
        alt: 'White Granite slab by KM Stonex',
      },
      {
        name: 'Gold Granite',
        image: '/home_prod/gold.png',
        path: '/category/granite?category=Gold',
        alt: 'Gold Granite slab by KM Stonex',
      },
      {
        name: 'Blue Granite',
        image: '/home_prod/blue.png',
        path: '/category/granite?category=Blue',
        alt: 'Blue Granite slab by KM Stonex',
      },
      {
        name: 'Brown Granite',
        image: '/home_prod/brown.png',
        path: '/category/granite?category=Brown',
        alt: 'Brown Granite slab by KM Stonex',
      },
      {
        name: 'Red Granite',
        image: '/home_prod/red.png',
        path: '/category/granite?category=Red',
        alt: 'Red Granite slab by KM Stonex',
      },
      {
        name: 'Grey Granite',
        image: '/granite_images/Donna Grey Granite.webp',
        path: '/category/granite?category=Grey',
        alt: 'Grey Granite slab by KM Stonex',
      },
      {
        name: 'Green Granite',
        image: '/home_prod/green.png',
        path: '/category/granite?category=Green',
        alt: 'Green Granite slab by KM Stonex',
      },
      {
        name: 'Yellow Granite',
        image: '/granite_images/Crystal Yellow Granite.webp',
        path: '/category/granite?category=Yellow',
        alt: 'Yellow Granite slab by KM Stonex',
      },
      {
        name: 'Pink Granite',
        image: '/granite_images/Chima Pink Granite.webp',
        path: '/category/granite?category=Pink',
        alt: 'Pink Granite slab by KM Stonex',
      },
      {
        name: 'Cream Granite',
        image: '/granite_images/Bahama Ivory Granite.webp',
        path: '/category/granite?category=Cream',
        alt: 'Cream Granite slab by KM Stonex',
      },
      {
        name: 'Multicolor Granite',
        image: '/granite_images/Classic Paradiso Granite.webp',
        path: '/category/granite?category=Multicolor',
        alt: 'Multicolor Granite slab by KM Stonex',
      },
    ],
  },
  {
    id: 'marbles-by-color',
    label: 'Marbles by Color',
    initialIndex: 2,
    items: [
      {
        name: 'White Marble',
        image: '/marble/white.png',
        path: '/category/marble?category=White',
        alt: 'White Marble slab by KM Stonex',
      },
      {
        name: 'Beige Marble',
        image: '/marble/beige.png',
        path: '/category/marble?category=Beige',
        alt: 'Beige Marble slab by KM Stonex',
      },
      {
        name: 'Black Marble',
        image: '/marble/black.png',
        path: '/category/marble?category=Black',
        alt: 'Black Marble slab by KM Stonex',
      },
      {
        name: 'Brown Marble',
        image: '/marble/brown.png',
        path: '/category/marble?category=Brown',
        alt: 'Brown Marble slab by KM Stonex',
      },
      {
        name: 'Green Marble',
        image: '/marble/green.png',
        path: '/category/marble?category=Green',
        alt: 'Green Marble slab by KM Stonex',
      },
      {
        name: 'Yellow Marble',
        image: '/marble/yellow.png',
        path: '/category/marble?category=Yellow',
        alt: 'Yellow Marble slab by KM Stonex',
      },
    ],
  },
  {
    id: 'marble-by-space',
    label: 'Marble by Space',
    initialIndex: 2,
    items: [
      {
        name: 'Staircase and Lift Lobby Marble',
        image: '/applications/staircases.jpg',
        path: '/applications/staircases',
        alt: 'Staircase and Lift Lobby Marble application by KM Stonex',
      },
      {
        name: 'Living Room and Main Hall Marble',
        image: '/applications/flooring.jpg',
        path: '/applications/mandir-luxury-interiors',
        alt: 'Living Room and Main Hall Marble application by KM Stonex',
      },
      {
        name: 'Bathroom and Vanity Marble',
        image: '/applications/bathrooms-vanity.jpg',
        path: '/applications/bathrooms-vanity',
        alt: 'Bathroom and Vanity Marble application by KM Stonex',
      },
      {
        name: 'Kitchen and Countertop Marble',
        image: '/applications/kitchens-countertops.jpg',
        path: '/applications/kitchens-countertops',
        alt: 'Kitchen and Countertop Marble application by KM Stonex',
      },
      {
        name: 'Flooring Marble',
        image: '/collections/flooring-marble.jpg',
        path: '/applications/flooring',
        alt: 'Bookmatched Flooring Marble application by KM Stonex',
      },
      {
        name: 'Wall Cladding and Feature Wall',
        image: '/applications/feature-walls.jpg',
        path: '/applications/feature-walls-bookmatch',
        alt: 'Wall Cladding and Feature Wall marble application by KM Stonex',
      },
    ],
  },
  {
    id: 'luxury-stones',
    label: 'Luxury Stones',
    initialIndex: 2,
    items: [
      {
        name: 'Semi-Precious Stone',
        image: '/gemstones/agate/indianblueagate.jpg',
        path: '/explore-luxury',
        alt: 'Semi-Precious Stone luxury slab by KM Stonex',
      },
      {
        name: 'Quartz',
        image: '/quartz_images/Calacatta_Classic.jpg',
        path: '/explore-luxury/stone/quartz',
        alt: 'Quartz luxury surface slab by KM Stonex',
      },
      {
        name: 'Exotic Marble',
        image: '/collections/exotic-marble.jpg',
        path: '/explore-luxury/stone/exotic-marble',
        alt: 'Exotic Marble luxury bookmatch slab by KM Stonex',
      },
      {
        name: 'Quartzite',
        image: '/collections/quartzite.jpg',
        path: '/explore-luxury/stone/quartzite',
        alt: 'Natural Quartzite architectural stone slab by KM Stonex',
      },
      {
        name: 'Onyx Marble',
        image: '/onyx_images/Honey_Onyx.png',
        path: '/explore-luxury/stone/onyx',
        alt: 'Translucent Onyx Marble slab by KM Stonex',
      },
      {
        name: 'Travertine Stone',
        image: '/collections/travertine-stone.jpg',
        path: '/category/other-natural-stones?type=travertine',
        alt: 'Roman Vein-Cut Travertine Stone slab by KM Stonex',
      },
    ],
  },
];

const VISIBLE_SLOT_OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
const SWIPE_THRESHOLD_PX = 42;

function modIndex(value, length) {
  return ((value % length) + length) % length;
}

function getOffsetClass(offset) {
  if (offset <= -3) return 'is-offset-far-left';
  if (offset >= 3) return 'is-offset-far-right';
  return `is-offset-${offset}`;
}

export default function StoneCollectionsSlider() {
  const navigate = useNavigate();
  const [activeTabId, setActiveTabId] = useState(COLLECTION_TABS[0].id);
  const [virtualIndex, setVirtualIndex] = useState(COLLECTION_TABS[0].initialIndex);

  const dragStartXRef = useRef(null);
  const didDragRef = useRef(false);

  const activeTab = useMemo(
    () => COLLECTION_TABS.find((tab) => tab.id === activeTabId) || COLLECTION_TABS[0],
    [activeTabId]
  );

  const items = activeTab.items;
  const activeItem = items[modIndex(virtualIndex, items.length)];

  const handleTabSelect = (tab) => {
    setActiveTabId(tab.id);
    setVirtualIndex(tab.initialIndex);
  };

  const stepBy = (delta) => {
    setVirtualIndex((prev) => prev + delta);
  };

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragStartXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (dragStartXRef.current === null) return;
    if (Math.abs(e.clientX - dragStartXRef.current) > 8) {
      didDragRef.current = true;
    }
  };

  const handlePointerUp = (e) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      stepBy(deltaX < 0 ? 1 : -1);
    }
  };

  const handleSlideClick = (offset, item) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (offset === 0) {
      navigate(item.path);
    } else {
      stepBy(offset);
    }
  };

  return (
    <section
      id="collections"
      className="km-collections-section"
      aria-labelledby="km-collections-heading"
    >
      <div className="km-collections-inner">
        <header className="km-collections-header">
          <span className="km-collections-eyebrow">STONE COLLECTIONS</span>
          <h2 id="km-collections-heading" className="km-collections-title gsap-heading-animated">
            Introduce Our Collections
          </h2>
        </header>

        <div className="km-collections-tabs" role="tablist" aria-label="Stone collection categories">
          {COLLECTION_TABS.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`km-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls="km-collections-tabpanel"
                className={`km-collection-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => handleTabSelect(tab)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id="km-collections-tabpanel"
          role="tabpanel"
          aria-labelledby={`km-tab-${activeTab.id}`}
          className="km-collections-stage"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartXRef.current = null;
          }}
        >
          <button
            type="button"
            className="km-collections-nav-btn km-collections-nav-prev"
            aria-label={`Previous in ${activeTab.label}`}
            onClick={() => stepBy(-1)}
          >
            &#8249;
          </button>

          <div className="km-collections-track">
            {VISIBLE_SLOT_OFFSETS.map((offset) => {
              const absPos = virtualIndex + offset;
              const item = items[modIndex(absPos, items.length)];
              const isHiddenEdge = Math.abs(offset) >= 3;
              const isCenter = offset === 0;

              return (
                <button
                  key={`${activeTab.id}-${absPos}`}
                  type="button"
                  tabIndex={isHiddenEdge ? -1 : 0}
                  aria-hidden={isHiddenEdge || undefined}
                  aria-label={isCenter ? `Open ${item.name}` : `Focus ${item.name}`}
                  className={`km-collection-slide ${getOffsetClass(offset)}`}
                  onClick={() => handleSlideClick(offset, item)}
                >
                  <div className="km-collection-card-box">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="km-collection-card-img"
                      draggable={false}
                      loading="eager"
                    />
                  </div>
                  <span className="km-collection-caption">{item.name}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="km-collections-nav-btn km-collections-nav-next"
            aria-label={`Next in ${activeTab.label}`}
            onClick={() => stepBy(1)}
          >
            &#8250;
          </button>
        </div>

        <div className="km-collections-footer">
          <button
            type="button"
            className="km-collections-explore-link"
            onClick={() => navigate(activeItem.path)}
          >
            Explore {activeItem.name} <span aria-hidden="true">&#8594;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
