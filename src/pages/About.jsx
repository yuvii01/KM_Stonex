import React from 'react';
import { COMPANY_INFO } from '../utils/constants';
import '../styles/pages.css';

export default function About() {
  return (
    <div className="page about-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>About KM Stonex</h1>
          <p>India's Premium Granite Supplier</p>
        </div>
      </section>

      {/* Company Story */}
      <section className="company-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Story</h2>
              <p>
                Founded in 2008, KM Stonex has grown to become one of the most trusted granite suppliers in India. 
                Located in the heart of Kishangarh, Rajasthan - the granite capital of India - we have direct access 
                to the finest quarries and have built a reputation for quality, reliability, and exceptional service.
              </p>
              <p>
                With over 40 years of combined experience in the stone industry, our team brings expertise and 
                dedication to every project. We believe in building long-term relationships with our clients through 
                consistent quality and honest business practices.
              </p>
              <p>
                Today, KM Stonex serves residential, commercial, and industrial clients across India and beyond, 
                delivering not just stone, but premium solutions for spaces that matter.
              </p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">
                <p>📸 Company Photo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To provide premium quality granite and exceptional customer service that transforms spaces 
                into beautiful, durable, and lasting installations.
              </p>
            </div>
            <div className="vision-card">
              <div className="card-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>
                To be the leading granite supplier in India, recognized for quality, innovation, and customer 
                satisfaction in the natural stone industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">💎</div>
              <h3>Quality</h3>
              <p>We never compromise on quality. Every stone is carefully selected and inspected to meet the highest standards.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Integrity</h3>
              <p>Honest dealings, transparent pricing, and ethical business practices are the foundation of our relationships.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚡</div>
              <h3>Excellence</h3>
              <p>We strive for excellence in every aspect - from product quality to customer service to timely delivery.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>We practice responsible quarrying and support sustainable practices in the stone industry.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Innovation</h3>
              <p>We continuously innovate in cutting, finishing, and delivery methods to serve you better.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Customer Focus</h3>
              <p>Your satisfaction is our priority. We listen, understand, and deliver solutions tailored to your needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="achievements">
        <div className="container">
          <h2>Our Achievements</h2>
          <div className="achievements-grid">
            <div className="achievement">
              <div className="achievement-icon">🏆</div>
              <h4>40+ Years</h4>
              <p>Combined industry experience</p>
            </div>
            <div className="achievement">
              <div className="achievement-icon">🌍</div>
              <h4>600+ Varieties</h4>
              <p>Premium stone selections</p>
            </div>
            <div className="achievement">
              <div className="achievement-icon">👥</div>
              <h4>10,000+ Clients</h4>
              <p>Satisfied customers worldwide</p>
            </div>
            <div className="achievement">
              <div className="achievement-icon">📍</div>
              <h4>500+ Projects</h4>
              <p>Completed installations</p>
            </div>
            <div className="achievement">
              <div className="achievement-icon">🌟</div>
              <h4>5-Star Rating</h4>
              <p>Customer satisfaction</p>
            </div>
            <div className="achievement">
              <div className="achievement-icon">✅</div>
              <h4>100% Quality</h4>
              <p>Guaranteed standards</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <h2>Our Team</h2>
          <p className="section-subtitle">Experienced professionals dedicated to your satisfaction</p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image">👨‍💼</div>
              <h4>Granite Experts</h4>
              <p>With decades of industry experience</p>
            </div>
            <div className="team-member">
              <div className="member-image">👩‍🔧</div>
              <h4>Installation Specialists</h4>
              <p>Professional installation and finishing</p>
            </div>
            <div className="team-member">
              <div className="member-image">👨‍💻</div>
              <h4>Customer Support</h4>
              <p>Always ready to assist you</p>
            </div>
            <div className="team-member">
              <div className="member-image">👩‍🏭</div>
              <h4>Quality Inspectors</h4>
              <p>Strict quality control standards</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Kishangarh */}
      <section className="location-section">
        <div className="container">
          <h2>Why Kishangarh?</h2>
          <p className="section-subtitle">The Granite Capital of India</p>
          <div className="location-features">
            <div className="feature">
              <span className="feature-number">1</span>
              <h4>Direct Quarry Access</h4>
              <p>Located in the heart of India's premier granite region</p>
            </div>
            <div className="feature">
              <span className="feature-number">2</span>
              <h4>Best Prices</h4>
              <p>Direct supplier advantage allows competitive pricing</p>
            </div>
            <div className="feature">
              <span className="feature-number">3</span>
              <h4>Quality Assurance</h4>
              <p>Strict control over sourcing and processing</p>
            </div>
            <div className="feature">
              <span className="feature-number">4</span>
              <h4>Fast Processing</h4>
              <p>Quick turnaround time for orders</p>
            </div>
            <div className="feature">
              <span className="feature-number">5</span>
              <h4>Wide Variety</h4>
              <p>Access to 600+ premium stone varieties</p>
            </div>
            <div className="feature">
              <span className="feature-number">6</span>
              <h4>Expertise</h4>
              <p>Years of experience in stone industry</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Start Your Project?</h2>
          <p>Contact us today for a consultation and quotation</p>
          <a href="/contact" className="btn btn-primary">Get In Touch</a>
        </div>
      </section>
    </div>
  );
}
