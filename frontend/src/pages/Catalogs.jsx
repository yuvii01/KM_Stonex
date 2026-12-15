import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { getBreadcrumbSchema } from '../utils/seo';
import { COMPANY_INFO } from '../utils/constants';
import {
  ITALIAN_MARBLE_CATALOGS,
  SIGNATURE_CATALOGS,
  downloadCatalogFile,
} from '../utils/catalogs';
import '../styles/Catalogs.css';

export default function Catalogs() {
  const [activeTab, setActiveTab] = useState('all');
  const [downloadingId, setDownloadingId] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState(null);
  const [downloadError, setDownloadError] = useState(null);
  const [pendingNoticeId, setPendingNoticeId] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCatalogClick = async (catalog) => {
    if (!catalog.pdfUrl) {
      setPendingNoticeId(catalog.id);
      return;
    }
    if (downloadingId) return;
    setPendingNoticeId(null);
    setDownloadError(null);
    setDownloadingId(catalog.id);
    setDownloadProgress(0);
    const result = await downloadCatalogFile(catalog.pdfUrl, catalog.fileName, (percent) => {
      setDownloadProgress(percent);
    });
    if (!result?.ok) {
      setDownloadError({ id: catalog.id, message: result?.error || 'Download failed.' });
    }
    setDownloadingId(null);
    setDownloadProgress(null);
  };

  const getWhatsAppCatalogUrl = (catalogTitle) =>
    `https://wa.me/91${COMPANY_INFO.phone || '9256901351'}?text=${encodeURIComponent(
      `Hi KM Stonex, please share the ${catalogTitle} PDF.`
    )}`;

  const renderCard = (catalog) => {
    const isPending = pendingNoticeId === catalog.id;
    const isDownloading = downloadingId === catalog.id;
    const hasPdf = Boolean(catalog.pdfUrl);

    return (
      <article
        key={catalog.id}
        className="km-cat-card"
        onClick={() => handleCatalogClick(catalog)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCatalogClick(catalog);
          }
        }}
      >
        <div className="km-cat-cover-wrap">
          <img
            src={catalog.coverImage}
            alt={catalog.title}
            className="km-cat-cover"
            loading="lazy"
          />
          <span className="km-cat-pill">{catalog.category}</span>
        </div>

        <div className="km-cat-body">
          <h3 className="km-cat-card-title">{catalog.title}</h3>
          <p className="km-cat-card-desc">{catalog.subtitle}</p>
          {catalog.fileSize && (
            <span className="km-cat-size">PDF • {catalog.fileSize}</span>
          )}

          <div className="km-cat-actions">
            {hasPdf ? (
              <>
                <button
                  type="button"
                  className="km-cat-download-btn"
                  disabled={isDownloading}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCatalogClick(catalog);
                  }}
                >
                  {isDownloading
                    ? downloadProgress !== null
                      ? `Downloading ${downloadProgress}%...`
                      : 'Downloading PDF...'
                    : 'Download Catalog PDF ↓'}
                </button>
                {downloadError?.id === catalog.id && (
                  <div
                    className="km-cat-pending-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>{downloadError.message}</span>
                  </div>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="km-cat-download-btn is-pending"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCatalogClick(catalog);
                  }}
                >
                  Download PDF ↓
                </button>
                {isPending && (
                  <div
                    className="km-cat-pending-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>PDF file awaiting upload.</span>
                    <a
                      href={getWhatsAppCatalogUrl(catalog.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get on WhatsApp →
                    </a>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <>
      <SEOHead
        pageKey="collections"
        title="Digital Stone Catalogs & Lookbooks | KM Stonex Kishangarh"
        description="Browse and download KM Stonex digital PDF catalogs: Beige, Black, Brown & General Italian Marble collections, KM Stonex General Catalogue, and Semi-Precious Stones."
        structured={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Catalogs', path: '/catalogs' },
        ])}
      />

      <div className="km-catalogs-page">
        {/* Hero Header */}
        <section className="km-catalogs-hero">
          <div className="km-catalogs-hero-inner">
            <span className="km-catalogs-eyebrow">KM STONEX DIGITAL LIBRARY</span>
            <h1 className="km-catalogs-title">Stone Collections &amp; PDF Catalogs</h1>
            <p className="km-catalogs-subtitle">
              Click any catalog below to download our curated digital lookbooks—featuring our Italian
              Marble editions (Beige, Black, Brown &amp; General), KM Stonex General Catalogue, and
              Semi-Precious Stones.
            </p>

            <div className="km-catalogs-tabs" role="tablist" aria-label="Filter catalog sections">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                className={`km-catalogs-tab ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All Catalogs ({ITALIAN_MARBLE_CATALOGS.length + SIGNATURE_CATALOGS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'italian'}
                className={`km-catalogs-tab ${activeTab === 'italian' ? 'active' : ''}`}
                onClick={() => setActiveTab('italian')}
              >
                Italian Marble ({ITALIAN_MARBLE_CATALOGS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'signature'}
                className={`km-catalogs-tab ${activeTab === 'signature' ? 'active' : ''}`}
                onClick={() => setActiveTab('signature')}
              >
                Signature Editions ({SIGNATURE_CATALOGS.length})
              </button>
            </div>
          </div>
        </section>

        <div className="km-catalogs-main">
          {/* Section 1: Italian Marble Catalogs */}
          {(activeTab === 'all' || activeTab === 'italian') && (
            <section className="km-catalogs-section" aria-labelledby="italian-catalogs-heading">
              <div className="km-catalogs-section-head">
                <span className="km-catalogs-section-eyebrow">ITALIAN MARBLE SERIES</span>
                <h2 id="italian-catalogs-heading" className="km-catalogs-section-title">
                  Italian Marble Catalogs
                </h2>
                <p className="km-catalogs-section-desc">
                  Explore {ITALIAN_MARBLE_CATALOGS.length} dedicated Italian marble volumes covering
                  Beige, Black, Brown, and the complete Italian Marbles General Catalogue.
                </p>
              </div>

              <div className="km-catalogs-grid km-catalogs-grid-4">
                {ITALIAN_MARBLE_CATALOGS.map(renderCard)}
              </div>
            </section>
          )}

          {/* Section 2: Signature & Luxury Catalogs */}
          {(activeTab === 'all' || activeTab === 'signature') && (
            <section className="km-catalogs-section" aria-labelledby="signature-catalogs-heading">
              <div className="km-catalogs-section-head">
                <span className="km-catalogs-section-eyebrow">SIGNATURE &amp; LUXURY EDITIONS</span>
                <h2 id="signature-catalogs-heading" className="km-catalogs-section-title">
                  General &amp; Semi-Precious Catalogs
                </h2>
                <p className="km-catalogs-section-desc">
                  Our dedicated volumes for the KM Stonex General Catalogue and translucent
                  Semi-Precious Stones collection.
                </p>
              </div>

              <div className="km-catalogs-grid km-catalogs-grid-4">
                {SIGNATURE_CATALOGS.map(renderCard)}
              </div>
            </section>
          )}

          {/* Bottom Showroom / Custom Request Banner */}
          <section className="km-catalogs-cta-banner">
            <div>
              <h2>Need Physical Slab Samples or Custom Project Lots?</h2>
              <p>
                Connect with our Kishangarh specialists for live lot videos, slab pricing, or
                tailored architectural lookbooks.
              </p>
            </div>
            <Link to="/get-quote" className="km-catalogs-cta-btn">
              Request Custom Quote →
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
