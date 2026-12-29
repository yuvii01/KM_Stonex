import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { CSV_PRODUCTS, EXOTIC_MARBLE_PRODUCTS, COMPANY_INFO } from '../utils/constants';
import { MARBLE_FALLBACK_PRODUCTS } from './categories/Marble';
import { useDbProducts } from '../utils/useDbProducts';
import { normalizeApplications, getDefaultApplicationsForMaterial, KM_APPLICATIONS } from '../utils/applications';
import SEOHead from '../components/SEOHead';
import ColorDot from '../components/ColorDot';
import { isKnownStoneColor } from '../utils/stoneColors';
import { getProductSchema, getBreadcrumbSchema } from '../utils/seo';
import '../styles/ProductDetail.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const COMBINED_FALLBACK_PRODUCTS = (() => {
    const seen = new Set();
    const list = [];
    [...CSV_PRODUCTS, ...MARBLE_FALLBACK_PRODUCTS, ...EXOTIC_MARBLE_PRODUCTS].forEach((item) => {
        if (!item || !item.name) return;
        const key = item.name.trim().toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        list.push({
            ...item,
            material: item.material || (item.id && String(item.id).startsWith('marble-') ? 'Marble' : item.material),
            stoneCategory: item.stoneCategory || (item.id && String(item.id).startsWith('marble-') ? 'Marble' : item.stoneCategory),
        });
    });
    return list;
})();

const DEFAULT_SIMILAR_STONES = [
    { name: 'Statuario White Marble', category: 'Marble', origin: 'Italian', image: '/indian_marble_images/Statuario.jpg' },
    { name: 'Calacatta Gold Marble', category: 'Marble', origin: 'Italian', image: '/indian_marble_images/Calacatta Gold.jpg' },
    { name: 'Botticino Italian Marble', category: 'Marble', origin: 'Italian', image: '/indian_marble_images/Botticino Marble.jpg' },
    { name: 'Nero Marquina Marble', category: 'Marble', origin: 'Spanish', image: '/indian_marble_images/Black Marquina.png' }
];

const normalizeStoneKey = (val) =>
    String(val || '')
        .toLowerCase()
        .replace(/\b(marble|granite|stone|sandstone|quartz|onyx)\b/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

const formatThicknessRange = (raw) => {
    if (Array.isArray(raw) && raw.length > 0) {
        const nums = raw
            .map((v) => parseInt(String(v).replace(/[^0-9]/g, ''), 10))
            .filter((n) => !Number.isNaN(n) && n > 0)
            .sort((a, b) => a - b);
        if (nums.length > 1) return `${nums[0]}mm – ${nums[nums.length - 1]}mm`;
        if (nums.length === 1) return `${nums[0]}mm`;
    }
    if (typeof raw === 'string' && raw.trim()) {
        const cleaned = raw.trim();
        return /^\d+$/.test(cleaned) ? `${cleaned}mm` : cleaned;
    }
    if (typeof raw === 'number' && raw > 0) return `${raw}mm`;
    return '16mm – 20mm';
};

const getCategoryRoute = (category) => {
    const key = String(category || '').toLowerCase();
    if (key.includes('granite')) return '/category/granite';
    if (key.includes('exotic')) return '/explore-luxury/stone/exotic-marble';
    if (key.includes('marble')) return '/category/marble';
    if (key.includes('sandstone')) return '/category/sandstone';
    if (key.includes('quartz')) return '/explore-luxury/stone/quartz';
    if (key.includes('onyx')) return '/explore-luxury/stone/onyx';
    if (key.includes('paving')) return '/category/paving-landscape';
    if (key.includes('royal') || key.includes('gemstone') || key.includes('semi')) return '/explore-luxury';
    return '/category/other-natural-stones';
};

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const allDbProducts = useDbProducts('All', COMBINED_FALLBACK_PRODUCTS);

    const decodedId = decodeURIComponent(id || '').trim();
    const normalizedDecodedId = normalizeStoneKey(decodedId);

    const passedProduct = location.state?.product;
    const fallbackProduct = useMemo(() => {
        const lowerDecoded = decodedId.toLowerCase();
        const findExotic = (val) => EXOTIC_MARBLE_PRODUCTS.find((p) =>
            p && (
                (p.name && p.name.toLowerCase() === val) ||
                (p.slug && p.slug.toLowerCase() === val) ||
                (p.id && String(p.id).toLowerCase() === val) ||
                (Array.isArray(p.aliases) && p.aliases.some((a) => a.toLowerCase() === val))
            )
        );
        const exoticMatch = findExotic(lowerDecoded);
        const exact = allDbProducts.find((p, idx) =>
            p && (
                (p.name && p.name.toLowerCase() === lowerDecoded) ||
                (p.slug && p.slug.toLowerCase() === lowerDecoded) ||
                (Array.isArray(p.aliases) && p.aliases.some((a) => a.toLowerCase() === lowerDecoded)) ||
                (p.id !== undefined && String(p.id) === String(decodedId)) ||
                (p._id !== undefined && String(p._id) === String(decodedId)) ||
                String(idx + 1) === String(decodedId) ||
                String(idx) === String(decodedId)
            )
        );
        if (exact) {
            const matchedExotic = findExotic((exact.name || '').toLowerCase()) || exoticMatch;
            return matchedExotic
                ? { ...matchedExotic, ...exact, images: (exact.images && exact.images.length > 0) ? exact.images : matchedExotic.images }
                : exact;
        }
        if (exoticMatch) return exoticMatch;
        if (!normalizedDecodedId) return undefined;
        return allDbProducts.find((p) => p && normalizeStoneKey(p.name) === normalizedDecodedId);
    }, [allDbProducts, decodedId, normalizedDecodedId]);

    const [product, setProduct] = useState(passedProduct || fallbackProduct || null);
    const [loading, setLoading] = useState(!passedProduct && !fallbackProduct);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [copiedSpec, setCopiedSpec] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
        setActiveImageIndex(0);
        setLightboxOpen(false);
    }, [id]);

    useEffect(() => {
        const target = passedProduct || fallbackProduct;
        if (target) {
            setProduct(target);
            setLoading(false);
            if (decodedId !== target.name && !isNaN(decodedId)) {
                navigate(`/products/${encodeURIComponent(target.name)}`, { replace: true, state: { product: target } });
            }
        }

        const fetchProduct = async () => {
            try {
                if (!BACKEND_URL) return;
                const productId = target ? (target._id || target.id) : id;
                if (
                    !productId ||
                    String(productId).startsWith('db-') ||
                    String(productId).startsWith('csv-') ||
                    String(productId).startsWith('marble-') ||
                    String(productId).startsWith('exotic-') ||
                    String(productId).startsWith('app-cat-') ||
                    String(productId).startsWith('decor-')
                ) return;
                const res = await fetch(`${BACKEND_URL}/api/products/${productId}`);
                if (!res.ok) {
                    if (!target) throw new Error('Product not found');
                    return;
                }
                const data = await res.json();
                setProduct((prev) => ({
                    ...data,
                    ...prev,
                    ...data,
                    images: (data.images && data.images.length > 0) ? data.images : (prev?.images || []),
                    image: data.image || (data.images && data.images[0]) || prev?.image || ''
                }));
            } catch (err) {
                console.error('Error fetching product:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, decodedId, passedProduct, fallbackProduct, navigate]);

    const rawImages = useMemo(() => {
        if (!product) return [];
        return Array.from(
            new Set(
                (Array.isArray(product.images) && product.images.length > 0
                    ? product.images
                    : (product.image ? [product.image] : [])
                ).filter(Boolean)
            )
        ).slice(0, 3);
    }, [product]);

    const galleryItems = useMemo(() => {
        const fallbackImg = '/indian_marble_images/Golden Spider.png';
        if (rawImages.length === 0) {
            return [{ src: fallbackImg, label: 'Slab View', shortLabel: 'Slab Close-Up', tag: '01' }];
        }
        return rawImages.map((src, idx) => {
            if (idx === 0) {
                return { src, label: 'Slab Close-Up', shortLabel: 'Close-Up Slab', tag: '01' };
            }
            if (idx === 1) {
                return {
                    src,
                    label: rawImages.length === 2 ? 'Applied Space View' : 'Applied Interior I',
                    shortLabel: rawImages.length === 2 ? 'When Applied' : 'Applied I',
                    tag: '02'
                };
            }
            return { src, label: 'Applied Interior II', shortLabel: 'Applied II', tag: '03' };
        });
    }, [rawImages]);

    const safeImageIndex = activeImageIndex < galleryItems.length ? activeImageIndex : 0;
    const currentGalleryItem = galleryItems[safeImageIndex] || galleryItems[0];
    const hasMultiplePhotos = galleryItems.length > 1;

    const handlePrevPhoto = useCallback((e) => {
        if (e) e.stopPropagation();
        setActiveImageIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
    }, [galleryItems.length]);

    const handleNextPhoto = useCallback((e) => {
        if (e) e.stopPropagation();
        setActiveImageIndex((prev) => (prev + 1) % galleryItems.length);
    }, [galleryItems.length]);

    useEffect(() => {
        if (!lightboxOpen) return undefined;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setLightboxOpen(false);
            if (hasMultiplePhotos && e.key === 'ArrowLeft') {
                setActiveImageIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
            }
            if (hasMultiplePhotos && e.key === 'ArrowRight') {
                setActiveImageIndex((prev) => (prev + 1) % galleryItems.length);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [lightboxOpen, hasMultiplePhotos, galleryItems.length]);

    const similarProducts = useMemo(() => {
        if (!product) return DEFAULT_SIMILAR_STONES;
        const stoneCat = (product.stoneCategory || product.material || '').toLowerCase();
        const currentLower = (product.name || '').toLowerCase();

        const pool = [...allDbProducts];
        const picked = [];
        const pickedNames = new Set([currentLower]);

        const tryAdd = (candidate) => {
            if (!candidate || !candidate.name) return;
            const key = candidate.name.toLowerCase();
            const img = candidate.thumbnail || (Array.isArray(candidate.images) && candidate.images[0]) || candidate.image;
            if (pickedNames.has(key) || !img) return;
            pickedNames.add(key);
            picked.push({
                ...candidate,
                image: img,
                category: candidate.stoneCategory || candidate.material || candidate.category || 'Natural Stone',
                origin: candidate.origin || 'Kishangarh'
            });
        };

        // First prioritize matching material/category
        pool.forEach((p) => {
            if (picked.length >= 4) return;
            const pMat = (p.stoneCategory || p.material || '').toLowerCase();
            if (stoneCat && pMat === stoneCat) tryAdd(p);
        });

        // Fill up to 4 from curated fallback showcase
        DEFAULT_SIMILAR_STONES.forEach((s) => {
            if (picked.length < 4) tryAdd(s);
        });

        return picked.slice(0, 4);
    }, [product, allDbProducts]);

    if (loading) {
        return (
            <div className="pd-page-container pd-state-wrapper">
                <div className="pd-state-card">
                    <span className="pd-state-eyebrow">KM Stonex Archive</span>
                    <h1 className="pd-state-title hero-text-animate">Loading Slab Dossier...</h1>
                    <p className="pd-state-subtitle">Retrieving Kishangarh lot imagery and architectural specifications.</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="pd-page-container pd-state-wrapper">
                <div className="pd-state-card">
                    <span className="pd-state-eyebrow">Catalogue Lookup</span>
                    <h1 className="pd-state-title hero-text-animate">Product Not Found</h1>
                    <p className="pd-state-subtitle">
                        The requested natural stone could not be located in our active catalogue.
                    </p>
                    <button onClick={() => navigate('/category/marble')} className="pd-back-btn">
                        &larr; Explore Stone Collection
                    </button>
                </div>
            </div>
        );
    }

    const stoneCat = product.stoneCategory || product.material || (product.category && !isKnownStoneColor(product.category) ? product.category : 'Natural Stone');
    const categoryRoute = getCategoryRoute(stoneCat);

    const specFinishes = (Array.isArray(product.finish) && product.finish.length > 0)
        ? product.finish
        : (Array.isArray(product.touch) && product.touch.length > 0)
            ? product.touch
            : ['Polished', 'Honed', 'Leathered'];
    const specThickness = formatThicknessRange(product.thickness);
    const specOrigin = product.origin || 'India';
    const rawColor = (product.color || product.colorCategory || (!isKnownStoneColor(product.category) ? '' : product.category) || '').trim();
    const specColor = isKnownStoneColor(rawColor) ? rawColor : 'Natural Tone';
    const normalizedApps = normalizeApplications(product);
    const specApplications = normalizedApps.length > 0
        ? normalizedApps
        : getDefaultApplicationsForMaterial(stoneCat);

    const stoneDescription = product.description ||
        `Carefully selected ${product.name} slabs curated at our Kishangarh facility for enduring architectural flooring, statement feature walls, countertops, and bespoke interiors.`;

    const whatsappInquiryText = `Hi KM Stonex, I am interested in ${product.name} (${stoneCat}, ${specOrigin}). Could you share current slab photos, lot sizes, and pricing?`;
    const whatsappHref = `https://wa.me/91${COMPANY_INFO.phone}?text=${encodeURIComponent(whatsappInquiryText)}`;

    const handleCopySpecs = () => {
        const summary = `${product.name} | ${stoneCat} | Origin: ${specOrigin} | Color: ${specColor} | Thickness: ${specThickness} | Finishes: ${specFinishes.join(', ')}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summary).catch(() => {});
        }
        setCopiedSpec(true);
        setTimeout(() => setCopiedSpec(false), 2000);
    };

    const pageTitle = `${product.name} Slab | ${stoneCat} - KM Stonex Kishangarh`;
    const pageDesc = `Explore ${product.name} natural ${stoneCat.toLowerCase()} slabs from KM Stonex, Kishangarh. Origin: ${specOrigin}, Finishes: ${specFinishes.join(', ')}, Thickness: ${specThickness}.`;

    const breadcrumbs = [
        { name: 'Home', path: '/' },
        { name: stoneCat, path: categoryRoute },
        { name: product.name, path: `/products/${encodeURIComponent(product.name)}` }
    ];

    const productSchema = getProductSchema(product.name, pageDesc, currentGalleryItem.src);
    const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);

    return (
        <div className="pd-page-container">
            <SEOHead
                title={pageTitle}
                description={pageDesc}
                image={currentGalleryItem.src}
                path={`/products/${encodeURIComponent(product.name)}`}
                schemas={[productSchema, breadcrumbSchema]}
            />

            <div className="pd-content-wrapper">
                {/* ================= COMPACT EDITORIAL BREADCRUMB BAR ================= */}
                <div className="pd-top-bar">
                    <div className="pd-top-left">
                        <button type="button" onClick={() => navigate(-1)} className="pd-back-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                            Back
                        </button>
                        <nav className="pd-breadcrumb" aria-label="Breadcrumb">
                            <Link to="/" className="pd-breadcrumb-link">Home</Link>
                            <span className="pd-breadcrumb-sep">/</span>
                            <Link to={categoryRoute} className="pd-breadcrumb-link">{stoneCat}</Link>
                            <span className="pd-breadcrumb-sep">/</span>
                            <span className="pd-breadcrumb-current">{product.name}</span>
                        </nav>
                    </div>
                </div>

                {/* ================= PRIMARY 2-3 PHOTO SHOWCASE & DOSSIER ================= */}
                <div className="pd-showcase-grid">
                    {/* LEFT COLUMN: Dedicated 2–3 Photo Architectural Gallery */}
                    <div className="pd-gallery-column">
                        <div
                            className="pd-main-image-wrapper"
                            onClick={() => setLightboxOpen(true)}
                            role="button"
                            tabIndex={0}
                            aria-label={`Open full view of ${product.name} ${currentGalleryItem.label}`}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    setLightboxOpen(true);
                                }
                            }}
                        >
                            <img
                                src={currentGalleryItem.src}
                                alt={`${product.name} - ${currentGalleryItem.label}`}
                                fetchPriority="high"
                                decoding="async"
                                className="pd-main-image"
                            />

                            <div className="pd-stage-top-bar">
                                <span className="pd-view-badge">
                                    {hasMultiplePhotos ? `${currentGalleryItem.tag} / 0${galleryItems.length} · ` : ''}
                                    {currentGalleryItem.label}
                                </span>

                                <button
                                    type="button"
                                    className="pd-zoom-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setLightboxOpen(true);
                                    }}
                                    aria-label="Expand full-slab image"
                                >
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="15 3 21 3 21 9"></polyline>
                                        <polyline points="9 21 3 21 3 15"></polyline>
                                        <line x1="21" y1="3" x2="14" y2="10"></line>
                                        <line x1="3" y1="21" x2="10" y2="14"></line>
                                    </svg>
                                    Expand Slab
                                </button>
                            </div>

                            {hasMultiplePhotos && (
                                <>
                                    <button
                                        type="button"
                                        className="pd-stage-nav pd-stage-prev"
                                        onClick={handlePrevPhoto}
                                        aria-label="Previous stone photo"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="15 18 9 12 15 6"></polyline>
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        className="pd-stage-nav pd-stage-next"
                                        onClick={handleNextPhoto}
                                        aria-label="Next stone photo"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="9 18 15 12 9 6"></polyline>
                                        </svg>
                                    </button>
                                </>
                            )}
                        </div>

                        {hasMultiplePhotos ? (
                            <div
                                className={`pd-gallery-strip pd-gallery-strip--${galleryItems.length}`}
                                role="tablist"
                                aria-label="Stone photographs"
                            >
                                {galleryItems.map((item, idx) => {
                                    const isActive = safeImageIndex === idx;
                                    return (
                                        <button
                                            key={`${item.tag}-${idx}`}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            className={`pd-thumb-card ${isActive ? 'active' : ''}`}
                                            onClick={() => setActiveImageIndex(idx)}
                                        >
                                            <div className="pd-thumb-media">
                                                <img src={item.src} alt={`${product.name} ${item.label}`} loading="lazy" decoding="async" />
                                            </div>
                                            <div className="pd-thumb-footer">
                                                <span className="pd-thumb-num">{item.tag}</span>
                                                <span className="pd-thumb-label">{item.shortLabel}</span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="pd-single-photo-bar">
                                <span className="pd-single-photo-dot" aria-hidden="true"></span>
                                <span>Verified Kishangarh Slab Photography · Click image above for full-resolution grain zoom</span>
                            </div>
                        )}
                    </div>

                    {/* RIGHT COLUMN: Architectural Product Dossier */}
                    <div className="pd-dossier-card">
                        <div className="pd-dossier-eyebrow">
                            <span className="pd-eyebrow-pill">{stoneCat}</span>
                            <span className="pd-eyebrow-origin">Origin: {specOrigin}</span>
                            <button
                                type="button"
                                onClick={handleCopySpecs}
                                className={`pd-copy-spec-btn pd-copy-spec-inline ${copiedSpec ? 'copied' : ''}`}
                            >
                                {copiedSpec ? (
                                    <>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                        </svg>
                                        Copy Spec
                                    </>
                                )}
                            </button>
                        </div>

                        <h1 className="pd-product-title hero-text-animate">{product.name}</h1>

                        <p className="pd-product-desc">{stoneDescription}</p>

                        {/* 2x2 Architectural Spec Matrix */}
                        <div className="pd-specs-matrix">
                            <div className="pd-matrix-cell">
                                <span className="pd-spec-label">Primary Shade</span>
                                <span className="pd-spec-val pd-color-val">
                                    <ColorDot color={specColor} size={13} />
                                    {specColor}
                                </span>
                            </div>
                            <div className="pd-matrix-cell">
                                <span className="pd-spec-label">Slab Thickness</span>
                                <span className="pd-spec-val">{specThickness}</span>
                            </div>
                            <div className="pd-matrix-cell">
                                <span className="pd-spec-label">Quarry Origin</span>
                                <span className="pd-spec-val">{specOrigin}</span>
                            </div>
                            <div className="pd-matrix-cell">
                                <span className="pd-spec-label">Category</span>
                                <span className="pd-spec-val">{stoneCat}</span>
                            </div>
                        </div>

                        {/* Surface Finishes */}
                        <div className="pd-spec-block">
                            <span className="pd-spec-label">Available Finishes</span>
                            <div className="pd-pill-row">
                                {specFinishes.map((fin, i) => (
                                    <span key={i} className="pd-finish-pill">{fin}</span>
                                ))}
                            </div>
                        </div>

                        {/* Recommended Applications */}
                        <div className="pd-spec-block">
                            <span className="pd-spec-label">Recommended Applications</span>
                            <div className="pd-pill-row">
                                {specApplications.map((app, i) => {
                                    const appMeta = KM_APPLICATIONS.find((a) => a.name === app);
                                    return (
                                        <span key={i} className="pd-app-pill">
                                            {appMeta ? (
                                                <Link to={appMeta.path} className="pd-app-pill-link">{app}</Link>
                                            ) : (
                                                app
                                            )}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Quotation & Direct WhatsApp Inquiry */}
                        <div className="pd-cta-stack">
                            <button
                                type="button"
                                className="pd-btn-primary"
                                onClick={() => navigate(`/get-quote?stone=${encodeURIComponent(product.name)}&image=${encodeURIComponent(currentGalleryItem.src)}`)}
                            >
                                <span>Request Custom Quotation</span>
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </button>

                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pd-btn-secondary"
                            >
                                <span>WhatsApp Live Lot Photos &amp; Pricing</span>
                            </a>
                        </div>

                        <div className="pd-yard-assurance">
                            <span>Bookmatched Lots</span>
                            <span className="pd-dot-sep">•</span>
                            <span>Video Slab Selection</span>
                            <span className="pd-dot-sep">•</span>
                            <span>Pan-India Crate Dispatch</span>
                        </div>
                    </div>
                </div>

                {/* ================= CRAFTSMANSHIP & SOURCING ASSURANCE ================= */}
                <div className="pd-craft-strip">
                    <div className="pd-craft-card">
                        <span className="pd-craft-num">01</span>
                        <h3>Curated Block Inspection</h3>
                        <p>Every slab lot is selected for consistent crystalline structure, vein flow, and structural integrity at our Kishangarh yard.</p>
                    </div>
                    <div className="pd-craft-card">
                        <span className="pd-craft-num">02</span>
                        <h3>Bookmatch &amp; Custom Profiling</h3>
                        <p>Precision gangsaw cutting with optional bookmatch pairing, chamfered edges, and bespoke thickness calibration.</p>
                    </div>
                    <div className="pd-craft-card">
                        <span className="pd-craft-num">03</span>
                        <h3>Safe Nationwide Delivery</h3>
                        <p>Securely packed in seasoned wooden A-frames and dispatched safely to residential, hospitality, and commercial sites across India.</p>
                    </div>
                </div>

                {/* ================= EXPLORE RELATED COLLECTION ================= */}
                <div className="pd-similar-section">
                    <div className="pd-similar-header">
                        <div>
                            <span className="pd-similar-eyebrow">Curated Pairing</span>
                            <h2 className="pd-similar-heading hero-text-animate">Explore Related Collection</h2>
                        </div>
                        <Link to={categoryRoute} className="pd-similar-all-link">
                            View Full {stoneCat} &rarr;
                        </Link>
                    </div>

                    <div className="pd-similar-grid">
                        {similarProducts.map((item, idx) => (
                            <div
                                key={`${item.name}-${idx}`}
                                className="pd-similar-card"
                                onClick={() => navigate(`/products/${encodeURIComponent(item.name)}`, { state: { product: item } })}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        navigate(`/products/${encodeURIComponent(item.name)}`, { state: { product: item } });
                                    }
                                }}
                            >
                                <div className="pd-similar-img-wrap">
                                    <img src={item.image} alt={item.name} loading="lazy" />
                                </div>
                                <div className="pd-similar-info">
                                    <span className="pd-similar-cat">{item.origin || item.category}</span>
                                    <h4 className="pd-similar-name">{item.name}</h4>
                                    <span className="pd-similar-link-text">Inspect Slab &rarr;</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ================= LIGHTBOX ZOOM MODAL ================= */}
            {lightboxOpen && createPortal(
                <div className="pd-lightbox-overlay" onClick={() => setLightboxOpen(false)} role="dialog" aria-modal="true" aria-label={`${product.name} full-screen gallery`}>
                    <div className="pd-lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button type="button" className="pd-lightbox-close" onClick={() => setLightboxOpen(false)} aria-label="Close lightbox">
                            &times;
                        </button>

                        {hasMultiplePhotos && (
                            <>
                                <button
                                    type="button"
                                    className="pd-lightbox-nav pd-lightbox-prev"
                                    onClick={handlePrevPhoto}
                                    aria-label="Previous photo"
                                >
                                    &lsaquo;
                                </button>
                                <button
                                    type="button"
                                    className="pd-lightbox-nav pd-lightbox-next"
                                    onClick={handleNextPhoto}
                                    aria-label="Next photo"
                                >
                                    &rsaquo;
                                </button>
                            </>
                        )}

                        <img src={currentGalleryItem.src} alt={`${product.name} - ${currentGalleryItem.label}`} loading="lazy" decoding="async" />

                        <div className="pd-lightbox-footer">
                            <span className="pd-lightbox-caption">
                                {product.name} &mdash; {currentGalleryItem.label}
                                {hasMultiplePhotos ? ` (${safeImageIndex + 1} / ${galleryItems.length})` : ''}
                            </span>

                            {hasMultiplePhotos && (
                                <div className="pd-lightbox-dots">
                                    {galleryItems.map((item, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            className={`pd-lightbox-dot ${safeImageIndex === idx ? 'active' : ''}`}
                                            onClick={() => setActiveImageIndex(idx)}
                                            aria-label={`View ${item.label}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
