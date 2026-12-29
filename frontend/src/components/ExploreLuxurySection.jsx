import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ExploreLuxurySection.css';

export default function ExploreLuxurySection() {
  return (
    <section
      className="km-explore-luxury-section"
      id="explore-luxury"
      aria-labelledby="km-explore-luxury-heading"
    >
      <div className="km-explore-luxury-container">
        <Link
          to="/explore-luxury"
          className="km-explore-luxury-stage"
          aria-label="Explore Luxury — view Semi-Precious Stones, Exotic Marble, Quartzite, Quartz, and Onyx"
        >
          <video
            className="km-explore-luxury-video"
            src="/luxury.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          />

          <div className="km-explore-luxury-scrim" aria-hidden="true" />

          {/* Flowing top & bottom organic curves */}
          <svg
            className="km-explore-luxury-wave km-explore-luxury-wave-top"
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,0 L1440,0 L1440,26 C1160,82 860,6 540,48 C290,80 120,34 0,52 Z"
              fill="#0e0d0c"
            />
            <path
              d="M0,52 C120,34 290,80 540,48 C860,6 1160,82 1440,26"
              fill="none"
              stroke="rgba(207, 122, 99, 0.38)"
              strokeWidth="1.5"
            />
          </svg>

          <svg
            className="km-explore-luxury-wave km-explore-luxury-wave-bottom"
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,90 L1440,90 L1440,44 C1220,10 920,84 620,38 C350,-4 160,68 0,34 Z"
              fill="#0e0d0c"
            />
            <path
              d="M0,34 C160,68 350,-4 620,38 C920,84 1220,10 1440,44"
              fill="none"
              stroke="rgba(207, 122, 99, 0.38)"
              strokeWidth="1.5"
            />
          </svg>

          <div className="km-explore-luxury-content">
            <span className="km-explore-luxury-eyebrow">BESPOKE &amp; ROYAL EDITIONS</span>
            <h2
              id="km-explore-luxury-heading"
              className="km-explore-luxury-title gsap-heading-animated"
            >
              Explore Luxury
            </h2>
            <p className="km-explore-luxury-subtitle">
              Backlit semi-precious gemstones, exotic marble, quartzite, quartz &amp; translucent
              onyx curated for statement interiors.
            </p>
            <span className="km-explore-luxury-cta">
              Discover Royal Collection <span aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
