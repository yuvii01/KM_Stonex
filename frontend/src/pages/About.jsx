import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/About.css';
import SEOHead from '../components/SEOHead';
import { getOrganizationSchema } from '../utils/seo';
import { COMPANY_INFO } from '../utils/constants';
import FadeUp from '../components/animations/FadeUp';
import StaggerGroup from '../components/animations/StaggerGroup';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Direct Quarry Selection',
    desc: 'Every slab begins at the quarry face—blocks are graded for structural soundness, mineral density, and natural vein harmony.'
  },
  {
    step: '02',
    title: 'Multi-Wire Cutting',
    desc: 'Automated diamond gang-saws slice monolithic blocks into calibrated 16mm–30mm+ formats with ±0.5mm dimensional accuracy.'
  },
  {
    step: '03',
    title: 'Resin & Mirror Polish',
    desc: 'Vacuum epoxy infusion fortifies micro-pores before 24-head polishing lines achieve mirror-gloss, honed, or leathered finishes.'
  },
  {
    step: '04',
    title: '7-Point Audit & Dispatch',
    desc: 'Each lot clears a 7-point visual and thickness inspection and ships in reinforced, seaworthy ISPM-15 crates worldwide.'
  }
];

export default function About() {
  return (
    <>
      <SEOHead pageKey="about" structured={getOrganizationSchema()} />

      <div className="about-page-wrapper">
        {/* Hero */}
        <section className="about-hero-section">
          <div className="about-hero-content">
            <FadeUp>
              <span className="about-hero-badge">KM STONEX • KISHANGARH</span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1 className="about-hero-title">
                Sculpting Earth’s <span>Timeless Masterpieces</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="about-hero-subtitle">
                From our Kishangarh granite factory and marble yards to architectural landmarks
                worldwide, KM Stonex crafts calibrated granite, Italian &amp; Makrana marble,
                sandstone, and rare luxury slabs.
              </p>
            </FadeUp>

            <StaggerGroup className="about-hero-stats-bar" itemSelector=".hero-stat-box">
              <div className="hero-stat-box">
                <span className="hero-stat-number">28+</span>
                <span className="hero-stat-label">Years in Industry</span>
              </div>
              <div className="hero-stat-box">
                <span className="hero-stat-number">1,000+</span>
                <span className="hero-stat-label">Slabs &amp; Varieties</span>
              </div>
              <div className="hero-stat-box">
                <span className="hero-stat-number">180,000+</span>
                <span className="hero-stat-label">Sq. Ft. Facility</span>
              </div>
            </StaggerGroup>
          </div>
        </section>

        {/* Heritage */}
        <section className="about-origin-section">
          <div className="origin-grid">
            <div className="origin-text-block">
              <FadeUp>
                <span className="about-section-tag">Our Heritage</span>
                <h2>Born in Kishangarh: India’s Stone Capital</h2>
                <p>
                  Rooted in Kishangarh, Rajasthan—Asia’s largest marble and granite hub—KM Stonex
                  pairs direct quarry provenance with Italian gang-saw and polishing precision.
                </p>
                <p>
                  Architects, builders, and homeowners rely on us for book-matched flooring lots,
                  kitchen countertops, dining tabletops, backlit feature panels, and pure white
                  Makrana marble for sacred mandir spaces.
                </p>
                <div className="origin-highlight-box">
                  <p>
                    “We don’t merely supply stone; we curate permanent geological art that defines
                    spaces for generations.”
                  </p>
                </div>
              </FadeUp>
            </div>

            <FadeUp delay={0.15}>
              <div className="origin-image-container">
                <img
                  src="/collections/italian-marble-type.jpg"
                  alt="KM Stonex Kishangarh Natural Stone Collection"
                  loading="lazy"
                />
                <span className="origin-image-caption">Kishangarh Showroom • Est. {COMPANY_INFO.established}</span>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* 4-Step Craftsmanship */}
        <section className="about-process-section">
          <div className="about-section-header">
            <span className="about-section-tag">Craftsmanship</span>
            <h2 className="about-section-title light">From Raw Quarry to Refined Surface</h2>
            <p className="about-section-desc light">
              Four precision stages that turn raw geological blocks into calibrated architectural
              slabs.
            </p>
          </div>

          <StaggerGroup className="about-process-grid" itemSelector=".about-process-card">
            {PROCESS_STEPS.map((item) => (
              <article className="about-process-card" key={item.step}>
                <span className="about-process-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </StaggerGroup>
        </section>

        {/* CTA */}
        <section className="about-cta-section">
          <div className="about-cta-content">
            <h2 className="about-cta-title">Ready to Craft Your Next Space?</h2>
            <p className="about-cta-subtitle">
              Connect with our Kishangarh specialists for live slab videos, bespoke sizing, or
              project pricing.
            </p>
            <div className="about-cta-buttons">
              <Link to="/get-quote" className="cta-btn-gold">
                Request a Quote
              </Link>
              <Link to="/explore-luxury" className="cta-btn-outline">
                Explore Luxury
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
