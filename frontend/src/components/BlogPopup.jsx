import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import '../styles/blogPopup.css';
import { EDITORIAL_BLOGS } from '../data/editorialBlogs';

const BlogPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [latestBlog, setLatestBlog] = useState(EDITORIAL_BLOGS[0] || null);
  const location = useLocation();

  useEffect(() => {
    // Don't show again if already dismissed or if we are on the blogs page
    if (isDismissed || location.pathname.includes('/blogs')) {
      setIsVisible(false);
      return;
    }

    // Delay blog popup fetch so it never competes with initial hero/media loading
    const timer = setTimeout(async () => {
      const backendUrl = import.meta.env.VITE_BACKEND_URL;
      if (!backendUrl) {
        setLatestBlog(EDITORIAL_BLOGS[0] || null);
        setIsVisible(true);
        return;
      }
      try {
        const res = await axios.get(`${backendUrl}/api/blogs`);
        if (Array.isArray(res.data) && res.data.length > 0 && res.data[0]?.title) {
          setLatestBlog(res.data[0]);
        } else {
          setLatestBlog(EDITORIAL_BLOGS[0] || null);
        }
      } catch (err) {
        console.warn("Could not fetch latest blog for popup, using local journal:", err.message);
        setLatestBlog(EDITORIAL_BLOGS[0] || null);
      }
      setIsVisible(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, [location, isDismissed]);

  if (isDismissed || !latestBlog || (!latestBlog.slug && !latestBlog.id && !latestBlog._id)) return null;

  const blogRouteId = latestBlog.slug || latestBlog.id || latestBlog._id;

  const handleClose = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsVisible(false);
    setTimeout(() => setIsDismissed(true), 500);
  };

  return (
    <div className={`blog-popup-overlay ${isVisible ? 'show' : ''}`}>
      <button className="blog-popup-close" onClick={handleClose} aria-label="Close latest blog notification">
        &times;
      </button>
      
      <div className="blog-popup-image-container">
        <img 
          src={latestBlog.image || '/indian_marble_images/Indian statuario marble.png'} 
          alt={latestBlog.title || 'KM Stonex Stone Guide'} 
          loading="lazy"
          decoding="async"
          className="blog-popup-image" 
        />
        <span className="blog-popup-tag">Latest Blog</span>
      </div>
      
      <div className="blog-popup-content">
        <h4>{latestBlog.title}</h4>
        <Link 
          to={`/blogs/${blogRouteId}`} 
          className="blog-popup-link"
          onClick={() => {
            setIsVisible(false);
            setTimeout(() => setIsDismissed(true), 500);
          }}
        >
          Read Now &rarr;
        </Link>
      </div>
    </div>
  );
};

export default BlogPopup;
