import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { CSV_PRODUCTS, EXOTIC_MARBLE_PRODUCTS, COMPANY_INFO } from '../utils/constants';
import { EXPORT_METADATA, THICKNESS_OPTIONS, formatVideoEmbedUrl } from '../utils/exportData';
import { useDbProducts } from '../utils/useDbProducts';
import '../styles/ProductDetail.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const allDbProducts = useDbProducts('All', CSV_PRODUCTS);

    const decodedId = decodeURIComponent(id || '').trim();
    const normalizedId = decodedId.toLowerCase();

    const findExoticMatch = (value) => {
        if (!value) return null;
        return EXOTIC_MARBLE_PRODUCTS.find((p) =>
            p.name.toLowerCase() === value ||
            (p.slug && p.slug.toLowerCase() === value) ||
            (p.id && String(p.id).toLowerCase() === value) ||
            (Array.isArray(p.aliases) && p.aliases.some((a) => a.toLowerCase() === value))
        ) || null;
    };

    // 1. Resolve product from navigation state, exotic catalog (incl. aliases like Pavonazzo -> Paonazzo), or DB/CSV fallback
    const passedProduct = location.state?.product;
    const exoticMatch = findExoticMatch(normalizedId) || (passedProduct?.name ? findExoticMatch(passedProduct.name.toLowerCase()) : null);
    const fallbackProduct = allDbProducts.find((p, idx) =>
        p && (
            (p.name && p.name.toLowerCase() === normalizedId) ||
            (p.slug && p.slug.toLowerCase() === normalizedId) ||
            (Array.isArray(p.aliases) && p.aliases.some((a) => a.toLowerCase() === normalizedId)) ||
            (p.id !== undefined && String(p.id) === String(decodedId)) ||
            (p._id !== undefined && String(p._id) === String(decodedId)) ||
            String(idx + 1) === String(decodedId) ||
            String(idx) === String(decodedId)
        )
    ) || exoticMatch;

    const mergedFallback = useMemo(() => (
        fallbackProduct && exoticMatch
            ? { ...exoticMatch, ...fallbackProduct, images: (fallbackProduct.images && fallbackProduct.images.length > 0) ? fallbackProduct.images : exoticMatch.images }
            : fallbackProduct
    ), [fallbackProduct, exoticMatch]);

    const [product, setProduct] = useState(passedProduct || mergedFallback || null);
    const [loading, setLoading] = useState(!passedProduct && !mergedFallback);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('specs');
    const [sqFt, setSqFt] = useState(150);
    const [copiedSpec, setCopiedSpec] = useState(false);
    const [selectedThickness, setSelectedThickness] = useState('2');
    const [selectedFinish, setSelectedFinish] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
        setActiveImageIndex(0);
        setSelectedFinish('');
    }, [id]);

    useEffect(() => {
        const target = passedProduct || mergedFallback;
        if (target) {
            setProduct(target);
            setLoading(false);
            if (decodedId !== target.name && !isNaN(decodedId)) {
                navigate(`/products/${encodeURIComponent(target.name)}`, { replace: true, state: { product: target } });
            }
        }

        const fetchProduct = async () => {
            try {
                const productId = target ? (target._id || target.id) : id;
                if (!productId || String(productId).startsWith('db-') || String(productId).startsWith('csv-') || String(productId).startsWith('exotic-')) return;
                const res = await fetch(`${BACKEND_URL}/api/products/${productId}`);
                if (!res.ok) {
                    if (!target) throw new Error("Product not found");
                    return;
                }
                const data = await res.json();
                setProduct(prev => ({
                    ...data,
                    ...prev,
                    ...data,
                    images: (data.images && data.images.length > 0) ? data.images : (prev?.images || []),
                    image: data.image || (data.images && data.images[0]) || prev?.image || ''
                }));
            } catch (err) {
                console.error("Error fetching product:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, decodedId, passedProduct, mergedFallback, navigate]);

    if (loading) {
        return (
            <div className="pd-page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <h2 style={{ fontFamily: "var(--font-heading, 'Cormorant Garamond', serif)", fontSize: '28px', color: '#333' }}>Loading Product Details...</h2>
                    <p style={{ color: '#888', marginTop: '8px' }}>Retrieving live Kishangarh slab specifications</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="pd-page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
                <h2 style={{ fontFamily: "var(--font-heading, 'Cormorant Garamond', serif)", fontSize: '32px', color: '#111' }}>Product Not Found</h2>
                <p style={{ color: '#666', marginTop: '8px' }}>The requested natural stone could not be located in our active catalogue.</p>
                <button
                    onClick={() => navigate(-1)}
                    className="pd-back-btn"
                    style={{ marginTop: '24px' }}
                >
                    ← Return to Collection
                </button>
            </div>
        );
    }

    // Prepare unique display images (avoid repeating identical placeholder thumbnails)
    const rawImages = product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []);
    const uniqueImages = Array.from(new Set(rawImages.filter(Boolean)));
    const displayImages = uniqueImages.length > 0 ? uniqueImages : ['/granite_images/Absolute Black Granite.webp'];

    const isExoticStone = product.category === 'Exotic Marble' || product.stoneCategory === 'Exotic Marble' || Boolean(product.slabImage);
    const thumbLabels = isExoticStone
        ? [
            'Whole Slab View',
            'Living Hall Wall View',
            'Kitchen & Back Wall View',
            'Secondary Angle'
        ]
        : [
            'Lot Slab Photo',
            'Grain Close-Up',
            'Architectural View',
            'Secondary Angle'
        ];

    const specFinish = product.finish?.length > 0 ? product.finish : ['Polished', 'Honed', 'Leather', 'Flamed', 'Lapotra', 'Bush Hammered', 'Antique', 'Sandblasted'];
    const activeFinish = selectedFinish || specFinish[0] || 'Polished';
    const thicknessObj = THICKNESS_OPTIONS.find((t) => t.value === selectedThickness) || THICKNESS_OPTIONS[0];
    const embeddedVideo = formatVideoEmbedUrl(product.videoUrl);
    const specInterior = product.interior?.length > 0 ? product.interior : ['Flooring & Grand Lobbies', 'Kitchen Countertops & Islands', 'Feature Wall Cladding', 'Luxury Bathroom Vanities'];
    const specExterior = product.exterior?.length > 0 ? product.exterior : ['Building Facades', 'Outdoor Patios & Decks', 'Architectural Columns'];
    const specThickness = product.thickness || '2 cm (20 mm) & 3 cm (30 mm) Export Standard';
    const specSlipResistance = product.slipResistance || 'High (Textured Finish) / Medium-High (Polished)';

    // Interactive Calculator
    const numericSqFt = Math.max(10, Number(sqFt) || 0);
    const estimatedSlabs = Math.ceil(numericSqFt / 45); // Standard ~45 sq ft per slab

    // Similar Products
    const similarPool = isExoticStone ? EXOTIC_MARBLE_PRODUCTS : allDbProducts;
    const similarProducts = similarPool
        .filter(p => (isExoticStone || p.category === product.category || p.material === product.material || p.stoneCategory === product.category) && p.name !== product.name)
        .slice(0, 4);

    const handleShare = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href);
            setCopiedSpec(true);
            setTimeout(() => setCopiedSpec(false), 2500);
        }
    };

    const handleWhatsApp = () => {
        const text = encodeURIComponent(
            `Hello, I am interested in ${product.name} (~${numericSqFt} sq. ft. / ~${estimatedSlabs} slabs). Please share current lot pricing and availability.`
        );
        window.open(`https://wa.me/91${COMPANY_INFO.phone}?text=${text}`, '_blank');
    };

    const handleExportQuote = () => {
        navigate(
            `/export-quote?stone=${encodeURIComponent(product.name)}&thickness=${selectedThickness}&finish=${encodeURIComponent(activeFinish)}`
        );
    };

    const handleRequestLotVideo = () => {
        const text = encodeURIComponent(
            `Hello ${COMPANY_INFO.name}, please share natural-light lot photos and a live walk-around video for ${product.name} (${selectedThickness} cm, ${activeFinish}) from your Kishangarh factory for export (FOB Mundra).`
        );
        window.open(`https://wa.me/91${COMPANY_INFO.phone}?text=${text}`, '_blank');
    };

    const handleQuote = () => {
        navigate(`/get-quote?stone=${encodeURIComponent(product.name)}&image=${encodeURIComponent(displayImages[0] || '')}&sqft=${numericSqFt}`);
    };

    return (
        <div className="pd-page-container">
            {/* ================= HERO BANNER ================= */}
            <div className="pd-hero-banner" style={{ backgroundImage: `url(${displayImages[activeImageIndex] || displayImages[0]})` }}>
                <div className="pd-hero-banner-overlay"></div>
                <div className="pd-hero-banner-content">
                    <div className="pd-breadcrumb-hero">
                        <span>Kishangarh Facility</span> /{' '}
                        <span>Natural Slabs</span> /{' '}
                        <span>{product.category || product.material || 'Granite'}</span> /{' '}
                        <span className="pd-breadcrumb-current-hero">{product.name}</span>
                    </div>
                    <h1 className="pd-hero-title">{product.name}</h1>
                    <div className="pd-hero-subtitle">
                        NATURAL {product.category || product.material || 'STONE'} SLAB DETAILS
                    </div>
                </div>
            </div>

            <div className="pd-content-wrapper pd-content-overlap">

                {/* ================= 1. TOP EDITORIAL BREADCRUMB & BAR ================= */}
                <div className="pd-top-bar">
                    <button
                        onClick={() => navigate(-1)}
                        className="pd-back-btn"
                    >
                        ← Return to Collection
                    </button>

                    <div className="pd-top-actions" style={{ marginLeft: 'auto' }}>
                        <button type="button" className="pd-action-icon-btn" onClick={handleShare}>
                            {copiedSpec ? 'Link Copied!' : 'Share Stone Details'}
                        </button>
                        <button
                            type="button"
                            className="pd-action-icon-btn"
                            onClick={() => window.print()}
                        >
                            Print Spec Sheet
                        </button>
                    </div>
                </div>

                {/* ================= 2. MAIN HERO SHOWCASE GRID ================= */}
                <div className="pd-hero-grid">

                    {/* LEFT COLUMN: Interactive Gallery */}
                    <div className="pd-gallery-section">
                        <div
                            className="pd-main-image-wrapper"
                            onClick={() => setLightboxOpen(true)}
                            title="Click to zoom high-resolution slab texture"
                        >
                            <div className="pd-slab-badge-strip">
                                <div className="pd-badge-pill gold">
                                    QUARRY GRADE: A+ EXCLUSIVE
                                </div>
                                <div className="pd-badge-pill">
                                    100% NATURAL KISHANGARH ORIGIN
                                </div>
                            </div>

                            <img
                                src={displayImages[activeImageIndex]}
                                alt={`${product.name} - ${thumbLabels[activeImageIndex]}`}
                                fetchPriority="high"
                                decoding="async"
                                className="pd-main-image"
                            />

                            <div className="pd-zoom-indicator">
                                Click to Open Fullscreen Lightbox
                            </div>
                        </div>

                        {/* Thumbnail Selector Strip (only shown when multiple unique photos exist) */}
                        {displayImages.length > 1 && (
                            <div className="pd-thumbnails-grid">
                                {displayImages.map((imgUrl, idx) => (
                                    <div
                                        key={idx}
                                        className={`pd-thumb-card ${activeImageIndex === idx ? 'active' : ''}`}
                                        onClick={() => setActiveImageIndex(idx)}
                                    >
                                        <img src={imgUrl} alt={`${product.name} View ${idx + 1}`} loading="lazy" decoding="async" className="pd-thumb-img" />
                                        <div className="pd-thumb-label">{thumbLabels[idx] || `Lot View ${idx + 1}`}</div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Natural-Light Lot Video Section */}
                        <div style={{
                            marginTop: '18px',
                            border: '1px solid var(--pd-border)',
                            borderRadius: '14px',
                            padding: '16px 18px',
                            background: 'var(--pd-bg-surface)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                                <div>
                                    <strong style={{ fontSize: '14px', color: '#141518', display: 'block' }}>Natural-Light Lot Video</strong>
                                    <span style={{ fontSize: '12px', color: '#6b6359' }}>
                                        {embeddedVideo
                                            ? 'Recorded at our Kishangarh stockyard under daylight'
                                            : 'Request a live daylight walk-around video of active slab bundles'}
                                    </span>
                                </div>
                                {!embeddedVideo && (
                                    <button
                                        type="button"
                                        onClick={handleRequestLotVideo}
                                        style={{
                                            border: 'none',
                                            background: '#1fa855',
                                            color: '#fff',
                                            padding: '9px 14px',
                                            borderRadius: '8px',
                                            fontSize: '12px',
                                            fontWeight: 700,
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Request Lot Video
                                    </button>
                                )}
                            </div>
                            {embeddedVideo?.type === 'video' && (
                                <video src={embeddedVideo.src} controls style={{ width: '100%', borderRadius: '10px', marginTop: '12px', background: '#000' }} />
                            )}
                            {embeddedVideo?.type === 'iframe' && (
                                <iframe
                                    src={embeddedVideo.src}
                                    title={`${product.name} Natural-Light Video`}
                                    allowFullScreen
                                    style={{ width: '100%', aspectRatio: '16/9', border: 0, borderRadius: '10px', marginTop: '12px' }}
                                />
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Architectural Stone Dossier */}
                    <div className="pd-dossier-section">
                        <div className="pd-category-tag">
                            NATURAL {product.category || product.material || 'STONE'} SLAB DETAILS
                        </div>

                        <h1 className="pd-product-title">{product.name}</h1>

                        <div className="pd-starting-price-badge" style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            background: 'linear-gradient(135deg, #fdfaf4, #f8f3e9)',
                            border: '1px solid #e8dec8',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            marginBottom: '16px',
                            color: '#222'
                        }}>
                            <span style={{ fontSize: '13px', color: '#776952', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Starting Price:</span>
                            <span style={{ fontSize: '18px', fontWeight: '800', color: 'var(--color-primary, #b48e5d)' }}>
                                Starts from ₹{product.startingPrice || product.minPrice || product.price || '100'} / sq. ft.
                            </span>
                        </div>

                        <div className="pd-quick-specs-row" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '12px' }}>
                            <div className="pd-quick-spec-pill" style={{ width: '100%', alignItems: 'flex-start', flexWrap: 'wrap', borderRadius: '16px', padding: '12px 16px' }}>
                                <span style={{ marginTop: '4px' }}>Export Finish:</span>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', flex: 1 }}>
                                    {specFinish.map((f, i) => (
                                        <button
                                            type="button"
                                            key={i}
                                            onClick={() => setSelectedFinish(f)}
                                            style={{
                                                background: activeFinish === f ? '#141518' : 'var(--pd-bg-page)',
                                                color: activeFinish === f ? '#f3dcc2' : '#222',
                                                padding: '5px 12px',
                                                borderRadius: '20px',
                                                border: activeFinish === f ? '1px solid #141518' : '1px solid var(--pd-border)',
                                                fontSize: '12px',
                                                fontWeight: 700,
                                                cursor: 'pointer'
                                            }}
                                        >{f}</button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="pd-quick-specs-row" style={{ borderBottom: 'none', paddingBottom: '0', marginBottom: '12px' }}>
                            <div className="pd-quick-spec-pill" style={{ width: '100%', alignItems: 'center', flexWrap: 'wrap', borderRadius: '16px', padding: '12px 16px', gap: '10px' }}>
                                <span>Thickness:</span>
                                {THICKNESS_OPTIONS.map((opt) => (
                                    <button
                                        type="button"
                                        key={opt.value}
                                        onClick={() => setSelectedThickness(opt.value)}
                                        style={{
                                            background: selectedThickness === opt.value ? '#b88554' : 'var(--pd-bg-page)',
                                            color: selectedThickness === opt.value ? '#fff' : '#222',
                                            padding: '6px 14px',
                                            borderRadius: '20px',
                                            border: selectedThickness === opt.value ? '1px solid #b88554' : '1px solid var(--pd-border)',
                                            fontSize: '12px',
                                            fontWeight: 700,
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Export Container Quick-Specs */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                            gap: '10px',
                            background: '#faf7f2',
                            border: '1px solid #e6dccd',
                            borderRadius: '14px',
                            padding: '14px 16px',
                            marginBottom: '16px',
                            fontSize: '12px'
                        }}>
                            <div><span style={{ color: '#776952', display: 'block', fontSize: '11px' }}>HS Code</span><strong>{product.hsCode || EXPORT_METADATA.hsCodeSlabs}</strong></div>
                            <div><span style={{ color: '#776952', display: 'block', fontSize: '11px' }}>Est. Weight ({thicknessObj.label})</span><strong>~{thicknessObj.kgPerSqm} kg/m² (~{thicknessObj.kgPerSqft} kg/ft²)</strong></div>
                            <div><span style={{ color: '#776952', display: 'block', fontSize: '11px' }}>20 ft Container Cap.</span><strong>{selectedThickness === '2' ? '~420–450 m² (80–95 slabs)' : '~280–300 m² (55–65 slabs)'}</strong></div>
                            <div><span style={{ color: '#776952', display: 'block', fontSize: '11px' }}>Export Port</span><strong>FOB Mundra, India</strong></div>
                            <div><span style={{ color: '#776952', display: 'block', fontSize: '11px' }}>Packing</span><strong>ISPM-15 Wooden Bundles</strong></div>
                            <div><span style={{ color: '#776952', display: 'block', fontSize: '11px' }}>Lead Time / MOQ</span><strong>{product.leadTime || '15–25 Days'} / 1×20 ft</strong></div>
                        </div>

                        <div className="pd-quick-specs-row">
                            <div className="pd-quick-spec-pill">
                                Factory: <strong>{EXPORT_METADATA.factoryAddress}</strong>
                            </div>
                        </div>

                        <div className="pd-curator-note-box">
                            <div className="pd-curator-title">
                                <span>{product.tagline ? product.tagline : 'Note'}</span>
                            </div>
                            <p className="pd-description-text">
                                {product.description || `An exceptional natural ${product.category || 'stone'} sourced from premier quarries and masterfully cut at our Kishangarh facility. Renowned for its distinctive mineral veining, structural durability, and timeless appeal across residential and hospitality spaces.`}
                            </p>
                            {product.whereItSuits && (
                                <p className="pd-description-text" style={{ marginTop: '10px', fontSize: '13px', color: '#4a433b' }}>
                                    <strong>Where it suits:</strong> {product.whereItSuits}
                                </p>
                            )}
                            {Array.isArray(product.pairsWellWith) && product.pairsWellWith.length > 0 && (
                                <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#6b6359' }}>Pairs well with:</span>
                                    {product.pairsWellWith.map((pairName) => (
                                        <button
                                            key={pairName}
                                            type="button"
                                            onClick={() => navigate(`/products/${encodeURIComponent(pairName)}`)}
                                            style={{
                                                border: '1px solid #d9cbb6',
                                                background: '#fff',
                                                color: '#3a3228',
                                                padding: '3px 10px',
                                                borderRadius: '14px',
                                                fontSize: '12px',
                                                fontWeight: 600,
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {pairName}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Interactive Slab & Project Area Calculator */}


                        {/* Action Button Stack */}
                        <div className="pd-actions-stack" style={{ display: 'grid', gap: '10px' }}>
                            <button
                                type="button"
                                className="pd-btn-primary-quote"
                                onClick={handleExportQuote}
                                style={{ background: '#b88554' }}
                            >
                                <span>Add to FOB Mundra Export Quote Sheet ({selectedThickness} cm • {activeFinish})</span>
                            </button>
                            <button
                                type="button"
                                className="pd-btn-primary-quote"
                                onClick={handleQuote}
                                style={{ background: '#141518' }}
                            >
                                <span>Request Domestic / WhatsApp Quotation</span>
                            </button>
                        </div>

                        <div className="pd-assurance-strip">
                            <div className="pd-assurance-item">
                                <strong>Kishangarh Direct Factory</strong>
                            </div>
                            <div className="pd-assurance-item">
                                <strong>SGS / BV Inspection Welcome</strong>
                            </div>
                            <div className="pd-assurance-item">
                                <strong>Worldwide Export • FOB Mundra</strong>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= 3. TECHNICAL SPECIFICATIONS & APPLICATIONS TABS ================= */}

                {/* ================= 4. SIMILAR ATELIER STONES CAROUSEL / GRID ================= */}
                {similarProducts.length > 0 && (
                    <div className="pd-similar-section">
                        <div className="pd-section-title-row">
                            <div>
                                <h2>More From Our {product.category || 'Natural Stone'} Collection</h2>
                                <p>Explore complementary natural slabs selected from the same collection</p>
                            </div>
                        </div>

                        <div className="pd-similar-grid">
                            {similarProducts.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="pd-similar-card"
                                    onClick={() => navigate(`/products/${encodeURIComponent(item.name)}`, { state: { product: item } })}
                                >
                                    <div className="pd-similar-img-wrapper">
                                        <img
                                            src={item.image || item.images?.[0] || '/granite_images/Absolute Black Granite.webp'}
                                            alt={item.name}
                                            loading="lazy"
                                            decoding="async"
                                            className="pd-similar-img"
                                        />
                                    </div>
                                    <div className="pd-similar-info">
                                        <span className="pd-similar-cat">{item.category || item.material || 'Stone'}</span>
                                        <h4 className="pd-similar-name">{item.name}</h4>
                                        <div className="pd-similar-link">
                                            <span>View Details →</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* ================= 5. FULLSCREEN ZOOM LIGHTBOX MODAL ================= */}
            {lightboxOpen && createPortal(
                <div className="pd-lightbox-overlay" onClick={() => setLightboxOpen(false)}>
                    <button
                        type="button"
                        className="pd-lightbox-close"
                        onClick={() => setLightboxOpen(false)}
                        title="Close Fullscreen View"
                    >
                        ✕
                    </button>
                    <div className="pd-lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={displayImages[activeImageIndex]}
                            alt={`${product.name} Fullscreen Texture`}
                            className="pd-lightbox-img"
                        />
                        <div className="pd-lightbox-caption">
                            {product.name} — {thumbLabels[activeImageIndex]} • High-Resolution Kishangarh Slab Inspection
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
