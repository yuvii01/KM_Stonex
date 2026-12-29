import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../utils/constants';
import { KM_APPLICATIONS } from '../utils/applications';
import { SEO_CONFIG } from '../utils/seo';
import '../styles/footer.css';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappMessage = encodeURIComponent(
    "Hi KM Stonex, I'd like to explore your natural stone collections and request details for my project."
  );
  const whatsappUrl = `https://wa.me/91${COMPANY_INFO.phone || '9256901351'}?text=${whatsappMessage}`;
  const mapsUrl = 'https://www.google.com/maps/dir//KM+Stonex,+Kali+Dungri,+Khatoli,+Rajasthan+305801/';
  const instagramUrl = SEO_CONFIG.socialLinks?.instagram || 'https://www.instagram.com/km_stonex';
  const facebookUrl = SEO_CONFIG.socialLinks?.facebook || 'https://www.facebook.com/kmstonex';
  const linkedinUrl = SEO_CONFIG.socialLinks?.linkedin || 'https://www.linkedin.com/company/kmstonex';

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setSubscribeStatus('Please enter a valid email address.');
      return;
    }
    setSubscribeStatus('Thank you for subscribing to KM Stonex updates.');
    setNewsletterEmail('');
  };

  return (
    <footer className="footer-v2">
      <div className="footer-v2-container">
        {/* Main 4-Column Top Grid */}
        <div className="footer-v2-grid">
          {/* Column 1: Brand, Contact & Socials */}
          <div className="footer-v2-col footer-v2-brand-col">
            <Link to="/" onClick={scrollToTop} className="footer-v2-logo-link" aria-label="KM Stonex Home">
              <div className="footer-v2-logo-wrap">
                <img src="/logo2.png" alt="KM Stonex" className="footer-v2-logo" loading="lazy" decoding="async" />
              </div>
            </Link>

            <p className="footer-v2-brand-headline">
              India&apos;s Trusted Dealer for<br />
              Premium Natural Stone &amp; Luxury Slabs
            </p>

            <ul className="contact-v2-list">
              <li>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="contact-link">
                  <svg className="contact-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{COMPANY_INFO.address || 'Kali Dungri, Khatoli, Kishangarh, Rajasthan 305801'}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY_INFO.email || 'sales@kmstonex.com'}`} className="contact-link">
                  <svg className="contact-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>{COMPANY_INFO.email || 'sales@kmstonex.com'}</span>
                </a>
              </li>
              <li>
                <a href={`tel:+91${COMPANY_INFO.phone || '9256901351'}`} className="contact-link">
                  <svg className="contact-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91-{COMPANY_INFO.phone || '9256901351'}</span>
                </a>
              </li>
              <li>
                <div className="contact-link">
                  <svg className="contact-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>Showroom: {COMPANY_INFO.businessHours || '10:00 AM - 7:00 PM'}</span>
                </div>
              </li>
            </ul>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-v2-ig-handle"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>Follow @km_stonex on Instagram</span>
            </a>

            <div className="social-v2-icons">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="KM Stonex on Instagram" title="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" aria-label="KM Stonex on YouTube" title="YouTube">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.17 1 12 1 12s0 3.83.42 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.83 23 12 23 12s0-3.83-.42-5.58z" />
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
                </svg>
              </a>
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="KM Stonex on Facebook" title="Facebook">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="KM Stonex on LinkedIn" title="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="KM Stonex on Google Maps" title="Google Maps">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
                  <line x1="8" y1="2" x2="8" y2="18" />
                  <line x1="16" y1="6" x2="16" y2="22" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Stone Collections */}
          <div className="footer-v2-col">
            <h3 className="footer-v2-heading">Stone Collections</h3>
            <ul className="footer-v2-list">
              <li><Link to="/category/marble?type=imported" onClick={scrollToTop}>Italian Marble</Link></li>
              <li><Link to="/category/marble?type=statuario" onClick={scrollToTop}>Statuario Marble</Link></li>
              <li><Link to="/category/granite" onClick={scrollToTop}>Granites Collection</Link></li>
              <li><Link to="/explore-luxury" onClick={scrollToTop}>Semi-Precious Stones</Link></li>
              <li><Link to="/category/exotic-marble" onClick={scrollToTop}>Exotic Marble Collection</Link></li>
              <li><Link to="/explore-luxury/stone/exotic-marble" onClick={scrollToTop}>Exotic Marble</Link></li>
              <li><Link to="/explore-luxury/stone/quartzite" onClick={scrollToTop}>Quartzite Stone</Link></li>
              <li><Link to="/category/other-natural-stones?type=travertine-limestone" onClick={scrollToTop}>Travertine &amp; Limestone</Link></li>
              <li><Link to="/explore-luxury/stone/quartz" onClick={scrollToTop}>Quartz Surfaces</Link></li>
              <li><Link to="/category/sandstone" onClick={scrollToTop}>Sandstone &amp; Wall Cladding</Link></li>
            </ul>
          </div>

          {/* Column 3: Applications & Buying Guides */}
          <div className="footer-v2-col">
            <h3 className="footer-v2-heading">Spaces &amp; Guides</h3>
            <ul className="footer-v2-list">
              {KM_APPLICATIONS.map((app) => (
                <li key={app.slug}>
                  <Link to={`/applications/${app.slug}`} onClick={scrollToTop}>
                    {app.name}
                  </Link>
                </li>
              ))}
              <li><Link to="/blogs/visiting-kishangarh-marble-market-complete-guide" onClick={scrollToTop}>Kishangarh Marble Guide</Link></li>
              <li><Link to="/blogs" onClick={scrollToTop}>The KM Stonex Journal</Link></li>
            </ul>
          </div>

          {/* Column 4: Subscribe & Featured Collection Card */}
          <div className="footer-v2-col footer-v2-subscribe-col">
            <h3 className="footer-v2-heading">Subscribe</h3>

            <form onSubmit={handleSubscribe} className="footer-v2-newsletter-form" noValidate>
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (subscribeStatus) setSubscribeStatus('');
                }}
                placeholder="Email address"
                aria-label="Email address for KM Stonex updates"
                className="footer-v2-newsletter-input"
              />
              <button
                type="submit"
                className="footer-v2-newsletter-btn"
                aria-label="Subscribe to newsletter"
                title="Subscribe"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>

            <p className="footer-v2-newsletter-note">
              {subscribeStatus || 'Follow our newsletter for new Italian lots, semi-precious slabs & project updates.'}
            </p>

            <Link to="/explore-luxury" onClick={scrollToTop} className="footer-v2-feature-card">
              <div className="footer-v2-feature-badge" aria-hidden="true">
                <img src="/logo2.png" alt="KM Stonex" className="footer-v2-feature-logo" loading="lazy" decoding="async" />
              </div>
              <div className="footer-v2-feature-copy">
                <strong className="footer-v2-feature-title">
                  Explore Luxury &amp; Rare Aura Collection
                </strong>
                <span className="footer-v2-feature-link">
                  Explore Collection <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>

            <Link
              to="/catalogs"
              onClick={scrollToTop}
              className="footer-v2-catalog-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              <span>View Catalogs</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Horizontal Band: Company & Trust */}
      <div className="footer-v2-band">
        <div className="footer-v2-band-inner">
          <h3 className="footer-v2-heading footer-v2-band-heading">Company &amp; Trust</h3>
          <nav className="footer-v2-band-links" aria-label="Company and Trust links">
            <Link to="/about" onClick={scrollToTop}>About KM Stonex</Link>
            <Link to="/projects" onClick={scrollToTop}>Projects Showcase</Link>
            <Link to="/blogs" onClick={scrollToTop}>Editorial Journal</Link>
            <Link to="/explore-luxury" onClick={scrollToTop}>Explore Luxury</Link>
            <Link to="/catalogs" onClick={scrollToTop}>Digital Catalogs</Link>
            <Link to="/get-quote" onClick={scrollToTop}>Experience Centre Visit</Link>
            <Link to="/get-quote" onClick={scrollToTop}>Request a Quote</Link>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram (@km_stonex)</a>
          </nav>
        </div>
      </div>

      {/* Bottom Solid Terracotta Copyright Bar */}
      <div className="footer-v2-bottom">
        <div className="footer-v2-bottom-container">
          <p className="footer-v2-copyright">
            Copyright &copy; {new Date().getFullYear()} KM Stonex. All Rights Reserved.
          </p>

          <div className="footer-v2-bottom-right">
            <div className="footer-v2-legal-links">
              <Link to="/" onClick={scrollToTop}>Sitemap</Link>
              <span aria-hidden="true">|</span>
              <Link to="/about" onClick={scrollToTop}>About &amp; Terms</Link>
              <span aria-hidden="true">|</span>
              <Link to="/get-quote" onClick={scrollToTop}>Request Quote</Link>
              <span aria-hidden="true">|</span>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="footer-v2-scroll-top"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
