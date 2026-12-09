import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link, useNavigate } from 'react-router-dom';

import { COMPANY_INFO } from '../utils/constants';
import SEOHead from '../components/SEOHead';
import { getOrganizationSchema, getLocalBusinessSchema } from '../utils/seo';

import ReviewsCarousel from './corousal/ReviewsCorousal';

import '../styles/pages.css';
import '../styles/HomeBetterments.css';

gsap.registerPlugin(ScrollTrigger);

// The 4 Signature Royal Stone Disciplines
const ROYAL_COLLECTIONS = [
  {
    id: 'rc-granite',
    tag: 'Igneous Heritage',
    title: 'Granites of India',
    sub: 'Black Galaxy, Alaska White, Blue Dunes & Tan Brown',
    image: '/granite_images/Black Galaxy Granite.webp',
    link: '/category/granite'
  },
  {
    id: 'rc-marble',
    tag: 'Metamorphic Luxury',
    title: 'Italian & Makrana Marble',
    sub: 'Imported Statuario, Carrara & Pristine Makrana White',
    image: '/marble/white.png',
    link: '/category/marble'
  },
  {
    id: 'rc-gemstone',
    tag: 'Haute Couture',
    title: 'Royal Gemstones & Onyx',
    sub: 'Backlit Wild Agate, Amethyst & Translucent Honey Onyx',
    image: '/home_prod/gold.png',
    link: '/royal-gem-stones'
  },
  {
    id: 'rc-sandstone',
    tag: 'Architectural Facades',
    title: 'Rajasthan Sandstone',
    sub: 'Kandla Grey, Teakwood, Mandana & Landscaping Pavers',
    image: '/home_prod/blue.png',
    link: '/category/sandstone'
  }
];

export default function Home() {
  const navigate = useNavigate();

  const intExtContainerRef = useRef(null);
  const interiorRef = useRef(null);
  const exteriorRef = useRef(null);

  // GSAP animations for diagonal split applications (active only on desktop > 768px)
  useEffect(() => {
    if (
      intExtContainerRef.current &&
      interiorRef.current &&
      exteriorRef.current &&
      window.innerWidth > 768
    ) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: intExtContainerRef.current,
          start: 'top 80%',
        }
      });

      tl.fromTo(interiorRef.current,
        { xPercent: -100, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.2, ease: 'power3.out' },
        0
      );

      tl.fromTo(exteriorRef.current,
        { xPercent: 100, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.2, ease: 'power3.out' },
        0
      );

      gsap.to(interiorRef.current, {
        x: -3,
        y: -2,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.2
      });

      gsap.to(exteriorRef.current, {
        x: 3,
        y: 2,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.2
      });
    }
  }, []);

  const scrollToCollections = () => {
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <SEOHead
        pageKey="home"
        structured={{
          '@context': 'https://schema.org',
          '@graph': [
            getOrganizationSchema(),
            getLocalBusinessSchema()
          ]
        }}
      />

      <div className="rotate-on-load page home-page">
        {/* ============================================================
            1. HERO SECTION (ROYAL, STATELY, SERENE)
            ============================================================ */}
        <section className="km-hero-container">
          <video
            src="/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            className="hero-video"
          ></video>

          <div className="km-hero-overlay">
            <div className="km-hero-royal-overline">
              EST. {COMPANY_INFO.established || '2008'} • KISHANGARH, RAJASTHAN
            </div>

            <h1 className="km-hero-brand-title">
              KM <span className="km-hero-gold-accent">STONEX</span>
            </h1>

            <div className="km-hero-royal-statement">
              Atelier of Rare & Monumental Natural Stones
            </div>

            <p className="km-hero-royal-sub">
              Direct quarry sourcing of the world’s most enduring granites, imported Italian marbles, 
              and translucent gemstones for landmark residences and discerning architectural spaces.
            </p>

            <div className="km-hero-cta-group">
              <button
                type="button"
                onClick={scrollToCollections}
                className="km-btn-gold"
              >
                Explore Collections &rarr;
              </button>
              <Link to="/get-quote" className="km-btn-glass">
                Private Consultation
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. EDITORIAL HERITAGE SECTION (QUIET LUXURY & PROVENANCE)
            ============================================================ */}
        <section className="km-heritage-section" id="heritage">
          <div className="km-heritage-container">
            <p className="km-heritage-quote">
              "Stone is sculpted across geological eras. At KM Stonex, we honor nature’s monumental 
              craftsmanship with millimeter precision and unwavering architectural integrity."
            </p>

            <div className="km-heritage-author">
              The KM Stonex Atelier Standard
            </div>

            <div className="km-heritage-triad">
              <div className="km-triad-item">
                <span className="km-triad-num">01</span>
                <h3 className="km-triad-title">Quarry Provenance</h3>
                <p className="km-triad-desc">
                  Direct gangsaw block selection from virgin quarries in Kishangarh, Makrana, 
                  South India, and Carrara—guaranteeing first-choice mineral density.
                </p>
              </div>

              <div className="km-triad-item">
                <span className="km-triad-num">02</span>
                <h3 className="km-triad-title">Italian Precision Calibration</h3>
                <p className="km-triad-desc">
                  Processed on automated multi-wire diamond gang-saws and 24-head resin polishing 
                  lines, achieving 0.5mm joint tolerance and mirror-gloss reflection.
                </p>
              </div>

              <div className="km-triad-item">
                <span className="km-triad-num">03</span>
                <h3 className="km-triad-title">White-Glove Architecture</h3>
                <p className="km-triad-desc">
                  CAD book-match slab mapping, bespoke waterjet medallions, and fumigated 
                  wooden crate packaging ensuring seamless delivery across India and worldwide.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            3. THE FOUR SIGNATURE STONE DISCIPLINES (ROYAL SHOWCASE)
            ============================================================ */}
        <section className="km-disciplines-section" id="collections">
          <div className="km-section-header">
            <span className="km-pre-title">Curated Slabs</span>
            <h2 className="km-main-heading">The Four Signature Stone Disciplines</h2>
            <p className="km-heading-desc">
              Explore hand-selected natural stone varieties ready for monolithic fabrication.
            </p>
          </div>

          <div className="km-disciplines-grid">
            {ROYAL_COLLECTIONS.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="km-discipline-card"
                aria-label={`Explore ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="km-discipline-bg"
                  loading="lazy"
                />
                <div className="km-discipline-overlay"></div>
                <div className="km-discipline-content">
                  <span className="km-discipline-tag">{item.tag}</span>
                  <h3 className="km-discipline-title">{item.title}</h3>
                  <p className="km-discipline-sub">{item.sub}</p>
                  <span className="km-discipline-link">
                    Explore Slabs &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ============================================================
            4. ROYAL GEM STONES SHOWCASE (CINEMATIC BANNER)
            ============================================================ */}
        <section className="km-gemstones-section">
          <div
            className="km-gemstones-card"
            onClick={() => navigate('/royal-gem-stones')}
          >
            <video
              src="/royal_gem_stones.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              className="km-gemstones-video"
            ></video>
            <div className="km-gemstones-overlay"></div>
            <div className="km-gemstones-content">
              <span className="km-gemstones-tag">
                Haute Couture Natural Surfaces
              </span>
              <h2 className="km-gemstones-title">
                The Royal Gemstone Collection
              </h2>
              <p className="km-gemstones-desc">
                Handcrafted Agate, Amethyst, Petrified Wood & Translucent Quartz Slabs for Backlit Luxury Walls
              </p>
              <span className="km-btn-gold">
                Discover Royal Gems &rarr;
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================
            5. SPLIT APPLICATIONS SECTION (INTERIOR & EXTERIOR)
            ============================================================ */}
        <section className="km-split-app-section" id="application">
          <div ref={intExtContainerRef} className="km-split-container">
            {/* Interior */}
            <div
              ref={interiorRef}
              onClick={() => navigate('/application/interior')}
              className="km-split-half km-split-interior"
            >
              <img
                src="https://thethekedaar.in/assets/images/moreInfo/5.webp"
                alt="Luxury Interior Stone Spaces"
                className="km-split-img"
              />
              <div className="km-split-scrim"></div>
              <div className="km-split-content-int">
                <span className="km-app-tag">
                  Interior Spaces
                </span>
                <span className="km-app-title">
                  Kitchen Countertops, Flooring & Bespoke Vanities
                </span>
                <span className="km-app-sub">
                  Explore Indoor Applications &rarr;
                </span>
              </div>
            </div>

            {/* Exterior */}
            <div
              ref={exteriorRef}
              onClick={() => navigate('/application/exterior')}
              className="km-split-half km-split-exterior"
            >
              <img
                src="https://www.maramani.com/cdn/shop/articles/house-2252301_640_4a79bfef-9331-4a70-a3ff-34fc1d2dd9ff.jpg"
                alt="Exterior Natural Stone Architecture"
                className="km-split-img"
              />
              <div className="km-split-scrim"></div>
              <div className="km-split-content-ext">
                <span className="km-app-tag">
                  Exterior Architecture
                </span>
                <span className="km-app-title">
                  Elevation Cladding, Paving & Poolside Landscapes
                </span>
                <span className="km-app-sub">
                  Explore Outdoor Applications &rarr;
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            6. ARCHITECTURAL TESTIMONIALS & REVIEWS
            ============================================================ */}
        <section style={{ padding: '20px 0 40px' }}>
          <ReviewsCarousel />
        </section>

        {/* ============================================================
            7. KM STONEX ATELIER & SHOWROOM (KISHANGARH)
            ============================================================ */}
        <section className="km-experience-section">
          <div className="km-experience-card">
            <div className="km-experience-info">
              <span className="km-pre-title">Kishangarh Atelier & Showroom</span>
              <h2>Experience Our Raw & Finished Slabs In Person</h2>
              <p>
                Visit our expansive stone yard and gallery in Kishangarh, Rajasthan. 
                Touch raw natural stone textures, inspect book-matched slab arrangements, 
                and consult with our architectural stone advisors for your residential or commercial project.
              </p>

              <div className="km-contact-rows">
                <div className="km-contact-row-item">
                  <div className="km-contact-icon-badge">📍</div>
                  <div>
                    <h4>Atelier Address</h4>
                    <p>{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="km-contact-row-item">
                  <div className="km-contact-icon-badge">⏰</div>
                  <div>
                    <h4>Visiting Hours</h4>
                    <p>{COMPANY_INFO.businessHours} (All 7 Days Open)</p>
                  </div>
                </div>

                <div className="km-contact-row-item">
                  <div className="km-contact-icon-badge">📞</div>
                  <div>
                    <h4>Direct Specialist Line</h4>
                    <p>
                      <a href={`tel:+91${COMPANY_INFO.phone}`}>+91-{COMPANY_INFO.phone}</a> | <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <a
                  href="https://www.google.com/maps/dir//KM+Stonex,+Kali+Dungri,+Khatoli,+Rajasthan+305801/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="km-btn-gold"
                >
                  Get Directions in Google Maps &rarr;
                </a>
                <Link to="/get-quote" className="km-btn-glass" style={{ color: '#111', borderColor: '#ccc' }}>
                  Schedule Private Tour
                </Link>
              </div>
            </div>

            <div className="km-experience-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.4872!2d74.8455201!3d26.6497679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39695ef1819f25f_!2sKM+Stonex!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KM Stonex Kishangarh Showroom Location"
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
