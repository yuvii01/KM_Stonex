import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/faq.css';

export const HOME_FAQS = [
  {
    question: 'Where is the KM Stonex showroom and factory located in Kishangarh?',
    answer:
      'KM Stonex is located at Kali Dungri, Khatoli in Kishangarh, Rajasthan—Asia’s premier marble and granite hub. Architects, builders, and homeowners can visit our showroom and processing factory to inspect full slabs in person.'
  },
  {
    question: 'Can I visit KM Stonex Kishangarh to inspect full slabs before ordering?',
    answer:
      'Yes. We welcome showroom visits to inspect sequential book-matched Italian marble lots, Indian Makrana white marble, South Indian granites, exotic onyx, quartzite, and semi-precious gemstone slabs under natural daylight before finalizing your lot.'
  },
  {
    question: 'What is the difference between Granite and Marble?',
    answer:
      'Granite is an igneous rock celebrated for exceptional durability, scratch resistance, and heat tolerance—making it ideal for kitchen countertops, heavy-wear surfaces, and low-maintenance stone tops. Marble is a metamorphic rock prized for its timeless elegance, luminous surface, and distinctive veining, best suited for luxury flooring, puja rooms, mandirs, and serene architectural spaces.'
  },
  {
    question: 'Which marble or stone is best for a home mandir, puja room, or temple?',
    answer:
      'Makrana White Marble, Ambaji White Marble, and translucent White Onyx are the finest choices for a home mandir, puja room, and traditional temple interiors because of their pure crystalline luster and non-staining heritage. Many homeowners pair Makrana marble mandir platforms with backlit White Onyx or Crystal Agate back panels, while temple exteriors use durable Rajasthan sandstone.'
  },
  {
    question: 'Do you supply granite, marble, quartz, and semi-precious stone tops like countertops, dining tabletops, and backlit back panels?',
    answer:
      'Yes. Direct from our Kishangarh granite factory and stone processing atelier, KM Stonex custom-cuts good granites, Italian and Indian marble, engineered quartz, translucent onyx, Mother of Pearl shellstone, and semi-precious agate slabs for kitchen countertops, dining tabletops, bathroom vanities, wash basins, and backlit back panels.'
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const handleOpenEnquiry = () => {
    window.dispatchEvent(new CustomEvent('km:open-enquiry'));
  };

  return (
    <section className="faq-section" aria-labelledby="km-faq-title">
      <div className="faq-container">
        <header className="faq-header">
          <span className="faq-eyebrow">FAQS</span>
          <h2 id="km-faq-title" className="faq-title">
            Questions Buyers Ask Before Visiting KM Stonex
          </h2>
          <p className="faq-subtitle">
            Clear answers about imported marble, granite &amp; natural stone selection, showroom
            visit, delivery, and full slab inspection.
          </p>
        </header>

        <div className="km-faq-layout">
          {/* Left Consultation / Brand Card */}
          <aside className="km-faq-side-card">
            <div className="km-faq-brand-logo-wrap">
              <img src="/logo2.png" alt="KM Stonex Logo" className="km-faq-brand-logo" loading="lazy" decoding="async" />
            </div>

            <div className="km-faq-side-divider" aria-hidden="true" />

            <h3 className="km-faq-side-heading">Need quick clarity?</h3>
            <p className="km-faq-side-text">
              We help homeowners, architects, and designers choose the right imported marble,
              granite, and natural stone with confidence.
            </p>
            <p className="km-faq-side-text">
              Get clarity on stone selection, slab inspection, pan-India delivery, and planning your
              Kishangarh showroom visit.
            </p>

            <button
              type="button"
              className="km-faq-visit-btn"
              onClick={handleOpenEnquiry}
            >
              Visit Showroom <span aria-hidden="true">&rarr;</span>
            </button>

            <Link to="/category/marble" className="km-faq-explore-link">
              Explore Marble Collection <span aria-hidden="true">&rarr;</span>
            </Link>
          </aside>

          {/* Right FAQ Accordion Panel */}
          <div className="km-faq-panel">
            <div className="faq-accordion">
              {HOME_FAQS.map((faq, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={index}
                    className={`faq-item ${isActive ? 'active' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-question-container"
                      onClick={() => toggleAccordion(index)}
                      aria-expanded={isActive}
                    >
                      <span className="faq-question">{faq.question}</span>
                      <span className={`faq-icon ${isActive ? 'open' : ''}`} aria-hidden="true">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </span>
                    </button>

                    <div
                      className="faq-answer-container"
                      style={{
                        maxHeight: isActive ? '340px' : '0px',
                        opacity: isActive ? 1 : 0
                      }}
                    >
                      <p className="faq-answer">{faq.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="km-faq-bottom-bar">
              <div className="km-faq-bottom-left">
                <span className="km-faq-qmark-icon" aria-hidden="true">
                  ?
                </span>
                <span>
                  Still have questions? Contact KM Stonex for showroom visit and stone selection
                  guidance.
                </span>
              </div>
              <button
                type="button"
                className="km-faq-contact-btn"
                onClick={handleOpenEnquiry}
              >
                Contact Us <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
