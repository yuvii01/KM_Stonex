import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { EDITORIAL_BLOGS } from '../data/editorialBlogs';
import '../styles/guides-section.css';

const normalizeBrand = (val) =>
  typeof val === 'string' ? val.replace(/\bstoneo(\s*india)?\b/gi, 'KM Stonex') : val;

function formatGuideDate(post) {
  if (post?.date && typeof post.date === 'string' && post.date.trim()) {
    return post.date.trim();
  }
  if (post?.createdAt) {
    const parsed = new Date(post.createdAt);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
    }
  }
  return 'December 2026';
}

export default function GuidesSection() {
  const navigate = useNavigate();
  const [recentGuides, setRecentGuides] = useState(() => EDITORIAL_BLOGS.slice(0, 4));

  useEffect(() => {
    let isMounted = true;
    const fetchRecentGuides = async () => {
      try {
        const backendUrl = import.meta.env.VITE_BACKEND_URL;
        if (!backendUrl) return;

        const res = await axios.get(`${backendUrl}/api/blogs`);
        if (!isMounted || !Array.isArray(res.data) || res.data.length === 0) return;

        const seenTitles = new Set(
          res.data.map((b) => (b?.title || '').toLowerCase().trim()).filter(Boolean)
        );
        const uniqueEditorial = EDITORIAL_BLOGS.filter(
          (eb) => !seenTitles.has((eb.title || '').toLowerCase().trim())
        );

        const merged = [...res.data, ...uniqueEditorial].slice(0, 4);
        setRecentGuides(merged);
      } catch {
        // Keep editorial fallback guides cleanly
      }
    };

    fetchRecentGuides();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="km-guides-section" aria-labelledby="km-guides-heading">
      <div className="km-guides-container">
        <header className="km-guides-header">
          <span className="km-guides-eyebrow">MARBLE &amp; STONE GUIDES</span>
          <h2 id="km-guides-heading" className="km-guides-heading">
            Marble Buying Guides &amp; Design Ideas
          </h2>
          <p className="km-guides-subtitle">
            Simple guides to help homeowners, architects, and designers understand imported marble,
            granites, semi-precious slabs, and luxury stone applications before visiting our
            Kishangarh showroom.
          </p>
        </header>

        <div className="km-guides-grid">
          {recentGuides.map((post, idx) => {
            const targetId = post.slug || post.id || post._id;
            const categoryLabel =
              normalizeBrand(post.category) ||
              (post.tags && post.tags.length > 0 ? `${post.tags[0]} Guide` : 'Stone Buying Guide');

            return (
              <article
                key={targetId || idx}
                className="km-guide-card"
                onClick={() => navigate(`/blogs/${targetId}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/blogs/${targetId}`);
                  }
                }}
                tabIndex={0}
                role="link"
              >
                <div className="km-guide-media">
                  <div className="km-guide-img-clip">
                    <img src={post.image || '/indian_marble_images/Indian statuario marble.png'}
                      alt={normalizeBrand(post.title)}
                      className="km-guide-img"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/indian_marble_images/Indian statuario marble.png';
                      }}
                    />
                  </div>
                  <span className="km-guide-pill">{categoryLabel}</span>
                  <span className="km-guide-seal" aria-hidden="true">
                    <img src="/logo_km.png" alt="" className="km-guide-seal-img" loading="lazy" decoding="async" />
                  </span>
                </div>

                <div className="km-guide-body">
                  <h3 className="km-guide-title">{normalizeBrand(post.title)}</h3>
                  <span className="km-guide-read-more">
                    READ MORE <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>

                <footer className="km-guide-footer">
                  <time className="km-guide-date">{formatGuideDate(post)}</time>
                </footer>
              </article>
            );
          })}
        </div>

        <div className="km-guides-cta-wrap">
          <Link to="/blogs" className="km-guides-all-btn">
            View All Guides <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
