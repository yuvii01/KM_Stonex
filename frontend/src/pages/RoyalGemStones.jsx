import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactSlick from 'react-slick';
const Slider = ReactSlick.default || ReactSlick;
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/RoyalGemStones.css';
import SEOHead from '../components/SEOHead';
import CategorySEOBlock from '../components/CategorySEOBlock';
import { gemstoneImages } from '../gemstoneImages';
import { EXOTIC_MARBLE_PRODUCTS } from '../utils/constants';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

gsap.registerPlugin(ScrollTrigger);

const PRELOADER_WORDS = ['Rare', 'Aura', 'Collection'];
const PRELOADER_TEXT = PRELOADER_WORDS.join(' ');
const PRELOADER_APPLICATIONS = ['Back Panel', 'Table Top', 'Counter Tops', 'Wash Basin'];
const PRELOADER_WORD_ENTRIES = PRELOADER_WORDS.reduce((acc, word, wIdx) => {
  const startIdx = wIdx === 0 ? 0 : acc[wIdx - 1].endIdx + 1;
  acc.push({
    word,
    chars: word.split(''),
    startIdx,
    endIdx: startIdx + word.length,
    hasTrailingSpace: wIdx < PRELOADER_WORDS.length - 1,
  });
  return acc;
}, []);

const RoyalGemStones = () => {
  const [loading, setLoading] = useState(true);
  const [typedCount, setTypedCount] = useState(0);
  const stoneRowsRef = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    let intervalId;
    const startDelay = setTimeout(() => {
      intervalId = setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= PRELOADER_TEXT.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 48);
    }, 180);

    // Dismiss the luxury preloader cleanly after 2 seconds
    const doneTimer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => {
      clearTimeout(startDelay);
      clearTimeout(doneTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  const carouselItems = [
    {
      subtitle: "Back Panel",
      title: "WHISPERS OF SOPHISTICATION",
      slug: "back-panel",
      image: "/applications/luxury-back-panel.jpg"
    },
    {
      subtitle: "Table Top",
      title: "CENTERPIECE OF LUXURY",
      slug: "table-top",
      image: "/applications/luxury-table-top.jpg"
    },
    {
      subtitle: "Counter Tops",
      title: "SCULPTURAL KITCHEN & BAR SURFACES",
      slug: "counter-tops",
      image: "/applications/kitchens-countertops.jpg"
    },
    {
      subtitle: "Wash Basin",
      title: "SCULPTED SANCTUARY OF ELEGANCE",
      slug: "wash-basin",
      image: "/applications/luxury-wash-basin.jpg"
    }
  ];

  const luxuryPillars = [
    {
      name: "Semi-Precious Stones",
      subtitle: "Rare Aura Collection",
      description: "Translucent Agate, Crystal Quartz, Rare Gemstones, Mother of Pearl Shellstone, Fossil & Jasper slabs.",
      image: "/gemstones/gemstone/sodaliteblue.jpg",
      slug: "semi-precious-stones"
    },
    {
      name: "Exotic Marble",
      subtitle: "Book-Matched Masterpieces",
      description: "Sculptural Italian & imported marbles celebrated for dramatic veining, mirror sheen & timeless grandeur.",
      image: "/collections/exotic-marble.jpg",
      slug: "exotic-marble"
    },
    {
      name: "Quartzite",
      subtitle: "Enduring Mineral Brilliance",
      description: "High-density natural quartzites uniting luminous crystalline movement with extraordinary durability.",
      image: "/collections/quartzite.jpg",
      slug: "quartzite"
    },
    {
      name: "Onyx",
      subtitle: "Luminous Backlit Veining",
      description: "Ethereal translucent onyx layers crafted to illuminate luxury bars, mandirs, and statement walls.",
      image: "/collections/onyx-marble-type.jpg",
      slug: "onyx"
    }
  ];

  const stoneCategories = [
    {
      name: "EXOTIC MARBLE",
      slug: "exotic-marble",
      description: "Imported rare Italian and international exotic marbles, quartzites, and onyx slabs including Picasso, Paonazzo (Pavonazzo), Amazon Green, Gold Patagonia, and Michelangelo.",
      images: [
        '/exotic_marble_images/picasso-room.webp',
        '/exotic_marble_images/paonazzo-room.webp',
        '/exotic_marble_images/amazon-green-room.webp',
        '/exotic_marble_images/gold-patagonia-room.webp',
        '/exotic_marble_images/azul-bahia-room.webp',
        ...EXOTIC_MARBLE_PRODUCTS.slice(0, 3).map((p) => p.slabImage).filter(Boolean)
      ]
    },
    {
      name: "AGATE",
      slug: "agate",
      description: "Translucent semi-precious agate slabs featuring mesmerizing concentric banding, ideal for opulent backlit walls and luxury countertops.",
      images: gemstoneImages['agate'] || []
    },
    {
      name: "QUARTZ",
      slug: "quartz",
      description: "Resilient natural and engineered quartz slabs blending luminous clarity with high-performance scratch and heat resistance.",
      images: gemstoneImages['quartz'] || []
    },
    {
      name: "QUARTZITE",
      slug: "quartzite",
      description: "Forged under intense tectonic pressure, exotic quartzites deliver rare crystalline hues and dramatic movement with diamond-hard structural durability.",
      images: gemstoneImages['quartzite'] || []
    },
    {
      name: "ONYX",
      slug: "onyx",
      description: "Translucent onyx celebrates subterranean mineral strata—honeyed amber, emerald, and glacier blues designed for glowing backlit architectural surfaces.",
      images: gemstoneImages['onyx'] || []
    },
    {
      name: "GEMSTONES",
      slug: "gemstone",
      description: "Exquisite rare minerals including Malachite, Lapis Lazuli, and Tiger's Eye, hand-assembled into ultra-luxury architectural surfaces.",
      images: gemstoneImages['gemstone'] || []
    },
    {
      name: "SHELLSTONES",
      slug: "shellstone",
      description: "Organic pearlescent luxury surfaces crafted from genuine White, Golden & Black Mother of Pearl and ocean shells — ideal for serene pearl wall back panels, furniture inlays & vanity countertops.",
      images: gemstoneImages['shellstone'] || []
    },
    {
      name: "FOSSIL",
      slug: "fossil",
      description: "Authentic prehistoric fossil stone slabs preserving ancient marine life in dramatic, museum-grade architectural centerpieces.",
      images: gemstoneImages['fossil'] || []
    },
    {
      name: "JASPER",
      slug: "jasper",
      description: "Dense, earthy chalcedony slabs showcasing rich natural pigmentation and complex mineral patterns for grounding luxury interiors.",
      images: gemstoneImages['jasper'] || []
    }
  ];

  const stoneSliderSettings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: false,
    arrows: false,
    swipeToSlide: true,
    touchThreshold: 100,
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    fade: true,
    arrows: false,
    swipeToSlide: true,
    touchThreshold: 100,
  };

  useEffect(() => {
    if (!loading) {
      // Stone Rows Animation on scroll
      stoneRowsRef.current.forEach((el, index) => {
        if (el) {
          gsap.fromTo(el,
            { opacity: 0, y: 80 },
            {
              opacity: 1,
              y: 0,
              duration: 1.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });
    }
  }, [loading]);

  return (
    <div className="royal-page page">
      <SEOHead pageKey="royal" />

      {/* Fullscreen Preloader */}
      <div className={`royal-preloader ${!loading ? 'hidden' : ''}`} aria-live="polite">
        <div className="royal-preloader-glow" aria-hidden="true" />
        <div className="royal-preloader-content">
          <div className="preloader-brand-title">KM Stonex</div>
          <div className="preloader-divider" aria-hidden="true" />
          <div className="preloader-firm-badge">Explore Luxury</div>
          <div className="preloader-live-writer" aria-label={PRELOADER_TEXT}>
            {PRELOADER_WORD_ENTRIES.map((entry, wIdx) => (
              <span key={wIdx} className="preloader-word">
                {entry.chars.map((char, cIdx) => {
                  const isVisible = entry.startIdx + cIdx < typedCount;
                  return (
                    <span
                      key={cIdx}
                      className={`preloader-char ${isVisible ? 'written' : 'pending'}`}
                    >
                      {char}
                    </span>
                  );
                })}
                {entry.hasTrailingSpace && (
                  <span
                    className={`preloader-space ${entry.endIdx < typedCount ? 'written' : 'pending'}`}
                  >
                    {'\u00A0'}
                  </span>
                )}
              </span>
            ))}
            <span
              className={`preloader-cursor ${typedCount >= PRELOADER_TEXT.length ? 'complete' : ''}`}
              aria-hidden="true"
            />
          </div>
          <div className="preloader-apps-row">
            {PRELOADER_APPLICATIONS.map((appLabel) => (
              <span key={appLabel} className="preloader-app-chip">{appLabel}</span>
            ))}
          </div>
          <div className="preloader-progress-track" aria-hidden="true">
            <div className="preloader-progress-bar" />
          </div>
        </div>
      </div>

      {/* Large Carousel */}
      <section className="royal-carousel-section">
        <Slider {...sliderSettings}>
          {carouselItems.map((item, index) => (
            <div key={index}>
              <div
                className="royal-slide"
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <div className="royal-slide-overlay"></div>
                <div className="royal-slide-content">
                  <p style={{ color: '#ccc', marginBottom: '15px', letterSpacing: '4px', textTransform: 'uppercase', fontSize: '1.2rem', fontWeight: 300 }}>{item.subtitle}</p>
                  <h2>{item.title}</h2>
                  <button
                    style={{ margin: '0 auto', display: 'block' }}
                    className="btn-view-product"
                    onClick={() => navigate(`/explore-luxury/application/${item.slug}`)}
                  >
                    View Collection
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Explore Luxury 4 Pillars Showcase */}
      <section className="royal-luxury-pillars">
        <div className="luxury-pillars-header">
          <span className="luxury-pillars-eyebrow">Rare Aura Collection</span>
          <h1 className="royal-section-title" style={{ marginBottom: '16px' }}>Explore Luxury</h1>
          <p className="luxury-pillars-lead">
            Four signature architectural stone domains curated for bespoke villas, penthouses, and flagship hospitality spaces.
          </p>
        </div>
        <div className="luxury-pillars-grid">
          {luxuryPillars.map((pillar) => (
            <div
              key={pillar.slug}
              className="luxury-pillar-card"
              onClick={() => navigate(`/explore-luxury/stone/${pillar.slug}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate(`/explore-luxury/stone/${pillar.slug}`); }}
            >
              <div className="luxury-pillar-image">
                <img src={pillar.image} alt={pillar.name} loading="lazy" decoding="async" />
                <span className="luxury-pillar-tag">{pillar.subtitle}</span>
              </div>
              <div className="luxury-pillar-body">
                <h3>{pillar.name}</h3>
                <p>{pillar.description}</p>
                <span className="luxury-pillar-cta">View Collection &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Alternating Stone Types */}
      <section className="royal-stone-types">
        <h2 className="royal-section-title">Stone Types</h2>

        {stoneCategories.map((stone, index) => (
          <div
            key={stone.name}
            onClick={() => navigate(`/explore-luxury/stone/${stone.slug}`)}
            className={`stone-type-row ${index % 2 !== 0 ? 'reverse' : ''}`}
            ref={el => stoneRowsRef.current[index] = el}
          >
            <div className="stone-info">
              <h3>{stone.name}</h3>
              <p>{stone.description}</p>
              <button
                className="btn-view-collection"

              >
                View Collection
              </button>
            </div>
            <div className="stone-image-slider" style={{ cursor: 'pointer' }}>
              {stone.images && stone.images.length > 0 ? (
                <Slider {...stoneSliderSettings}>
                  {stone.images.map((imgSrc, i) => (
                    <div key={i} className="stone-slide-item">
                      <img src={imgSrc} alt={`${stone.name} ${i + 1}`} loading="lazy" decoding="async" />
                    </div>
                  ))}
                </Slider>
              ) : (
                <div className="stone-slide-item">
                  <p style={{ color: '#555', textAlign: 'center', paddingTop: '40%' }}>No images available</p>
                </div>
              )}
            </div>
          </div>
        ))}

      </section>

      <CategorySEOBlock
        dark={true}
        tag="Rare Aura Collection • Explore Luxury"
        title="Semi-Precious Stones, Exotic Marble, Quartzite & Translucent Onyx"
        intro="Each surface in the Rare Aura Collection at KM Stonex is curated by master stone specialists in Kishangarh—spanning Italian exotic marble, ultra-dense Brazilian quartzite, luminous onyx, and hand-laid semi-precious slabs."
        cards={[
          {
            heading: 'Backlit Feature Wall & Puja Mandir Back Panels',
            text: 'Translucent White Quartz, Onyx, and Indian Agate slabs illuminate with subtle LED warmth for living room back panels, bar facades, and sacred puja mandir backdrops.',
            link: '/explore-luxury/application/back-panel',
            linkLabel: 'View Back Panels'
          },
          {
            heading: 'Bespoke Tabletops, Bar & Kitchen Countertops',
            text: 'Precision-laminated luxury semi-precious stone tabletops, exotic marble consoles, and quartzite island countertops built to anchor villas, penthouses, and boutique hospitality suites.',
            link: '/explore-luxury/application/counter-tops',
            linkLabel: 'Explore Counter Tops'
          },
          {
            heading: 'Mother of Pearl Shellstone & Carved Wash Basins',
            text: 'Lustrous Golden, Black, and White Mother of Pearl shellstone panels paired with monolithic gemstone and onyx wash basins for serene powder rooms and yacht-grade interiors.',
            link: '/explore-luxury/application/wash-basin',
            linkLabel: 'Discover Wash Basins'
          }
        ]}
      />
    </div>
  );
};

export default RoyalGemStones;
