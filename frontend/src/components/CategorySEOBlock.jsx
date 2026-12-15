import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CategorySEOBlock.css';

export default function CategorySEOBlock({
  tag = 'Kishangarh Direct Stone Atelier',
  title,
  intro,
  cards = [],
  dark = false,
}) {
  return (
    <section className={`km-seo-block ${dark ? 'km-seo-dark' : ''}`}>
      <div className="km-seo-inner">
        <div className="km-seo-header">
          <span className="km-seo-tag">{tag}</span>
          {title && <h2 className="km-seo-title">{title}</h2>}
          {intro && <p className="km-seo-intro">{intro}</p>}
        </div>

        {cards.length > 0 && (
          <div className="km-seo-grid">
            {cards.map((card, idx) => (
              <div key={idx} className="km-seo-card">
                <h3>{card.heading}</h3>
                <p>{card.text}</p>
                {card.link && (
                  <Link to={card.link} className="km-seo-link">
                    {card.linkLabel || 'Explore Collection'} &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
