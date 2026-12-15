import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import TextSearchModal from './TextSearchModal';
import { KM_APPLICATIONS } from '../utils/applications';
import '../styles/header.css';

export default function Header() {
  const location = useLocation();
  const isRoyalPage =
    location.pathname.includes('/explore-luxury') ||
    location.pathname.includes('/royal-gem-stones');
  const isBlogDetailPage =
    (location.pathname.startsWith('/blogs/') || location.pathname.startsWith('/blog/')) &&
    location.pathname !== '/blogs';

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isApplicationsOpen, setIsApplicationsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isTextSearchOpen, setIsTextSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  const navRef = useRef(null);
  const buttonRef = useRef(null);
  const hoverCloseTimersRef = useRef({ products: null, applications: null });

  const openDesktopMenu = (menuKey) => {
    if (window.innerWidth <= 960) return;
    if (hoverCloseTimersRef.current[menuKey]) {
      clearTimeout(hoverCloseTimersRef.current[menuKey]);
      hoverCloseTimersRef.current[menuKey] = null;
    }
    if (menuKey === 'products') {
      if (hoverCloseTimersRef.current.applications) {
        clearTimeout(hoverCloseTimersRef.current.applications);
        hoverCloseTimersRef.current.applications = null;
      }
      setIsApplicationsOpen(false);
      setIsProductsOpen(true);
    } else {
      if (hoverCloseTimersRef.current.products) {
        clearTimeout(hoverCloseTimersRef.current.products);
        hoverCloseTimersRef.current.products = null;
      }
      setIsProductsOpen(false);
      setIsApplicationsOpen(true);
    }
  };

  const scheduleDesktopMenuClose = (menuKey) => {
    if (window.innerWidth <= 960) return;
    if (hoverCloseTimersRef.current[menuKey]) {
      clearTimeout(hoverCloseTimersRef.current[menuKey]);
    }
    hoverCloseTimersRef.current[menuKey] = setTimeout(() => {
      if (menuKey === 'products') setIsProductsOpen(false);
      else setIsApplicationsOpen(false);
      hoverCloseTimersRef.current[menuKey] = null;
    }, 120);
  };

  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice search is not supported in this browser. Please type your search query.');
      setIsTextSearchOpen(true);
      return;
    }
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const rawTranscript =
          event.results && event.results[0] && event.results[0][0]
            ? event.results[0][0].transcript
            : '';
        const transcript = rawTranscript
          .trim()
          .replace(/^[.,!?;:।'"`\s]+|[.,!?;:।'"`\s]+$/g, '')
          .replace(/\s+/g, ' ');
        if (transcript) {
          setSearchQuery(transcript);
          setIsTextSearchOpen(true);
        }
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      setIsTextSearchOpen(true);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setIsMenuOpen(false);
        setIsApplicationsOpen(false);
        setIsProductsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedInsideNav = navRef.current && navRef.current.contains(event.target);
      const clickedHamburger = buttonRef.current && buttonRef.current.contains(event.target);

      if (!clickedInsideNav && !clickedHamburger) {
        setIsMenuOpen(false);
        setIsApplicationsOpen(false);
        setIsProductsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isMenuOpen && window.innerWidth <= 960) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('km-mobile-nav-open');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('km-mobile-nav-open');
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('km-mobile-nav-open');
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const timers = hoverCloseTimersRef.current;
    return () => {
      if (timers.products) clearTimeout(timers.products);
      if (timers.applications) clearTimeout(timers.applications);
    };
  }, []);

  const closeMenus = () => {
    if (hoverCloseTimersRef.current.products) {
      clearTimeout(hoverCloseTimersRef.current.products);
      hoverCloseTimersRef.current.products = null;
    }
    if (hoverCloseTimersRef.current.applications) {
      clearTimeout(hoverCloseTimersRef.current.applications);
      hoverCloseTimersRef.current.applications = null;
    }
    setIsMenuOpen(false);
    setIsApplicationsOpen(false);
    setIsProductsOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => {
      const next = !prev;
      if (!next) {
        setIsApplicationsOpen(false);
        setIsProductsOpen(false);
      }
      return next;
    });
  };

  const toggleApplications = () => {
    setIsApplicationsOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsProductsOpen(false);
      }
      return next;
    });
  };

  const toggleProducts = () => {
    setIsProductsOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsApplicationsOpen(false);
      }
      return next;
    });
  };

  const handleOpenEnquiry = () => {
    closeMenus();
    window.dispatchEvent(new CustomEvent('km:open-enquiry'));
  };

  const isHomeActive = location.pathname === '/';
  const isItalianMarbleActive =
    location.pathname === '/category/marble' && location.search.includes('type=imported');
  const isCollectionsActive =
    !isItalianMarbleActive &&
    (location.pathname.startsWith('/category/') ||
      location.pathname.startsWith('/explore-luxury') ||
      location.pathname.startsWith('/royal-gem-stones') ||
      location.pathname.startsWith('/products/'));
  const isApplicationsActive =
    location.pathname.startsWith('/applications') || location.pathname.startsWith('/application/');
  const isProjectsActive = location.pathname === '/projects';
  const isBlogsActive = location.pathname.startsWith('/blogs') || location.pathname.startsWith('/blog/');
  const isAboutActive = location.pathname === '/about';

  return (
    <>
      <div
        className="page-scroll-progress-bar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '3px',
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #9e4736 0%, #cf7a63 50%, #d4af37 100%)',
          boxShadow: '0 0 8px rgba(158, 71, 54, 0.45)',
          zIndex: 999999,
          transition: 'width 0.08s ease-out',
          pointerEvents: 'none'
        }}
      />

      <header
        className={`header ${isScrolled ? 'scrolled' : ''} ${isRoyalPage ? 'royal-theme' : ''} ${
          isBlogDetailPage ? 'black-stone-header' : ''
        }`}
      >
        <div className="header-container">
          <div className="logo-div">
            <Link to="/" className="logo" onClick={closeMenus} aria-label="KM Stonex Home">
              <img
                src={isRoyalPage ? '/logo_white.png' : '/logo2.png'}
                alt="KM Stonex Logo"
                className={`logo-img ${isRoyalPage ? 'is-scrolled-logo' : ''}`}
              />
            </Link>
          </div>

          <nav ref={navRef} className={`nav ${isMenuOpen ? 'active' : ''}`} aria-label="Main Navigation">
            <div className="search-bar-container mobile-search-bar">
              <input
                type="text"
                className="search-bar-input"
                placeholder={isListening ? 'Listening...' : 'Search stones...'}
                style={{ outline: 'none', border: 'none', boxShadow: 'none' }}
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (val.trim().length > 0) {
                    setIsTextSearchOpen(true);
                  } else {
                    setIsTextSearchOpen(false);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim().length > 0) {
                    setIsTextSearchOpen(true);
                    closeMenus();
                  }
                }}
              />
              <button
                type="button"
                className={`mic-icon-container ${isListening ? 'listening' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  startVoiceSearch();
                }}
                title="Voice Search"
                aria-label="Voice Search"
              >
                <svg
                  className="mic-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                </svg>
              </button>
            </div>

            <Link
              to="/"
              className={`nav-link ${isHomeActive ? 'is-active' : ''}`}
              onClick={() => {
                closeMenus();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Home
            </Link>

            <div
              className="nav-item dropdown"
              onMouseEnter={() => openDesktopMenu('products')}
              onMouseLeave={() => scheduleDesktopMenuClose('products')}
            >
              <span
                className={`nav-link dropdown-toggle ${isProductsOpen ? 'active' : ''} ${
                  isCollectionsActive ? 'is-active' : ''
                }`}
                onClick={toggleProducts}
                role="button"
                aria-expanded={isProductsOpen}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleProducts();
                  }
                }}
              >
                <span>Collections</span>
                <svg
                  className={`dropdown-chevron ${isProductsOpen ? 'open' : ''}`}
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>

              <div className={`dropdown-menu mega-menu products-mega-menu ${isProductsOpen ? 'show' : ''}`}>
                <div className="mega-menu-column">
                  <h3 className="mega-menu-heading">Architectural Stones</h3>

                  <Link to="/category/granite" onClick={closeMenus} className="mega-menu-subheading-link">
                    Granite &rsaquo;
                  </Link>
                  <Link to="/category/granite?type=south" onClick={closeMenus}>
                    South India Granites
                  </Link>
                  <Link to="/category/granite?type=alaska" onClick={closeMenus}>
                    Alaska Granite
                  </Link>

                  <Link to="/category/sandstone" onClick={closeMenus} className="mega-menu-subheading-link">
                    Sandstone &rsaquo;
                  </Link>
                  <Link to="/category/sandstone?type=kandla_grey" onClick={closeMenus}>
                    Kandla Grey
                  </Link>

                  <Link
                    to="/category/other-natural-stones"
                    onClick={closeMenus}
                    className="mega-menu-subheading-link"
                  >
                    Other Natural Stones &rsaquo;
                  </Link>
                  <Link to="/category/other-natural-stones?type=limestone" onClick={closeMenus}>
                    Limestone
                  </Link>
                  <Link to="/category/other-natural-stones?type=slate_stone" onClick={closeMenus}>
                    Slate Stone
                  </Link>
                  <Link to="/category/other-natural-stones?type=basalt" onClick={closeMenus}>
                    Basalt
                  </Link>
                </div>

                <div className="mega-menu-column">
                  <h3 className="mega-menu-heading">Marble &amp; Luxury</h3>

                  <Link to="/category/marble" onClick={closeMenus} className="mega-menu-subheading-link">
                    Marble &rsaquo;
                  </Link>
                  <Link to="/category/marble?type=imported" onClick={closeMenus}>
                    Imported Marble
                  </Link>
                  <Link to="/category/marble?type=indian" onClick={closeMenus}>
                    Indian Marble
                  </Link>

                  <Link to="/explore-luxury" onClick={closeMenus} className="mega-menu-subheading-link">
                    Explore Luxury &rsaquo;
                  </Link>
                  <Link to="/explore-luxury" onClick={closeMenus}>
                    Semi-Precious Stones
                  </Link>
                  <Link to="/explore-luxury/stone/exotic-marble" onClick={closeMenus}>
                    Exotic Marble
                  </Link>
                  <Link to="/explore-luxury/stone/quartzite" onClick={closeMenus}>
                    Quartzite
                  </Link>
                  <Link to="/explore-luxury/stone/quartz" onClick={closeMenus}>
                    Quartz
                  </Link>
                  <Link to="/explore-luxury/stone/onyx" onClick={closeMenus}>
                    Onyx
                  </Link>
                </div>

                <div className="mega-menu-column">
                  <h3 className="mega-menu-heading">Green Landscaping</h3>

                  <Link
                    to="/category/paving-landscape?type=cobbles"
                    onClick={closeMenus}
                    className="mega-menu-subheading-link"
                  >
                    Cobbles &rsaquo;
                  </Link>
                  <Link to="/category/paving-landscape?type=cobbles-granite" onClick={closeMenus}>
                    Granite Cobbles
                  </Link>
                  <Link to="/category/paving-landscape?type=cobbles-sandstone" onClick={closeMenus}>
                    Sandstone Cobbles
                  </Link>

                  <Link
                    to="/category/paving-landscape?type=pavers"
                    onClick={closeMenus}
                    className="mega-menu-subheading-link"
                  >
                    Bricks and Pavers &rsaquo;
                  </Link>
                  <Link to="/category/paving-landscape?type=pavers-sandstone" onClick={closeMenus}>
                    Sandstone
                  </Link>
                  <Link to="/category/paving-landscape?type=pavers-granite" onClick={closeMenus}>
                    Granite
                  </Link>
                  <Link to="/category/paving-landscape?type=pavers-marble" onClick={closeMenus}>
                    Marble
                  </Link>

                  <Link
                    to="/category/paving-landscape?type=stones"
                    onClick={closeMenus}
                    className="mega-menu-subheading-link"
                  >
                    Stones &amp; Others &rsaquo;
                  </Link>
                  <Link to="/category/paving-landscape?type=stones-pebbles" onClick={closeMenus}>
                    Landscaping Pebbles
                  </Link>
                </div>
              </div>
            </div>

            <Link
              to="/category/marble?type=imported"
              className={`nav-link ${isItalianMarbleActive ? 'is-active' : ''}`}
              onClick={closeMenus}
            >
              Italian Marble
            </Link>

            <div
              className="nav-item dropdown"
              onMouseEnter={() => openDesktopMenu('applications')}
              onMouseLeave={() => scheduleDesktopMenuClose('applications')}
            >
              <span
                className={`nav-link dropdown-toggle ${isApplicationsOpen ? 'active' : ''} ${
                  isApplicationsActive ? 'is-active' : ''
                }`}
                onClick={toggleApplications}
                role="button"
                aria-expanded={isApplicationsOpen}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleApplications();
                  }
                }}
              >
                <span>Applications</span>
                <svg
                  className={`dropdown-chevron ${isApplicationsOpen ? 'open' : ''}`}
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>

              <div className={`dropdown-menu mega-menu applications-mega-menu ${isApplicationsOpen ? 'show' : ''}`}>
                <div className="apps-menu-header">
                  <h3 className="mega-menu-heading">Spaces &amp; Applications</h3>
                  <Link to="/applications" onClick={closeMenus} className="apps-menu-view-all">
                    Explore All Spaces &rarr;
                  </Link>
                </div>
                <div className="apps-menu-grid">
                  {KM_APPLICATIONS.map((app) => (
                    <Link
                      key={app.slug}
                      to={`/applications/${app.slug}`}
                      onClick={closeMenus}
                      className="apps-menu-card"
                    >
                      <img
                        src={app.image}
                        alt={app.name}
                        className="apps-menu-thumb"
                        loading="lazy"
                      />
                      <span className="apps-menu-meta">
                        <span className="apps-menu-title">{app.name}</span>
                        <span className="apps-menu-desc">{app.recommendedFinishes}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/projects"
              className={`nav-link ${isProjectsActive ? 'is-active' : ''}`}
              onClick={closeMenus}
            >
              Projects
            </Link>

            <Link
              to="/blogs"
              className={`nav-link ${isBlogsActive ? 'is-active' : ''}`}
              onClick={closeMenus}
            >
              Blog
            </Link>

            <Link
              to="/about"
              className={`nav-link ${isAboutActive ? 'is-active' : ''}`}
              onClick={closeMenus}
            >
              About
            </Link>

            <button
              type="button"
              className="nav-link cta-button mobile-enquiry-btn"
              onClick={handleOpenEnquiry}
            >
              Enquiry Now
            </button>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="km-nav-search-btn"
              onClick={() => {
                closeMenus();
                setIsTextSearchOpen(true);
              }}
              aria-label="Search stones"
              title="Search Stones"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <button
              type="button"
              className="km-nav-enquiry-btn"
              onClick={handleOpenEnquiry}
            >
              Enquiry Now
            </button>

            <button
              ref={buttonRef}
              type="button"
              className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              <span className="km-hamburger-line" />
              <span className="km-hamburger-line" />
              <span className="km-hamburger-line" />
            </button>
          </div>
        </div>

        <TextSearchModal
          isOpen={isTextSearchOpen}
          onClose={() => {
            setIsTextSearchOpen(false);
            setSearchQuery('');
          }}
          initialQuery={searchQuery}
          onQueryChange={(newQuery) => {
            setSearchQuery(newQuery);
            if (newQuery.trim().length === 0) {
              setIsTextSearchOpen(false);
            }
          }}
          onVoiceSearch={startVoiceSearch}
          isListening={isListening}
        />
      </header>
    </>
  );
}
