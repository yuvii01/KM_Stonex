import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/ApplicationsSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseSection({
  id,
  eyebrow,
  title,
  subtitle,
  items,
  getPath,
  ctaLabel = 'Explore Collection',
}) {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (gridRef.current && gridRef.current.children.length > 0) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 86%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="km-applications-section" id={id} ref={sectionRef}>
      <div className="km-applications-container">
        <div className="km-applications-header" ref={headerRef}>
          <span className="km-applications-eyebrow">{eyebrow}</span>
          <h2 className="km-applications-title gsap-heading-animated">{title}</h2>
          <p className="km-applications-subtitle">{subtitle}</p>
        </div>

        <div className="km-applications-grid" ref={gridRef}>
          {items.map((item) => {
            const targetPath = getPath ? getPath(item) : item.path;
            return (
              <article
                key={item.id}
                className="km-application-card"
                onClick={() => navigate(targetPath)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(targetPath);
                  }
                }}
              >
                <div className="km-application-img-wrap">
                  <img
                    src={item.image}
                    alt={`${item.name} — KM Stonex`}
                    className="km-application-img"
                    loading="lazy"
                  />
                </div>

                <div className="km-application-body">
                  <h3 className="km-application-card-title">{item.name}</h3>
                  <p className="km-application-card-desc">{item.description}</p>
                  <span className="km-application-link">
                    {ctaLabel} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
