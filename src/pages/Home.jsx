import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, GRANITE_TYPES, PROJECTS } from '../utils/constants';
import '../styles/pages.css';
import StoneCarousel from './StoneCorousal';

export default function Home() {
  return (
    <div className="page home-page">
      {/* Hero Section */}
      <section className="hero">
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="/header.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Premium Granite Supplier</h1>
          <p className="hero-subtitle">Quality Stone Solutions for Your Dreams</p>
          <p className="hero-description">
            Welcome to KM Stonex - India's trusted granite supplier with 40+ years of excellence in premium imported granite, offering 600+ varieties of stones.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              Explore Products
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Get Quote
            </Link>
          </div>
        </div>
        <div className="hero-background">
          <div className="gradient-bg"></div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose KM Stonex?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Premium Quality</h3>
              <p>Sourced directly from quarries with strict quality control standards</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Expert Team</h3>
              <p>40+ years of experience in stone industry with skilled professionals</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Direct supplier advantage allows us to offer competitive pricing</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Quick processing and nationwide delivery with proper packaging</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <StoneCarousel/>
      </section>


      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <h2>Popular Granite Types</h2>
          <p className="section-subtitle">Browse our collection of premium granite varieties</p>
          <div className="products-grid">
            {GRANITE_TYPES.slice(0, 4).map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-price">${product.pricePerSqft}/sq ft</p>
                  <p className="product-description">{product.description}</p>
                  <div className="product-features">
                    {product.features.slice(0, 2).map((feature, idx) => (
                      <span key={idx} className="feature-tag">✓ {feature}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all-center">
            <Link to="/products" className="btn btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="recent-projects">
        <div className="container">
          <h2>Recent Projects</h2>
          <p className="section-subtitle">Showcasing our finest granite installations</p>
          <div className="projects-grid">
            {PROJECTS.slice(0, 4).map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p className="project-location">📍 {project.location}</p>
                  <p className="project-type">Granite: {project.graniteType}</p>
                  <p className="project-area">Area: {project.area}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Section */}
      <section className="showroom-section">
        <div className="container">
          <div className="showroom-content">
            <div className="showroom-text">
              <h2>Visit Our Showroom</h2>
              <p>See our complete collection of premium granite samples. Our experts are ready to help you find the perfect stone for your project.</p>
              
              <div className="showroom-info">
                <div className="info-item">
                  <span className="info-label">📍 Location:</span>
                  <p>{COMPANY_INFO.address}</p>
                </div>
                <div className="info-item">
                  <span className="info-label">🕐 Hours:</span>
                  <p>{COMPANY_INFO.businessHours}</p>
                </div>
                <div className="info-item">
                  <span className="info-label">📞 Call Us:</span>
                  <p><a href={`tel:${COMPANY_INFO.phone}`}>{COMPANY_INFO.phone}</a></p>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary">
                Schedule a Visit
              </Link>
            </div>
            <div className="showroom-map">
              <div className="map-placeholder">
                <p>📍 Kali Dungri, Khatoli, Kishangarh, Rajasthan</p>
                <p style={{ marginTop: '10px', fontSize: '12px' }}>Map will be displayed here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Transform Your Space?</h2>
          <p>Let our experts help you choose the perfect granite for your project</p>
          <Link to="/contact" className="btn btn-light">
            Get In Touch Today
          </Link>
        </div>
      </section>
    </div>
  );
}
