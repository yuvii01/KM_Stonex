import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COMPANY_INFO, GRANITE_TYPES, PROJECTS } from '../utils/constants';
import '../styles/pages.css';
import SEOHead from '../components/SEOHead';
import { getOrganizationSchema, getLocalBusinessSchema } from '../utils/seo';

import GraniteCarousel from './corousal/GraniteCorousal';
import MarbleCarousel from './corousal/MarbleCorousal';
import TilesCarousel from './corousal/IndianMarbleCorousal';
import IndianMarbleCarousel from './corousal/IndianMarbleCorousal';
import SandStoneCarousel from './corousal/SandStoneCorousal';

export default function Home() {
  const styles = {
    section: { backgroundColor: '#fdfbf8', padding: '50px 0', textAlign: 'center', overflow: 'hidden' },
  }; 
    const navigate = useNavigate();

  return (
    <>
      <SEOHead 
        pageKey="home"
        structured={{
          '@context': 'https://schema.org',
          '@graph': [
            getOrganizationSchema(),
            getLocalBusinessSchema()
          ]
        }}
      />
      <div className="rotate-on-load page home-page">
      {/* Hero Section */}
      <section className="hero">

        <div className="hero-background">
          <div className="gradient-bg"></div>
        </div>
      </section>



      <section>
        <GraniteCarousel />
      </section>


          <section>
        <MarbleCarousel />
      </section>

      <section>
        <IndianMarbleCarousel />
      </section>

    <section>
        <SandStoneCarousel />
      </section>
        <section className="cta-section">
        <div className="container">
          <h2 className='container_h2'>Ready to Transform Your Space?</h2>
          {/* <p>Let our experts help you choose the perfect stone for your project</p> */}
          <Link to="/get-quote" className="btn btn-light">
            Get In Touch Today
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div style={styles.section} className="container">

          <h2 style={{ fontSize: '40px', fontWeight: '300', marginBottom: '20px' }}>Popular Granite Types</h2>

          <p className="section-subtitle">Browse our collection of premium granite varieties</p>
          <div className="products-grid">
            {GRANITE_TYPES.slice(0, 6).map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-features">
                    {product.features.slice(0, 2).map((feature, idx) => (
                      <span key={idx} className="feature-tag">✓ {feature}</span>
                    ))}
                  </div>
                  <button 
                    className="get-quote-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate( `/get-quote?stone=${encodeURIComponent(product.name)}&image=${encodeURIComponent(product.image)}`);
                    }}
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      {/* <section className="recent-projects">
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
      </section> */}


      {/* Showroom Section */}
  <section className="showroom-section">
  <div className="container">
    <div className="showroom-content">
      <div className="showroom-text">
        <h2>Visit Our Showroom</h2>
        {/* <p>
          See our complete collection of premium granite samples. Our experts
          are ready to help you find the perfect stone for your project.
        </p> */}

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
            <p style={{display : 'flex' , alignItems : 'center' , justifyContent : 'left'}}>
              <a href={`tel:${COMPANY_INFO.phone}`}>+91-{COMPANY_INFO.phone}</a>
            </p>
          </div>
        </div>

        <Link to="/get-quote" style={{paddingInline : '30px'}} className="get-quote-btn">
          Contact Us
        </Link>
      </div>

      <div className="showroom-map">
        <div
          className="map-link"
          onClick={() =>
            window.open(
              "https://www.google.com/maps/dir//KM+Stonex,+Kali+Dungri,+Khatoli,+Rajasthan+305801/",
              "_blank"
            )
          }
          style={{ cursor: "pointer" }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.4872!2d74.8455201!3d26.6497679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39695ef1819f25f_!2sKM+Stonex!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
            width="100%"
            height="350"
            style={{
              border: 0,
              borderRadius: "12px",
              display: "block",
              pointerEvents: "none",
            }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="K.M Stonex Showroom Location"
          />
          <div className="map-overlay">
            <div className="map-overlay-content">
              <span className="map-pin-icon">📍</span>
              <span className="map-overlay-text">Open in Google Maps</span>
              <span className="map-overlay-address">
                K.M. Stonex, Khatoli, Kishangarh, Rajasthan 305801
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Call to Action */}
      
      </div>
    </>
  );
}
