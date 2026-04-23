import React from 'react';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="footer-logo-icon">KM</div>
              <span>KM Stonex</span>
            </div>
            <p className="footer-tagline">{COMPANY_INFO.tagline}</p>
            <p className="footer-description">{COMPANY_INFO.description}</p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/products">Granite Types</a></li>
              <li><a href="/projects">Projects</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/faqs">FAQs</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact</h3>
            <div className="footer-contact">
              <p>
                <strong>Address:</strong><br />
                {COMPANY_INFO.address}
              </p>
              <p>
                <strong>Phone:</strong><br />
                <a href={`tel:${COMPANY_INFO.phone}`}>{COMPANY_INFO.phone}</a>
              </p>
              <p>
                <strong>Email:</strong><br />
                <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
              </p>
            </div>
          </div>

          <div className="footer-section">
            <h3>Hours</h3>
            <p>{COMPANY_INFO.businessHours}</p>
            <div className="social-links">
              <a href="#" aria-label="WhatsApp">
                <i className="icon">📱</i>
              </a>
              <a href="#" aria-label="Phone">
                <i className="icon">☎️</i>
              </a>
              <a href="#" aria-label="Email">
                <i className="icon">✉️</i>
              </a>
              <a href="#" aria-label="Location">
                <i className="icon">📍</i>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 KM Stonex. All rights reserved. | Premium Granite Supplier</p>
        </div>
      </div>
    </footer>
  );
}
