import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-v2">
      <div className="footer-v2-container">
        <div className="footer-v2-grid">
          {/* Quick Links Column */}
          <div className="footer-v2-col quick-links-col">
            <h3 className="footer-v2-heading">QUICK LINKS</h3>
            <div className="quick-links-grid">
              <ul className="footer-v2-list">
                <li><Link to="/" onClick={scrollToTop}>Home</Link></li>
                <li><Link to="/about" onClick={scrollToTop}>The Atelier</Link></li>
                <li><Link to="/category/granite" onClick={scrollToTop}>Granites</Link></li>
                <li><Link to="/royal-gem-stones" onClick={scrollToTop}>Royal Gem Stones</Link></li>
                <li><Link to="/home-decor" onClick={scrollToTop}>Home Decor</Link></li>
              </ul>
              <ul className="footer-v2-list">
                <li><Link to="/application/interior" onClick={scrollToTop}>Interior Applications</Link></li>
                <li><Link to="/application/exterior" onClick={scrollToTop}>Exterior Applications</Link></li>
                <li><Link to="/get-quote" onClick={scrollToTop}>Contact Us</Link></li>
                <li><Link to="/blogs" onClick={scrollToTop}>Architectural Journal</Link></li>
                <li><Link to="/get-quote" onClick={scrollToTop}>Get Instant Quote</Link></li>
              </ul>
            </div>
          </div>

          {/* Collections Column */}
          <div className="footer-v2-col">
            <h3 className="footer-v2-heading">EXOTIC COLLECTIONS</h3>
            <ul className="footer-v2-list">
              <li><Link to="/category/marble?type=imported" onClick={scrollToTop}>Imported Marble</Link></li>
              <li><Link to="/category/granite" onClick={scrollToTop}>South Indian Granites</Link></li>
              <li><Link to="/category/marble?type=statuario" onClick={scrollToTop}>Italian Statuario</Link></li>
              <li><Link to="/category/sandstone" onClick={scrollToTop}>Kandla Grey Sandstone</Link></li>
              <li><Link to="/category/marble?type=indian" onClick={scrollToTop}>Makrana White Marble</Link></li>
              <li><Link to="/category/onyx" onClick={scrollToTop}>Translucent Onyx</Link></li>
              <li><Link to="/category/quartz" onClick={scrollToTop}>Calacatta Quartz</Link></li>
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className="footer-v2-col contact-col">
            <h3 className="footer-v2-heading">ATELIER & QUARRY HEADQUARTERS</h3>
            <ul className="contact-v2-list">
              <li>
                <a
                  href="https://www.google.com/maps/dir//KM+Stonex,+Kali+Dungri,+Khatoli,+Rajasthan+305801/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <svg className="contact-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>{COMPANY_INFO.address}</span>
                </a>
              </li>
              <li>
                <a href={`tel:+91${COMPANY_INFO.phone}`} className="contact-link">
                  <svg className="contact-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>+91-{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY_INFO.email}`} className="contact-link">
                  <svg className="contact-v2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
            </ul>
            <div className="social-v2-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.17 1 12 1 12s0 3.83.42 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.83 23 12 23 12s0-3.83-.42-5.58z"></path>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-v2-bottom">
        <div className="footer-v2-bottom-container">
          <p>
            &copy; Copyright {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. | Kishangarh, Rajasthan | <Link to="/about" onClick={scrollToTop}>Privacy Policy</Link> | <Link to="/about" onClick={scrollToTop}>Terms & Conditions</Link> | <Link to="/" onClick={scrollToTop}>Sitemap</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
