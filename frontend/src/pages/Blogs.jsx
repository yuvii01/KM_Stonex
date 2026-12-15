import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Blogs.css';
import FadeUp from '../components/animations/FadeUp';
import StaggerGroup from '../components/animations/StaggerGroup';
import SEOHead from '../components/SEOHead';
import { getBreadcrumbSchema } from '../utils/seo';
import { EDITORIAL_BLOGS } from '../data/editorialBlogs';

const normalizeBrand = (val) => (typeof val === 'string' ? val.replace(/\bstoneo(\s*india)?\b/gi, 'KM Stonex') : val);

export default function Blogs() {
    const navigate = useNavigate();
    const [blogs, setBlogs] = useState(EDITORIAL_BLOGS);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTags, setSelectedTags] = useState([]);
    const [showAllTags, setShowAllTags] = useState(false);

    // Derived state for tags
    const [allTags, setAllTags] = useState(['granite', 'marble', 'kishangarh', 'rk-marbles', 'mandir', 'countertops', 'tabletops', 'back-panels', 'quartz', 'onyx', 'sandstone']);
    const [topTags, setTopTags] = useState(['granite', 'marble', 'kishangarh', 'rk-marbles', 'mandir']);
    const tagsContainerRef = useRef(null);

    // Handle click outside to close tags dropdown
    useEffect(() => {
        function handleClickOutside(event) {
            if (tagsContainerRef.current && !tagsContainerRef.current.contains(event.target)) {
                setShowAllTags(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const fetchBlogs = useCallback(async () => {
        try {
            const backendUrl = import.meta.env.VITE_BACKEND_URL;
            let mergedBlogs = [...EDITORIAL_BLOGS];

            if (backendUrl) {
                const res = await axios.get(`${backendUrl}/api/blogs`);
                if (res.data && Array.isArray(res.data) && res.data.length > 0) {
                    const seenTitles = new Set(res.data.map(b => (b.title || '').toLowerCase().trim()));
                    const uniqueEditorial = EDITORIAL_BLOGS.filter(
                        eb => !seenTitles.has((eb.title || '').toLowerCase().trim())
                    );
                    mergedBlogs = [...res.data, ...uniqueEditorial];
                }
            }

            setBlogs(mergedBlogs);

            // Extract and process tags across merged blogs
            const tagCounts = {};
            mergedBlogs.forEach(blog => {
                if (blog.tags && Array.isArray(blog.tags)) {
                    blog.tags.forEach(tag => {
                        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
                    });
                }
            });

            const sortedTags = Object.entries(tagCounts)
                .sort((a, b) => b[1] - a[1])
                .map(entry => entry[0]);

            const DEFAULT_TAGS = ['granite', 'marble', 'kishangarh', 'rk-marbles', 'mandir'];
            const uniqueAllTags = Array.from(new Set([...DEFAULT_TAGS, ...sortedTags]));

            setAllTags(uniqueAllTags);
            setTopTags(DEFAULT_TAGS);
        } catch (error) {
            console.warn("Backend blogs fetch warning (using default blogs fallback):", error.message);
            setBlogs(EDITORIAL_BLOGS);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBlogs();
    }, [fetchBlogs]);

    // Filter blogs based on search query and selected tags
    const filteredBlogs = blogs.filter(blog => {
        const matchesSearch =
            blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (blog.excerpt && blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (blog.content && blog.content.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesTag =
            selectedTags.length > 0
                ? (blog.tags && selectedTags.some(t => blog.tags.includes(t)))
                : true;
        return matchesSearch && matchesTag;
    });

    const toggleTag = (tag) => {
        setSelectedTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    // Feature the first article in the filtered list as our lead story
    const leadArticle = filteredBlogs.length > 0 ? filteredBlogs[0] : null;
    const gridArticles = filteredBlogs.length > 1 ? filteredBlogs.slice(1) : [];

    return (
        <>
        <SEOHead
            pageKey="blogs"
            structured={getBreadcrumbSchema([
                { name: 'Home', path: '/' },
                { name: 'KM Stonex Journal', path: '/blogs' }
            ])}
        />
        <div className="luxury-blogs-page">
            {/* ================= HERO HEADER ================= */}
            <section className="luxury-blogs-hero">
                <FadeUp>
                    <div className="editorial-badge-pill">
                        <span className="editorial-pulse-dot"></span>
                        KM Stonex Journal • Insightful Blogs
                    </div>
                </FadeUp>
                <FadeUp delay={0.1}>
                    <h1>The KM Stonex Journal</h1>
                </FadeUp>
                <FadeUp delay={0.2}>
                    <p>
                        Discover masterclass design guides on Kishangarh marble hubs (including RK Marbles), granite factories, puja mandir marble, countertops, tabletops, and backlit back panels from KM Stonex.
                    </p>
                </FadeUp>
            </section>

            {/* ================= GLASSMORPHIC SEARCH & TAG CURATION ================= */}
            <section className="blogs-curation-section">
                <div className="blogs-curation-bar">
                    <div className="search-input-wrapper">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            className="blog-search-input"
                            placeholder="Search architectural articles, finishes, or quarry insights..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                className="clear-search-btn"
                                onClick={() => setSearchQuery('')}
                                title="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    {allTags.length > 0 && (
                        <div ref={tagsContainerRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                            <div className="blogs-tags-row">
                                <button
                                    type="button"
                                    className={`tag-filter-chip ${selectedTags.length === 0 ? 'active' : ''}`}
                                    onClick={() => { setSelectedTags([]); setShowAllTags(false); }}
                                >
                                    All Blogs
                                </button>
                                {(showAllTags ? allTags : topTags).map(tag => (
                                    <button
                                        key={tag}
                                        type="button"
                                        className={`tag-filter-chip ${selectedTags.includes(tag) ? 'active' : ''}`}
                                        onClick={() => { toggleTag(tag); setShowAllTags(false); }}
                                    >
                                        #{tag}
                                    </button>
                                ))}

                                {allTags.length > 5 && (
                                    <button
                                        type="button"
                                        className="tag-filter-chip"
                                        style={{ borderColor: 'rgba(212, 163, 115, 0.4)', color: '#d4a373' }}
                                        onClick={() => setShowAllTags(!showAllTags)}
                                    >
                                        {showAllTags ? '▲ Show Fewer' : `▼ +${allTags.length - topTags.length} More Tags`}
                                    </button>
                                )}

                                {selectedTags.length > 0 && (
                                    <button
                                        type="button"
                                        className="clear-tags-btn"
                                        onClick={() => { setSelectedTags([]); setShowAllTags(false); }}
                                    >
                                        ✕ Clear Tags
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* ================= CONTENT STATE AREA ================= */}
            {loading ? (
                <div className="blogs-state-container">
                    <div className="blogs-loader-spinner"></div>
                    <h3>Loading KM Stonex Journal...</h3>
                    <p>Curating the latest stone design guides and studio features.</p>
                </div>
            ) : filteredBlogs.length === 0 ? (
                <div className="blogs-state-container">
                    <h3>No Blogs Found</h3>
                    <p>We couldn't find any articles matching your search query or selected tags.</p>
                    <button
                        type="button"
                        className="reset-filters-btn"
                        onClick={() => { setSearchQuery(''); setSelectedTags([]); }}
                    >
                        Reset Search & Filters
                    </button>
                </div>
            ) : (
                <>
                    {/* ================= FEATURED LEAD ARTICLE (PANORAMIC) ================= */}
                    {leadArticle && (
                        <section className="featured-article-section">
                            <FadeUp>
                                <div
                                    className="featured-article-card"
                                    onClick={() => navigate(`/blogs/${leadArticle.slug || leadArticle.id || leadArticle._id}`)}
                                >
                                <div className="featured-img-wrapper">
                                    <span className="lead-badge">✦ LEAD STORY</span>
                                    <img
                                        src={leadArticle.image || '/indian_marble_images/Indian statuario marble.png'}
                                        alt={leadArticle.title}
                                    />
                                </div>
                                <div className="featured-content-col">
                                    <div className="article-meta-row">
                                        {leadArticle.tags && leadArticle.tags.length > 0 && (
                                            <span className="article-tag-pill">#{leadArticle.tags[0]}</span>
                                        )}
                                        <span className="article-read-time">● {leadArticle.readTime || '4 Min Read'} • {normalizeBrand(leadArticle.category || leadArticle.author || leadArticle.name) || 'KM Stonex Editorial'}</span>
                                    </div>
                                    <h2 className="featured-title">{normalizeBrand(leadArticle.title)}</h2>
                                    <p className="featured-excerpt">{normalizeBrand(leadArticle.excerpt)}</p>
                                    <span className="read-chronicle-link">
                                        Read Full Article →
                                    </span>
                                </div>
                                </div>
                            </FadeUp>
                        </section>
                    )}

                    {/* ================= EDITORIAL GRID ================= */}
                    {gridArticles.length > 0 && (
                        <section className="luxury-blogs-grid-section">
                            <div className="grid-section-header">
                                <h2 className="grid-section-title">More Blogs</h2>
                                <span className="grid-count-badge">
                                    Showing {gridArticles.length} {gridArticles.length === 1 ? 'Article' : 'Articles'}
                                </span>
                            </div>

                            <StaggerGroup className="luxury-blogs-grid" itemSelector=".luxury-blog-card">
                                {gridArticles.map(post => (
                                    <div
                                        key={post.id || post._id}
                                        className="luxury-blog-card"
                                        onClick={() => navigate(`/blogs/${post.slug || post.id || post._id}`)}
                                    >
                                        <div className="card-img-wrapper">
                                            <img
                                                src={post.image || '/indian_marble_images/Albeta white marble.png'}
                                                alt={post.title}
                                            />
                                            {post.tags && post.tags.length > 0 && (
                                                <div className="card-img-overlay">
                                                    {post.tags.slice(0, 2).map(t => (
                                                        <span key={t} className="overlay-tag">#{t}</span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        <div className="card-content">
                                            <h3 className="card-title">{normalizeBrand(post.title)}</h3>
                                            <p className="card-excerpt">{normalizeBrand(post.excerpt)}</p>

                                            <div className="card-footer">
                                                <span className="card-read-more">Read Article →</span>
                                                <span className="card-date">● {normalizeBrand(post.category || post.author || post.name) || 'KM Stonex Editorial'}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </StaggerGroup>
                        </section>
                    )}
                </>
            )}
        </div>
        </>
    );
}
