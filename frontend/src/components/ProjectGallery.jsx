import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../utils/constants';
import '../styles/ProjectGallery.css';

const HOME_PROJECT_TABS = [
  { id: 'feature-walls', label: 'Feature Walls' },
  { id: 'flooring', label: 'Flooring' },
  { id: 'staircases', label: 'Staircases' },
  { id: 'dining-spaces', label: 'Dining Spaces' },
  { id: 'luxury-interiors', label: 'Luxury Interiors' },
];

function TabIcon({ id }) {
  switch (id) {
    case 'feature-walls':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <rect x="7" y="8" width="10" height="8" rx="1" />
        </svg>
      );
    case 'flooring':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
        </svg>
      );
    case 'staircases':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20h4v-4h4v-4h4V8h4V4" />
          <path d="M4 20h16v-2" />
        </svg>
      );
    case 'dining-spaces':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 11h18" />
          <path d="M5 11v8M19 11v8M9 11v4M15 11v4" />
          <path d="M8 7h8" />
        </svg>
      );
    case 'luxury-interiors':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 13V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5" />
          <path d="M2 13a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4H2v-4Z" />
          <path d="M5 17v2M19 17v2" />
        </svg>
      );
  }
}

export default function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();

  const displayedProjects = useMemo(() => {
    if (activeTab === 'all') {
      return PROJECTS.filter((project) => project.featuredOnHome).slice(0, 3);
    }
    const matching = PROJECTS.filter((project) => project.homeTab === activeTab);
    return matching.slice(0, 3);
  }, [activeTab]);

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

  const handleTabClick = (tabId) => {
    setActiveTab((prev) => (prev === tabId ? 'all' : tabId));
  };

  return (
    <section className="project-gallery-section" aria-labelledby="pg-heading">
      <div className="pg-container">
        <div className="pg-header">
          <span className="pg-eyebrow">PROJECTS</span>
          <h2 id="pg-heading" className="pg-title">
            Luxury Marble &amp; Stone Projects in India
          </h2>
          <p className="pg-subtitle">
            Explore real applications of imported marble, onyx, travertine, and premium natural stones
            across feature walls, flooring, staircases, dining spaces, and luxury interiors.
          </p>
        </div>

        <div className="pg-filter-bar" role="tablist" aria-label="Filter projects by application">
          {HOME_PROJECT_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`pg-filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleTabClick(tab.id)}
              >
                <span className="pg-filter-icon">
                  <TabIcon id={tab.id} />
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="pg-grid">
          {displayedProjects.map((project) => (
            <article
              key={project.id}
              className="pg-card"
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View project details for ${project.title}`}
            >
              <div className="pg-card-img-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
              </div>

              <div className="pg-card-body">
                <h3 className="pg-card-title">{project.title}</h3>
                <div className="pg-card-footer">
                  <span className="pg-card-meta">
                    {project.category} · {project.city}
                  </span>
                  <span className="pg-view-link">
                    View Project <span aria-hidden="true">→</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="pg-bottom-cta">
          <Link to="/projects" className="pg-view-all-btn">
            View All Projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {selectedProject && (
        <div
          className="pg-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pg-modal-title"
        >
          <div className="pg-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pg-modal-close-btn"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              ✕
            </button>

            <div className="pg-modal-image-col">
              <img src={selectedProject.image} alt={selectedProject.title} loading="lazy" decoding="async" />
              {selectedProject.stoneImage && (
                <div className="pg-modal-stone-chip">
                  <img
                    src={selectedProject.stoneImage}
                    alt={selectedProject.stoneUsed}
                  />
                  <div>
                    <span>Stone Implemented</span>
                    <strong>{selectedProject.stoneUsed}</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="pg-modal-info-col">
              <span className="pg-modal-category">{selectedProject.applicationLabel}</span>
              <h3 id="pg-modal-title" className="pg-modal-title">
                {selectedProject.title}
              </h3>
              <div className="pg-modal-location">{selectedProject.location}</div>

              <p className="pg-modal-description">{selectedProject.description}</p>

              <div className="pg-specs-grid">
                <div className="pg-spec-item">
                  <h5>Primary Stone</h5>
                  <p>{selectedProject.stoneUsed}</p>
                </div>
                <div className="pg-spec-item">
                  <h5>Executed Area</h5>
                  <p>{selectedProject.area}</p>
                </div>
                <div className="pg-spec-item">
                  <h5>Completion</h5>
                  <p>{selectedProject.year}</p>
                </div>
                <div className="pg-spec-item">
                  <h5>Location</h5>
                  <p>{selectedProject.city}</p>
                </div>
              </div>

              <div className="pg-modal-cta-wrap">
                <button
                  type="button"
                  className="pg-modal-btn-primary"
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
                  className="pg-modal-btn-secondary"
                  onClick={() => {
                    setSelectedProject(null);
                    navigate('/projects');
                  }}
                >
                  Explore All Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
