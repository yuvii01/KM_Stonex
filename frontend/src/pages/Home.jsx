import React, { Suspense, lazy } from 'react';
import CountUpPkg from 'react-countup';
const CountUp = CountUpPkg.default || CountUpPkg;
import { COMPANY_INFO } from '../utils/constants';
import '../styles/pages.css';
import '../styles/ShowroomSection.css';
import SEOHead from '../components/SEOHead';
import { getOrganizationSchema, getLocalBusinessSchema, getFAQSchema } from '../utils/seo';

import StoneCollectionsSlider from '../components/StoneCollectionsSlider';
import LazySection from '../components/LazySection';
import { HOME_FAQS } from '../components/FAQ';

// Code-split & lazy-mount below-the-fold homepage sections so the hero video loads with zero contention
const ApplicationsSection = lazy(() => import('../components/ApplicationsSection'));
const ReviewsCarousel = lazy(() => import('./corousal/ReviewsCorousal'));
const ProjectGallery = lazy(() => import('../components/ProjectGallery'));
const GuidesSection = lazy(() => import('../components/GuidesSection'));
const FAQ = lazy(() => import('../components/FAQ'));

export default function Home() {
  return (
    <>
      <SEOHead
        pageKey="home"
        structured={{
          '@context': 'https://schema.org',
          '@graph': [
            getOrganizationSchema(),
            getLocalBusinessSchema(),
            getFAQSchema(HOME_FAQS)
          ]
        }}
      />
      <div className="rotate-on-load page home-page">
        {/* Hero Section */}
        <section className="hero" style={{ marginBottom: 0 }}>
          <div className="hero-background">
            <video
              src="/header.mp4"
              poster="/hero-poster.webp"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="hero-video"
            ></video>
            <div className="hero-overlay"></div>
          </div>
        </section>

        <StoneCollectionsSlider />

        {/* Explore Luxury Section (commented out for now)
        <ExploreLuxurySection />
        */}

        {/* Featured Collections / Explore by Stone Type (commented out for now)
        <ExploreStoneTypesSection />
        */}

        <section
          style={{
            backgroundColor: "#f7f7f7",
            backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0.22)), url('/indian_marble_images/Carrara White.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "scroll",
            color: "#111",
            padding: "clamp(48px, 8vw, 84px) 20px",
            fontFamily: "var(--font-body, 'Manrope', sans-serif)",
            borderTop: "1px solid #ececec",
            borderBottom: "1px solid #ececec"
          }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "30px", textAlign: "center" }}>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontFamily: "var(--font-heading, 'Cormorant Garamond', serif)", fontSize: "clamp(36px, 8vw, 56px)", fontWeight: 500, letterSpacing: "2px" }}>
                <CountUp end={1000} duration={2.5} enableScrollSpy scrollSpyOnce />+
              </div>
              <div style={{ fontSize: "clamp(12px, 3vw, 16px)", textTransform: "uppercase", letterSpacing: "2px", color: "#444" }}>Slabs & Varieties Available</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontFamily: "var(--font-heading, 'Cormorant Garamond', serif)", fontSize: "clamp(36px, 8vw, 56px)", fontWeight: 500, letterSpacing: "2px" }}>
                <CountUp end={28} duration={2.5} enableScrollSpy scrollSpyOnce />+
              </div>
              <div style={{ fontSize: "clamp(12px, 3vw, 16px)", textTransform: "uppercase", letterSpacing: "2px", color: "#444" }}>Years in Industry</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontFamily: "var(--font-heading, 'Cormorant Garamond', serif)", fontSize: "clamp(36px, 8vw, 56px)", fontWeight: 500, letterSpacing: "2px" }}>
                <CountUp
                  end={150000}
                  duration={2.5}
                  enableScrollSpy
                  scrollSpyOnce
                  formattingFn={(value) => Number(value).toLocaleString('en-IN')}
                />+
              </div>
              <div style={{ fontSize: "clamp(12px, 3vw, 16px)", textTransform: "uppercase", letterSpacing: "2px", color: "#444" }}>Sq. Ft. Facility Area</div>
            </div>

          </div>
        </section>
        <LazySection id="applications-lazy" minHeight="420px">
          <Suspense fallback={null}>
            <ApplicationsSection />
          </Suspense>
        </LazySection>

        <LazySection id="reviews-lazy" minHeight="380px">
          <Suspense fallback={null}>
            <section>
              <ReviewsCarousel />
            </section>
          </Suspense>
        </LazySection>

        <LazySection id="project-gallery-lazy" minHeight="520px">
          <Suspense fallback={null}>
            <ProjectGallery />
          </Suspense>
        </LazySection>

        <LazySection id="guides-lazy" minHeight="420px">
          <Suspense fallback={null}>
            <GuidesSection />
          </Suspense>
        </LazySection>

        <LazySection id="faq-lazy" minHeight="360px">
          <Suspense fallback={null}>
            <FAQ />
          </Suspense>
        </LazySection>

        {/* Showroom Section */}
        <section className="luxury-showroom-section">
          <div className="showroom-luxury-card">
            <div className="showroom-info-col">
              <h2>Visit Our Kishangarh Granite Factory &amp; Showroom</h2>
              <p>
                Explore 8,000+ calibrated granite, marble, sandstone, quartz, onyx, and semi-precious slabs in person—plus sample stone tops for kitchen countertops, tabletops, backlit back panels, and puja mandir spaces.
              </p>
            </div>

            <div className="showroom-map-col">
              <LazySection minHeight="380px" rootMargin="250px 0px" style={{ width: '100%' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.4872!2d74.8455201!3d26.6497679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39695ef1819f25f_!2sKM+Stonex!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="KM Stonex Showroom Location"
                />
              </LazySection>
              <div className="map-hover-banner">
                <div className="map-banner-text">
                  <span className="map-banner-title">KM Stonex</span>
                  <span className="map-banner-address">{COMPANY_INFO.address}</span>
                </div>
                <a
                  href="https://www.google.com/maps/dir//KM+Stonex,+Kali+Dungri,+Khatoli,+Rajasthan+305801/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="open-maps-chip"
                >
                  Open Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
