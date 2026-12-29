import React, { useState, useRef, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';

const REVIEW_ITEMS = [
  {
    name: 'Rahul Sharma',
    role: 'Lead Architect, DesignScape',
    date: '1 month ago',
    rating: 5,
    avatarColor: '#3d7c47',
    initials: 'R',
    text: 'KM Stonex provided us with the most exquisite Makrana marble for our luxury villa project in Jaipur. The veining was pristine, and their slab selection and delivery support were unmatched.'
  },
  {
    name: 'Anjali Desai',
    role: 'Homeowner, Ahmedabad',
    date: '1 month ago',
    rating: 5,
    avatarColor: '#1f6feb',
    initials: 'A',
    text: 'हमने अपने नए घर के लिए KM Stonex से ग्रेनाइट और इटैलियन मार्बल लिया था। क्वालिटी बहुत ही शानदार है और इनकी टीम ने सिलेक्शन में काफी मदद की।'
  },
  {
    name: 'Vikram Singh',
    role: 'Interior Designer, Delhi',
    date: '2 months ago',
    rating: 5,
    avatarColor: '#9e4736',
    initials: 'V',
    text: 'Black Galaxy and Italian marble lots from KM Stonex are on another level. Flawless mirror polish, calibrated thickness, and my clients were thrilled with the final installation.'
  },
  {
    name: 'Rajesh Kumar',
    role: 'Custom Home Builder',
    date: '2 months ago',
    rating: 5,
    avatarColor: '#8d5b2d',
    initials: 'R',
    text: 'KM Stonex का काम बहुत ही प्रोफेशनल है। हमने बड़े प्रोजेक्ट के लिए इटैलियन मार्बल और कोटा स्टोन ऑर्डर किया था, सब कुछ टाइम पर और सुरक्षित डिलीवर हुआ।'
  },
  {
    name: 'Neha Gupta',
    role: 'Boutique Hotel Owner, Udaipur',
    date: '3 months ago',
    rating: 5,
    avatarColor: '#5c4d7d',
    initials: 'N',
    text: 'We used their imported Onyx and semi-precious slabs for our hotel lobby backlit reception desk in Udaipur. Every guest compliments the translucency and finish.'
  },
  {
    name: 'Amit Patel',
    role: 'Property Developer, Surat',
    date: '3 months ago',
    rating: 5,
    avatarColor: '#2e6f73',
    initials: 'A',
    text: 'Reliability is everything in large residential projects. KM Stonex delivered calibrated granite and sandstone lots right on schedule with factory-direct consistency.'
  }
];

const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/search/?api=1&query=KM+Stonex+Kishangarh';

const css = `
  .rev-root {
    background-color: #eef5f4;
    background-image: linear-gradient(rgba(255, 253, 250, 0.58), rgba(255, 253, 250, 0.64)), url('/gemstones/gemstone/amazonite.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    color: #1f1916;
    font-family: var(--font-body, 'Manrope', sans-serif);
    width: 100%;
    padding: clamp(60px, 7vw, 90px) 24px;
    position: relative;
    overflow: hidden;
  }

  .rev-container {
    max-width: 1260px;
    margin: 0 auto;
    position: relative;
  }

  .rev-header {
    text-align: center;
    max-width: 740px;
    margin: 0 auto clamp(34px, 4.5vw, 52px);
  }

  .rev-eyebrow {
    display: inline-block;
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #9e4736;
    margin: 0 0 10px;
  }

  .rev-title {
    font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
    font-size: clamp(32px, 4.4vw, 46px);
    font-weight: 600;
    line-height: 1.15;
    color: #1a1512;
    margin: 0 0 14px;
  }

  .rev-subtitle {
    font-size: 14.5px;
    line-height: 1.65;
    color: #2f2722;
    margin: 0;
  }

  /* Main Row: Left Google Summary + Right Scaled Center Carousel */
  .km-rev-main-row {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    align-items: center;
    gap: 24px;
  }

  .km-rev-summary {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 18px 16px;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid #e7dfd4;
    border-radius: 14px;
    box-shadow: 0 8px 24px rgba(17, 13, 10, 0.08);
  }

  .km-rev-summary-brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .km-rev-summary-thumb {
    width: 44px;
    height: 44px;
    border-radius: 8px;
    object-fit: cover;
    border: 1px solid #e7dfd4;
    flex-shrink: 0;
  }

  .km-rev-summary-name {
    font-size: 14px;
    font-weight: 700;
    color: #1f1916;
    line-height: 1.25;
  }

  .km-rev-summary-stars {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    color: #fbbc04;
    font-size: 16px;
    line-height: 1;
  }

  .km-rev-summary-count {
    font-size: 12.5px;
    color: #4a4139;
    font-weight: 500;
  }

  .km-rev-write-btn {
    margin-top: 4px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 7px 14px;
    border: 1px solid #d9cfc4;
    border-radius: 6px;
    background: #ffffff;
    color: #1f1916;
    font-size: 12.5px;
    font-weight: 600;
    text-decoration: none;
    transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
  }

  .km-rev-write-btn:hover {
    border-color: #9e4736;
    color: #9e4736;
    background: #faf6f2;
  }

  /* 3-Card Stage where Center Slide Is Larger */
  .km-rev-stage-wrap {
    position: relative;
    width: 100%;
    height: 290px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .km-rev-stage {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .km-rev-card {
    position: absolute;
    top: 50%;
    left: 50%;
    width: clamp(248px, 24vw, 290px);
    min-height: 215px;
    background: #ffffff;
    border: 1px solid #ebe4da;
    border-radius: 14px;
    padding: 20px 18px 18px;
    box-shadow: 0 8px 24px rgba(17, 13, 10, 0.06);
    display: flex;
    flex-direction: column;
    gap: 10px;
    cursor: pointer;
    user-select: none;
    transition:
      transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.45s ease,
      box-shadow 0.45s ease,
      border-color 0.35s ease;
  }

  .km-rev-card.is-center {
    border-color: rgba(158, 71, 54, 0.28);
    box-shadow: 0 18px 42px rgba(17, 13, 10, 0.13);
    cursor: default;
  }

  .km-rev-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .km-rev-card-author {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .km-rev-avatar {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: #ffffff;
    font-weight: 700;
    font-size: 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .km-rev-author-meta {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .km-rev-author-name {
    font-size: 13.5px;
    font-weight: 700;
    color: #1f1916;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .km-rev-author-date {
    font-size: 11.5px;
    color: #8c8277;
  }

  .km-rev-stars-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .km-rev-stars {
    display: inline-flex;
    gap: 2px;
    color: #fbbc04;
    font-size: 14.5px;
    line-height: 1;
  }

  .km-rev-verified {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #1a73e8;
    color: #ffffff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    font-weight: 700;
    flex-shrink: 0;
  }

  .km-rev-text {
    font-size: 13px;
    line-height: 1.55;
    color: #3a322c;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .km-rev-card.is-center .km-rev-text {
    -webkit-line-clamp: 5;
  }

  .km-rev-read-more {
    margin-top: auto;
    font-size: 11.5px;
    font-weight: 600;
    color: #8c8277;
  }

  .km-rev-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid #e7dfd4;
    background: #ffffff;
    color: #4f463e;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 20;
    box-shadow: 0 4px 12px rgba(17, 13, 10, 0.1);
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
  }

  .km-rev-arrow svg {
    width: 16px;
    height: 16px;
  }

  .km-rev-arrow.prev {
    left: 2px;
  }

  .km-rev-arrow.next {
    right: 2px;
  }

  .km-rev-arrow:hover {
    background: #9e4736;
    border-color: #9e4736;
    color: #ffffff;
  }

  /* Bottom Action Buttons */
  .km-rev-actions {
    margin-top: 28px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
  }

  .km-rev-btn-outline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 22px;
    border-radius: 9999px;
    border: 1px solid #c97d6c;
    background: #ffffff;
    color: #9e4736;
    font-size: 13.5px;
    font-weight: 600;
    text-decoration: none;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  }

  .km-rev-btn-outline:hover {
    background: #faf3f0;
    border-color: #9e4736;
  }

  .km-rev-btn-solid {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 24px;
    border-radius: 9999px;
    border: none;
    background: #9e4736;
    color: #ffffff;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 6px 16px rgba(158, 71, 54, 0.26);
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  .km-rev-btn-solid:hover {
    background: #84392a;
    transform: translateY(-1px);
  }

  /* All Testimonials Modal */
  .km-rev-modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 1000000;
    background: rgba(15, 11, 8, 0.55);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .km-rev-modal {
    width: min(860px, 100%);
    max-height: 85vh;
    background: #ffffff;
    border-radius: 20px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
  }

  .km-rev-modal-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 24px;
    background: #14110f;
    color: #ffffff;
  }

  .km-rev-modal-head h3 {
    margin: 0;
    font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
    font-size: 26px;
    font-weight: 600;
  }

  .km-rev-modal-close {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.1);
    color: #ffffff;
    font-size: 18px;
    cursor: pointer;
  }

  .km-rev-modal-grid {
    padding: 22px;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 16px;
    background: #faf8f5;
  }

  .km-rev-modal-card {
    background: #ffffff;
    border: 1px solid #e7dfd4;
    border-radius: 14px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  @media (max-width: 1080px) {
    .km-rev-main-row {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .km-rev-summary {
      align-items: center;
      text-align: center;
    }
  }

  @media (max-width: 720px) {
    .rev-root {
      padding: 52px 14px;
    }

    .km-rev-stage-wrap {
      height: 270px;
    }

    .km-rev-card {
      width: min(290px, 78vw);
    }
  }
`;

function GoogleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function ReviewsCorousal() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [showAllModal, setShowAllModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const total = REVIEW_ITEMS.length;
  const autoPlayRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 720);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (showAllModal) return undefined;
    autoPlayRef.current = setInterval(next, 4000);
    return () => clearInterval(autoPlayRef.current);
  }, [next, showAllModal]);

  const pauseAutoplay = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };

  const resumeAutoplay = () => {
    pauseAutoplay();
    if (!showAllModal) {
      autoPlayRef.current = setInterval(next, 4000);
    }
  };

  return (
    <section className="rev-root" aria-labelledby="km-reviews-title">
      <style>{css}</style>

      <div className="rev-container" onMouseEnter={pauseAutoplay} onMouseLeave={resumeAutoplay}>
        <header className="rev-header">
          <p className="rev-eyebrow">GOOGLE REVIEWS</p>
          <h2 id="km-reviews-title" className="rev-title">
            Trusted by Customers Across India
          </h2>
          <p className="rev-subtitle">
            Real feedback from customers who visited our Kishangarh showroom, explored full slabs,
            and selected marble &amp; granite for their homes and projects.
          </p>
        </header>

        <div className="km-rev-main-row">
          {/* Left Google Rating Summary */}
          <aside className="km-rev-summary">
            <div className="km-rev-summary-brand">
              <img src="/collections/italian-marble-type.jpg"
                alt="KM Stonex Kishangarh Showroom"
                className="km-rev-summary-thumb" loading="lazy" decoding="async" />
              <span className="km-rev-summary-name">KM Stonex</span>
            </div>

            <div className="km-rev-summary-stars" aria-label="5 out of 5 stars">
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
            </div>

            <span className="km-rev-summary-count">4.9 &bull; 154+ Google reviews</span>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="km-rev-write-btn"
            >
              Write a review
            </a>
          </aside>

          {/* Right 3-Card Carousel with Larger Center Card */}
          <div className="km-rev-stage-wrap">
            <button
              type="button"
              className="km-rev-arrow prev"
              onClick={prev}
              aria-label="Previous review"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="km-rev-stage">
              {REVIEW_ITEMS.map((item, index) => {
                let diff = index - activeIndex;
                if (diff > total / 2) diff -= total;
                if (diff < -total / 2) diff += total;

                const isCenter = diff === 0;
                const isLeft = diff === -1;
                const isRight = diff === 1;

                let translateX = '0%';
                let scale = 1;
                let opacity = 0;
                let zIndex = 1;

                if (isCenter) {
                  translateX = '0%';
                  scale = isMobile ? 1.04 : 1.1;
                  opacity = 1;
                  zIndex = 10;
                } else if (isLeft) {
                  translateX = isMobile ? '-102%' : '-107%';
                  scale = 0.88;
                  opacity = isMobile ? 0.45 : 0.88;
                  zIndex = 6;
                } else if (isRight) {
                  translateX = isMobile ? '102%' : '107%';
                  scale = 0.88;
                  opacity = isMobile ? 0.45 : 0.88;
                  zIndex = 6;
                } else {
                  translateX = diff > 0 ? '205%' : '-205%';
                  scale = 0.78;
                  opacity = 0;
                  zIndex = 1;
                }

                return (
                  <article
                    key={item.name}
                    className={`km-rev-card ${isCenter ? 'is-center' : ''}`}
                    onClick={() => {
                      if (!isCenter) setActiveIndex(index);
                    }}
                    style={{
                      transform: `translate(-50%, -50%) translateX(${translateX}) scale(${scale})`,
                      opacity,
                      zIndex,
                      pointerEvents: opacity === 0 ? 'none' : 'auto'
                    }}
                  >
                    <div className="km-rev-card-top">
                      <div className="km-rev-card-author">
                        <span
                          className="km-rev-avatar"
                          style={{ backgroundColor: item.avatarColor }}
                          aria-hidden="true"
                        >
                          {item.initials}
                        </span>
                        <div className="km-rev-author-meta">
                          <span className="km-rev-author-name">{item.name}</span>
                          <span className="km-rev-author-date">{item.date}</span>
                        </div>
                      </div>
                      <GoogleIcon size={17} />
                    </div>

                    <div className="km-rev-stars-row">
                      <span className="km-rev-stars" aria-label={`${item.rating} stars`}>
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <span key={starIdx}>&#9733;</span>
                        ))}
                      </span>
                      <span className="km-rev-verified" title="Verified Google Review">
                        &#10003;
                      </span>
                    </div>

                    <p className="km-rev-text">{item.text}</p>
                    <span className="km-rev-read-more">{item.role}</span>
                  </article>
                );
              })}
            </div>

            <button
              type="button"
              className="km-rev-arrow next"
              onClick={next}
              aria-label="Next review"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="km-rev-actions">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="km-rev-btn-outline"
          >
            <GoogleIcon size={16} />
            Read More Google Reviews <span aria-hidden="true">&rarr;</span>
          </a>

          <button
            type="button"
            className="km-rev-btn-solid"
            onClick={() => setShowAllModal(true)}
          >
            View All Testimonials <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>

      {showAllModal &&
        createPortal(
          <div
            className="km-rev-modal-overlay"
            onClick={() => setShowAllModal(false)}
            role="dialog"
            aria-modal="true"
            aria-label="All KM Stonex Client Testimonials"
          >
            <div className="km-rev-modal" onClick={(e) => e.stopPropagation()}>
              <div className="km-rev-modal-head">
                <h3>Client Testimonials</h3>
                <button
                  type="button"
                  className="km-rev-modal-close"
                  onClick={() => setShowAllModal(false)}
                  aria-label="Close testimonials"
                >
                  &times;
                </button>
              </div>
              <div className="km-rev-modal-grid">
                {REVIEW_ITEMS.map((item) => (
                  <article key={item.name} className="km-rev-modal-card">
                    <div className="km-rev-card-top">
                      <div className="km-rev-card-author">
                        <span
                          className="km-rev-avatar"
                          style={{ backgroundColor: item.avatarColor }}
                          aria-hidden="true"
                        >
                          {item.initials}
                        </span>
                        <div className="km-rev-author-meta">
                          <span className="km-rev-author-name">{item.name}</span>
                          <span className="km-rev-author-date">{item.role}</span>
                        </div>
                      </div>
                      <GoogleIcon size={17} />
                    </div>
                    <div className="km-rev-stars-row">
                      <span className="km-rev-stars">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <span key={i}>&#9733;</span>
                        ))}
                      </span>
                      <span className="km-rev-verified">&#10003;</span>
                    </div>
                    <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: '#3a322c', margin: 0 }}>
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
