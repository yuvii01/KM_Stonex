import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CSV_PRODUCTS, Onyx_products, Quartz_products, ROYAL_GEM_STONE_PRODUCTS } from '../utils/constants';
import '../styles/BlogDetail.css';
import FadeUp from '../components/animations/FadeUp';
import StaggerGroup from '../components/animations/StaggerGroup';
import SEOHead from '../components/SEOHead';
import { SEO_CONFIG } from '../utils/seo';
import { EDITORIAL_BLOGS } from '../data/editorialBlogs';

const normalizeBrand = (val) => (typeof val === 'string' ? val.replace(/\bstoneo(\s*india)?\b/gi, 'KM Stonex') : val);

const resolveProductPreview = (url) => {
    if (!url || !url.trim()) return null;
    const cleanStr = url.trim();
    let param = cleanStr;
    if (cleanStr.includes('/products/')) {
        param = cleanStr.split('/products/').pop();
    }
    param = decodeURIComponent(param.split('?')[0].split('#')[0]).trim();

    const allCatalog = [...CSV_PRODUCTS, ...Onyx_products, ...Quartz_products, ...ROYAL_GEM_STONE_PRODUCTS];
    const found = allCatalog.find(p =>
        p.name.toLowerCase() === param.toLowerCase() ||
        String(p.id) === String(param)
    );
    if (found) {
        const resolvedImage = found.image || '/indian_marble_images/Indian statuario marble.png';
        return {
            name: found.name,
            image: resolvedImage,
            url: `/products/${encodeURIComponent(found.name)}`
        };
    }
    const prettyName = param.charAt(0).toUpperCase() + param.slice(1);
    return {
        name: prettyName,
        image: '/indian_marble_images/Indian statuario marble.png',
        url: cleanStr.startsWith('http') || cleanStr.startsWith('/') ? cleanStr : `/products/${encodeURIComponent(param)}`
    };
};

export default function BlogDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [copiedLink, setCopiedLink] = useState(false);

    // Interactive reactions state
    const [reactions, setReactions] = useState({
        helpful: { count: 24, active: false },
        insightful: { count: 18, active: false },
        inspiring: { count: 32, active: false }
    });

    const [recentBlogsList, setRecentBlogsList] = useState([]);

    const resolveBlogPost = useCallback(async () => {
        setLoading(true);
        const localMatch = EDITORIAL_BLOGS.find(
            b => String(b.slug) === String(id) || String(b.id) === String(id)
        );
        if (localMatch) {
            setPost({
                ...localMatch,
                featuredSlab: {
                    name: localMatch.featuredProducts?.[0] || "Statuario Marble",
                    image: localMatch.image || "/indian_marble_images/Indian statuario marble.png",
                    category: localMatch.category || "Kishangarh Stone Guide"
                }
            });
            setLoading(false);
            return;
        }

        try {
            const backendUrl = import.meta.env.VITE_BACKEND_URL;
            if (backendUrl) {
                const res = await axios.get(`${backendUrl}/api/blogs/${id}`);
                if (res.data) {
                    const enriched = {
                        ...res.data,
                        readTime: res.data.readTime || "5 Min Read",
                        category: res.data.category || "Architectural Journal",
                        featuredSlab: res.data.featuredSlab || {
                            name: "Black Forest Marble",
                            image: "/indian_marble_images/Black Forest.jpg",
                            category: "Indian Marble"
                        }
                    };
                    setPost(enriched);
                    setLoading(false);
                    return;
                }
            }
        } catch (err) {
            console.warn("Backend blog fetch failed:", err.message);
        }

        setPost(null);
        setLoading(false);
    }, [id]);

    const fetchRecentBlogs = useCallback(async () => {
        try {
            const backendUrl = import.meta.env.VITE_BACKEND_URL;
            const fetched = backendUrl ? (await axios.get(`${backendUrl}/api/blogs`)).data : [];
            const combined = [
                ...(Array.isArray(fetched) ? fetched : []),
                ...EDITORIAL_BLOGS
            ];
            const unique = [];
            const seen = new Set();
            for (const item of combined) {
                const itemId = String(item.slug || item.id || item._id);
                if (itemId && itemId !== 'undefined' && !seen.has(itemId)) {
                    seen.add(itemId);
                    unique.push(item);
                }
            }
            setRecentBlogsList(unique);
        } catch (err) {
            console.warn("Could not fetch recent blogs from API:", err.message);
            setRecentBlogsList(EDITORIAL_BLOGS);
        }
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
        resolveBlogPost();
        fetchRecentBlogs();
    }, [id, resolveBlogPost, fetchRecentBlogs]);

    const handleCopyLink = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href);
            setCopiedLink(true);
            setTimeout(() => setCopiedLink(false), 2500);
        }
    };

    const toggleReaction = (key) => {
        setReactions(prev => {
            const current = prev[key];
            const nextActive = !current.active;
            return {
                ...prev,
                [key]: {
                    active: nextActive,
                    count: nextActive ? current.count + 1 : current.count - 1
                }
            };
        });
    };

    if (loading) {
        return (
            <div className="bd-page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '75vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <h2 style={{ fontFamily: "var(--font-heading, 'Cormorant Garamond', serif)", fontSize: '32px', color: '#111' }}>Loading Blog...</h2>
                    <p style={{ color: '#777', marginTop: '10px' }}>Loading article...</p>
                </div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="bd-page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '75vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <h2 style={{ fontFamily: "var(--font-heading, 'Cormorant Garamond', serif)", fontSize: '32px', color: '#111' }}>Article Not Found</h2>
                    <p style={{ color: '#777', marginTop: '10px', marginBottom: '20px' }}>The requested article could not be found.</p>
                    <button type="button" className="bd-back-btn" onClick={() => navigate('/blogs')}>← Back to Blogs</button>
                </div>
            </div>
        );
    }

    // Get 3 recent added blogs except the selected one
    const relatedChronicles = recentBlogsList
        .filter(item => String(item.slug || item.id || item._id) !== String(post.slug || post.id || post._id))
        .slice(0, 3);

    // Get up to 3 featured product links for this post
    const getFeaturedProductLinks = () => {
        if (post.featuredProducts && Array.isArray(post.featuredProducts) && post.featuredProducts.length > 0) {
            const cleaned = post.featuredProducts.filter(Boolean).slice(0, 3);
            if (cleaned.length > 0) return cleaned;
        }
        return [];
    };
    const featuredLinks = getFeaturedProductLinks();

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: normalizeBrand(post.title),
        description: normalizeBrand(post.excerpt),
        image: post.image?.startsWith('http') ? post.image : `${SEO_CONFIG.baseUrl}${post.image || '/logo2.png'}`,
        author: {
            '@type': 'Organization',
            name: 'KM Stonex Editorial'
        },
        publisher: {
            '@type': 'Organization',
            name: 'KM Stonex',
            logo: {
                '@type': 'ImageObject',
                url: `${SEO_CONFIG.baseUrl}/logo2.png`
            }
        },
        mainEntityOfPage: `${SEO_CONFIG.baseUrl}/blogs/${post.slug || post.id || post._id}`
    };

    return (
        <>
        <SEOHead
            pageKey="blogs"
            title={`${normalizeBrand(post.title)} | KM Stonex`}
            description={normalizeBrand(post.excerpt)}
            keywords={post.seoKeywords || (Array.isArray(post.tags) ? post.tags.join(', ') : undefined)}
            image={post.image?.startsWith('http') ? post.image : `${SEO_CONFIG.baseUrl}${post.image || '/logo2.png'}`}
            author="KM Stonex Editorial"
            structured={articleSchema}
        />
        <div className="bd-page-container">
            <div className="bd-content-wrapper">

                {/* ================= 1. TOP BAR ================= */}
                <div className="bd-top-bar">
                    <button
                        type="button"
                        onClick={() => navigate('/blogs')}
                        className="bd-back-btn"
                    >
                        ← Back to Blogs
                    </button>

                    <div className="bd-top-actions">
                        <button type="button" className="bd-action-icon-btn" onClick={handleCopyLink}>
                            {copiedLink ? '✓ Link Copied!' : 'Copy Article Link'}
                        </button>
                    </div>
                </div>

                {/* ================= 2. HEADER & TITLE ================= */}
                <div className="bd-header-section">
                    <FadeUp>
                        <div className="bd-category-pill">
                            {normalizeBrand(post.category) || 'Stone Guide'}
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.1}>
                        <h1 className="bd-title">{normalizeBrand(post.title)}</h1>
                    </FadeUp>

                    <FadeUp delay={0.2}>
                        <div className="bd-meta-bar">
                            <div className="bd-meta-item">
                                <div className="bd-author-avatar">
                                    <img src="/logo2.png" alt="KM Stonex" />
                                </div>
                                <span>By <strong className="bd-meta-author">KM Stonex</strong></span>
                            </div>
                            <span className="bd-meta-dot">•</span>
                            <div className="bd-meta-item">
                                <span>{post.date || 'July 2026'}</span>
                            </div>
                            <span className="bd-meta-dot">•</span>
                            <div className="bd-read-time-pill">
                                {post.readTime || '6 Min Read'}
                            </div>
                        </div>
                    </FadeUp>
                </div>

                {/* ================= 3. HERO IMAGE ================= */}
                <div className="bd-hero-image-wrapper">
                    <img
                        src={post.image || '/indian_marble_images/Indian statuario marble.png'}
                        alt={normalizeBrand(post.title)}
                        className="bd-hero-image"
                    />
                </div>

                {/* ================= 4. ARTICLE BODY & SIDEBAR GRID ================= */}
                <div className={`bd-article-grid ${featuredLinks.length === 0 ? 'bd-article-grid--single' : ''}`}>

                    {/* LEFT COLUMN: Article Content */}
                    <div className="bd-article-content">

                        {/* Article Text Content with formatted sections */}
                        {post.content ? (
                            normalizeBrand(post.content).split(/\r?\n\s*\r?\n/).map((paragraph, index) => {
                                const trimmed = paragraph.trim();
                                // Match numbered editorial section headings (e.g. "1. WHY...", "5. 7-POINT...")
                                if (/^\d+\.\s+[A-Z0-9\s&,:\-–/()]+$/.test(trimmed)) {
                                    return (
                                        <h2 key={index}>
                                            {trimmed}
                                        </h2>
                                    );
                                }

                                // Check if paragraph looks like a quote (starts with "Quote:" or quotes)
                                if (paragraph.trim().startsWith('"') && paragraph.trim().endsWith('"')) {
                                    return (
                                        <div key={index} className="bd-pull-quote">
                                            {paragraph}
                                            <span className="bd-pull-quote-author">
                                                — KM Stonex
                                            </span>
                                        </div>
                                    );
                                }

                                return (
                                    <p key={index}>
                                        {paragraph}
                                    </p>
                                );
                            })
                        ) : (
                            <p>No article text available.</p>
                        )}
                    </div>

                    {/* RIGHT COLUMN: Featured Slabs Sidebar */}
                    {featuredLinks.length > 0 && (
                        <aside className="bd-sidebar">
                            <div className="bd-sidebar-card" style={{ padding: "20px", background: "#111", border: "1px solid rgba(212, 175, 55, 0.35)" }}>
                                <h4 style={{ fontFamily: "var(--font-heading, 'Cormorant Garamond', serif)", fontSize: "1.1rem", color: "#d4af37", marginBottom: "14px", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "8px" }}>
                                    Featured Stones ({featuredLinks.length})
                                </h4>
                                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                                    {featuredLinks.map((link, idx) => {
                                        const preview = resolveProductPreview(link);
                                        if (!preview) return null;
                                        return (
                                            <div
                                                key={idx}
                                                onClick={() => navigate(preview.url)}
                                                style={{ display: "flex", alignItems: "center", gap: "12px", background: "rgba(255,255,255,0.06)", padding: "10px", borderRadius: "8px", cursor: "pointer", border: "1px solid rgba(255,255,255,0.12)", transition: "all 0.25s ease" }}
                                                title="Click to view stone details"
                                            >
                                                <img src={preview.image} alt={preview.name} style={{ width: "48px", height: "48px", borderRadius: "6px", objectFit: "cover" }} />
                                                <div style={{ flex: 1, overflow: "hidden" }}>
                                                    <div style={{ fontSize: "0.95rem", fontWeight: "600", color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                                        {preview.name}
                                                    </div>
                                                    <span style={{ fontSize: "0.78rem", color: "#e0c080", fontWeight: "500" }}>
                                                        View Details →
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </aside>
                    )}
                </div>

                {/* ================= 5. INTERACTIVE REACTION STRIP ================= */}
                <div className="bd-reactions-section">
                    <h3 className="bd-reactions-title">Was This Article Helpful?</h3>
                    <p className="bd-reactions-subtitle">
                        Share your feedback with KM Stonex
                    </p>

                    <div className="bd-reaction-buttons">
                        <button
                            type="button"
                            className={`bd-reaction-btn ${reactions.helpful.active ? 'active' : ''}`}
                            onClick={() => toggleReaction('helpful')}
                        >
                            <span>👍 Helpful</span>
                            <span className="bd-reaction-count">{reactions.helpful.count}</span>
                        </button>

                        <button
                            type="button"
                            className={`bd-reaction-btn ${reactions.insightful.active ? 'active' : ''}`}
                            onClick={() => toggleReaction('insightful')}
                        >
                            <span>💡 Insightful</span>
                            <span className="bd-reaction-count">{reactions.insightful.count}</span>
                        </button>

                        <button
                            type="button"
                            className={`bd-reaction-btn ${reactions.inspiring.active ? 'active' : ''}`}
                            onClick={() => toggleReaction('inspiring')}
                        >
                            <span>❤️ Inspiring</span>
                            <span className="bd-reaction-count">{reactions.inspiring.count}</span>
                        </button>
                    </div>
                </div>

                {/* ================= 6. RELATED ARTICLES ================= */}
                <div className="bd-related-section">
                    <div className="bd-related-header">
                        <div>
                            <h2>More Articles</h2>
                            <p>Explore more natural stone guides from KM Stonex</p>
                        </div>
                        <button
                            type="button"
                            className="bd-back-btn"
                            onClick={() => navigate('/blogs')}
                        >
                            View All Blogs →
                        </button>
                    </div>

                    {relatedChronicles.length > 0 ? (
                        <StaggerGroup className="bd-related-grid" itemSelector=".bd-related-card">
                            {relatedChronicles.map(item => (
                                <div
                                    key={item.slug || item.id || item._id}
                                    className="bd-related-card"
                                    onClick={() => navigate(`/blogs/${item.slug || item.id || item._id}`)}
                                >
                                    <div className="bd-related-img-wrapper">
                                        <img
                                            src={item.image || '/indian_marble_images/Indian statuario marble.png'}
                                            alt={item.title || 'KM Stonex Article'}
                                            className="bd-related-img"
                                        />
                                    </div>

                                    <div className="bd-related-content">
                                        <span className="bd-related-tag">
                                            {normalizeBrand(item.category) || 'Stone Guide'}
                                        </span>
                                        <h4 className="bd-related-title">{normalizeBrand(item.title)}</h4>
                                        <p className="bd-related-excerpt">
                                            {normalizeBrand(item.excerpt) || (item.content ? normalizeBrand(item.content).substring(0, 120) + '...' : '')}
                                        </p>

                                        <div className="bd-related-footer">
                                            <span>Read Article →</span>
                                            <span>{item.readTime || '5 Min Read'}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </StaggerGroup>
                    ) : (
                        <div style={{ padding: '40px 0', textAlign: 'center', color: '#777', fontStyle: 'italic' }}>
                            No additional articles published yet.
                        </div>
                    )}
                </div>

            </div>
        </div>
        </>
    );
}
