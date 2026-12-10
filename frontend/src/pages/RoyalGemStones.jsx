import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactSlick from 'react-slick';
const Slider = ReactSlick.default || ReactSlick;
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/RoyalGemStones.css';
import SEOHead from '../components/SEOHead';
import { gemstoneImages } from '../gemstoneImages';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

gsap.registerPlugin(ScrollTrigger);

const RoyalGemStones = () => {
  const [loading, setLoading] = useState(true);
  const stoneRowsRef = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Hide preloader after typing animation completes (2.5s)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const carouselItems = [
    {
      subtitle: "Back Panel",
      title: "WHISPERS OF SOPHISTICATION",
      image: "https://i.pinimg.com/736x/79/d7/f9/79d7f9b997fe48ff5cc92532e2bc8811.jpg"
    },
    {
      subtitle: "Table Top",
      title: "CENTERPIECE OF LUXURY",
      image: "/gemstones/hero/table_top_hero.jpg"
    },
    {
      subtitle: "Wash Basin",
      title: "SCULPTED SANCTUARY OF ELEGANCE",
      image: "/gemstones/hero/wash_basin_hero.jpg"
    }
  ];

  const stoneCategories = [
    {
      name: "AGATE",
      description: "Translucent semi-precious agate slabs featuring mesmerizing concentric banding, ideal for opulent backlit walls and luxury countertops.",
      images: gemstoneImages['agate'] || []
    },
    {
      name: "QUARTZ",
      description: "Resilient natural and engineered quartz slabs blending luminous clarity with high-performance scratch and heat resistance.",
      images: gemstoneImages['quartz'] || []
    },
    {
      name: "GEMSTONE",
      description: "Exquisite rare minerals including Malachite, Lapis Lazuli, and Tiger's Eye, hand-assembled into ultra-luxury architectural surfaces.",
      images: gemstoneImages['gemstone'] || []
    },
    {
      name: "SHELLSTONE",
      description: "Organic pearlescent surfaces crafted from natural mother-of-pearl and ocean shells for serene coastal luxury aesthetics.",
      images: gemstoneImages['shellstone'] || []
    },
    {
      name: "FOSSIL",
      description: "Authentic prehistoric fossil stone slabs preserving ancient marine life in dramatic, museum-grade architectural centerpieces.",
      images: gemstoneImages['fossil'] || []
    },
    {
      name: "JASPER",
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
      <SEOHead
        pageKey="royal"
        title="Royal Gem Surfaces | Precious & Semi-Precious Stone Slabs"
        description="Experience the pinnacle of luxury with Royal Gem Surfaces. Exclusive collections of rare precious and semi-precious stone slabs, backlit surfaces, table tops, and architectural masterpieces."
        keywords="Royal Gem Surfaces, precious stone slabs, semi precious stone slabs, luxury agate slabs, backlit gemstone surfaces, Kishangarh stone luxury, quartz surfaces"
      />

      {/* Fullscreen Preloader */}
      <div className={`royal-preloader ${!loading ? 'hidden' : ''}`}>
        <div className="royal-preloader-content">
          <span className="preloader-firm-badge">ROYAL GEM SURFACES</span>
          <div className="loader-fade-2">ENTERING THE REALM OF LUXURY</div>
          <span className="preloader-product-tagline">Precious &amp; Semi-Precious Stone Slabs</span>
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
                    onClick={() => navigate(`/royal-gem-stones/application/${item.subtitle.toLowerCase().replace(/\s+/g, '-')}`)}
                  >
                    View Collection
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Alternating Stone Types */}
      <section className="royal-stone-types">
        <h2 className="royal-section-title">Stone Types</h2>

        {stoneCategories.map((stone, index) => (
          <div
            key={stone.name}
            onClick={() => navigate(`/royal-gem-stones/stone/${stone.name.toLowerCase()}`)}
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
                      <img src={imgSrc} alt={`${stone.name} ${i + 1}`} />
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
    </div>
  );
};

export default RoyalGemStones;
