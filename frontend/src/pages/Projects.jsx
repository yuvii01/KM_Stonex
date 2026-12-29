import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { getPageSEO } from '../utils/seo';
import { COMPANY_INFO, PROJECTS } from '../utils/constants';
import '../styles/Projects.css';

const PROJECT_PAGE_FILTERS = [
  { id: 'all', label: 'ALL' },
  { id: 'dining-area', label: 'DINING AREA' },
  { id: 'feature-wall', label: 'FEATURE WALL' },
  { id: 'flooring', label: 'FLOORING' },
  { id: 'staircase', label: 'STAIRCASE' },
  { id: 'stone-furniture', label: 'STONE FURNITURE' },
];

function FilterTabIcon({ id }) {
  switch (id) {
    case 'dining-area':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 11h18" />
          <path d="M5 11v8M19 11v8M9 11v4M15 11v4" />
          <path d="M8 7h8" />
        </svg>
      );
    case 'feature-wall':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <rect x="7" y="8" width="10" height="8" rx="1" />
        </svg>
      );
    case 'flooring':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
        </svg>
      );
    case 'staircase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20h4v-4h4v-4h4V8h4V4" />
          <path d="M4 20h16v-2" />
        </svg>
      );
    case 'stone-furniture':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 13V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5" />
          <path d="M2 13a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4H2v-4Z" />
          <path d="M5 17v2M19 17v2" />
        </svg>
      );
    case 'all':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 4l9 6.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M9 20v-6h6v6" />
        </svg>
      );
  }
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();

  const seo = getPageSEO('projects');
  const showroomUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${COMPANY_INFO.name}, ${COMPANY_INFO.address}`
  )}`;

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.pageTab === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  return (
    <div className="projects-page">
      <SEOHead
        pageKey="projects"
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
      />

      {/* Warm Editorial Hero */}
      <section className="pr-hero">
        <div className="pr-hero-inner">
          <h1 className="pr-hero-title">Luxury Marble &amp; Stone Projects in India</h1>
          <p className="pr-hero-subtitle">
            Discover real marble, onyx, travertine, and quartzite applications across luxury residences,
            feature walls, staircases, flooring, and bespoke interior spaces crafted from natural stone
            at {COMPANY_INFO.name}, Kishangarh.
          </p>

          <a
            href={showroomUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pr-showroom-btn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Visit Showroom</span>
          </a>

          <div className="pr-trust-row">
            <div className="pr-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
              <span>1,000+ Stone Varieties</span>
            </div>

            <div className="pr-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="1" y="3" width="15" height="13" rx="1" />
                <path d="M16 8h4l3 4v4h-7V8Z" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <span>Pan-India Dispatch</span>
            </div>

            <div className="pr-trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Showroom Visit Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Showcase Section */}
      <section className="pr-showcase-section" aria-label="Projects showcase gallery">
        <div className="pr-container">
          <div className="pr-filter-tabs" role="tablist" aria-label="Filter projects">
            {PROJECT_PAGE_FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pr-filter-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveFilter(tab.id)}
                >
                  <span className="pr-filter-tab-icon">
                    <FilterTabIcon id={tab.id} />
                  </span>
                  <span className="pr-filter-tab-label">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pr-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="pr-card"
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${project.title}`}
              >
                <div className="pr-card-img-wrap">
                  <img src={project.image}
                    alt={`${project.title} | ${project.applicationLabel}`}
                    loading="lazy" decoding="async" />
                </div>
                <h2 className="pr-card-caption">
                  {project.title} <span>| {project.applicationLabel}</span>
                </h2>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Dossier Modal */}
      {selectedProject && (
        <div
          className="pr-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pr-modal-title"
        >
          <div className="pr-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pr-modal-close-btn"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              ✕
            </button>

            <div className="pr-modal-image-col">
              <img src={selectedProject.image} alt={selectedProject.title} loading="lazy" decoding="async" />
              {selectedProject.stoneImage && (
                <div className="pr-modal-stone-chip">
                  <img src={selectedProject.stoneImage}
                    alt={selectedProject.stoneUsed} loading="lazy" decoding="async" />
                  <div>
                    <span>Stone Implemented</span>
                    <strong>{selectedProject.stoneUsed}</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="pr-modal-info-col">
              <span className="pr-modal-category">{selectedProject.applicationLabel}</span>
              <h3 id="pr-modal-title" className="pr-modal-title">
                {selectedProject.title}
              </h3>
              <div className="pr-modal-location">{selectedProject.location}</div>

              <p className="pr-modal-description">{selectedProject.description}</p>

              <div className="pr-specs-grid">
                <div className="pr-spec-item">
                  <h5>Primary Stone</h5>
                  <p>{selectedProject.stoneUsed}</p>
                </div>
                <div className="pr-spec-item">
                  <h5>Executed Area</h5>
                  <p>{selectedProject.area}</p>
                </div>
                <div className="pr-spec-item">
                  <h5>Completion</h5>
                  <p>{selectedProject.year}</p>
                </div>
                <div className="pr-spec-item">
                  <h5>Location</h5>
                  <p>{selectedProject.city}</p>
                </div>
              </div>

              <div className="pr-modal-cta-wrap">
                <button
                  type="button"
                  className="pr-modal-btn-primary"
                  onClick={() => {
                    const projectTitle = selectedProject.title;
                    const stoneName = selectedProject.stoneUsed;
                    setSelectedProject(null);
                    navigate('/get-quote', {
                      state: {
                        stone: stoneName,
                        projectReference: projectTitle,
                      },
                    });
                  }}
                >
                  Request Slab Quote
                </button>
                <button
                  type="button"
                  className="pr-modal-btn-secondary"
                  onClick={() => {
                    setSelectedProject(null);
                    navigate('/applications');
                  }}
                >
                  Explore Applications
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
