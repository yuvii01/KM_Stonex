import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate, useParams } from 'react-router-dom';
import '../../styles/pages.css';
import '../../styles/ApplicationFilters.css';
import SEOHead from '../../components/SEOHead';
import { getBreadcrumbSchema } from '../../utils/seo';
import CategorySEOBlock from '../../components/CategorySEOBlock';
import ProductLoader from '../../components/ProductLoader';
import NoProductsFound from '../../components/NoProductsFound';
import FadeUp from '../../components/animations/FadeUp';
import StaggerGroup from '../../components/animations/StaggerGroup';
import ColorDot from '../../components/ColorDot';
import { inferStoneColor } from '../../utils/stoneColors';
import { useDemand } from '../../context/DemandContext';
import { useDbProducts } from '../../utils/useDbProducts';
import { useMobileFilterDrawer } from '../../utils/useMobileFilterDrawer';
import {
  CSV_PRODUCTS,
  Onyx_products,
  Quartz_products,
  OTHER_NATURAL_STONES,
  ROYAL_GEM_STONE_PRODUCTS
} from '../../utils/constants';
import PAVING_PRODUCTS from '../../utils/paving_landscape.json';
import {
  KM_APPLICATIONS,
  APPLICATION_STONE_TYPES,
  ALL_COLLECTION_SUBITEMS,
  normalizeApplications,
  resolveApplicationFromParam,
  getDefaultApplicationsForMaterial,
  productMatchesCollectionSubItem
} from '../../utils/applications';

const EXTRA_APPLICATION_MARBLES_AND_GRANITES = [
  { name: 'Katni Beige Marble', image: '/indian_marble_images/Katni Marble.jpg', category: 'Beige', material: 'Marble', origin: 'Katni' },
  { name: 'Bottochino Italian Marble', image: '/indian_marble_images/Botticino Sicilia.png', category: 'Beige', material: 'Marble', origin: 'Italian' },
  { name: 'Turkish Light Beige Marble', image: '/indian_marble_images/Athens Beige.png', category: 'Beige', material: 'Marble', origin: 'Turkish' },
  { name: 'Spanish Emperador Dark Marble', image: '/indian_marble_images/Dark Emperador.png', category: 'Brown', material: 'Marble', origin: 'Spanish' },
  { name: 'Fantasy Brown Marble', image: '/indian_marble_images/Fantasy brown marble.png', category: 'Brown', material: 'Marble', origin: 'Kishangarh' },
  { name: 'Armani Brown Marble', image: '/indian_marble_images/Armani Brown.png', category: 'Brown', material: 'Marble', origin: 'Italian' },
  { name: 'Armani Grey Marble', image: '/indian_marble_images/Armani Grey.png', category: 'Grey', material: 'Marble', origin: 'Italian' },
  { name: 'Carrara Bardiglio Marble', image: '/indian_marble_images/Carrara Bardiglio.png', category: 'Grey', material: 'Marble', origin: 'Italian' },
  { name: 'Baltic Pink Marble', image: '/indian_marble_images/Baltic Pink.png', category: 'Pink', material: 'Marble', origin: 'Italian' },
  { name: 'Makrana Pink Marble', image: '/indian_marble_images/Makrana pink marble.png', category: 'Pink', material: 'Marble', origin: 'Makrana white' },
  { name: 'Jaisalmer Yellow Marble', image: '/indian_marble_images/Jaisalmer Yellow marble.png', category: 'Yellow', material: 'Marble', origin: 'Jaisalmer Yellow' },
  { name: 'Black Forest Marble', image: '/indian_marble_images/Black Forest.jpg', category: 'Black', material: 'Marble', origin: 'Kishangarh' },
  { name: 'Volakas Greece Marble', image: '/indian_marble_images/Statuario.jpg', category: 'White', material: 'Marble', origin: 'Greece' },
  { name: 'Donna Grey Granite', image: '/granite_images/Donna Grey Granite.webp', category: 'Grey', material: 'Granite', origin: 'North India' },
  { name: 'Crystal Yellow Granite', image: '/granite_images/Crystal Yellow Granite.webp', category: 'Yellow', material: 'Granite', origin: 'North India' },
];

const getCleanImage = (imgUrl) => {
  if (!imgUrl) return '/indian_marble_images/Indian statuario marble.png';
  return imgUrl;
};

const buildFallbackCatalog = () => {
  const normalizedPaving = PAVING_PRODUCTS.map((p) => ({
    ...p,
    material: 'Paving and Landscape',
    pavingCategory: p.category || 'Stones',
    isPavingLandscape: true,
  }));

  const combined = [
    ...CSV_PRODUCTS,
    ...EXTRA_APPLICATION_MARBLES_AND_GRANITES,
    ...Onyx_products,
    ...Quartz_products,
    ...OTHER_NATURAL_STONES,
    ...ROYAL_GEM_STONE_PRODUCTS,
    ...normalizedPaving
  ];
  const seen = new Set();
  const deduped = [];
  combined.forEach((p, idx) => {
    const key = (p.name || '').toLowerCase().trim();
    if (!key || seen.has(key)) return;
    seen.add(key);

    const isSemiPrecious = Boolean(
      p.isRoyalGemStone ||
      p.category === 'Royal Gemstone' ||
      ['Agate', 'Shellstone', 'Gemstone', 'Fossil', 'Jasper'].includes(p.material)
    );
    const isPaving = Boolean(p.isPavingLandscape);
    const rawMaterial = p.material || p.category || 'Granite';
    const mat = isSemiPrecious ? 'Semi Precious Stones' : (isPaving ? 'Cobbles & Stones' : rawMaterial);
    const apps = getDefaultApplicationsForMaterial(isSemiPrecious ? 'Royal Gemstone' : (isPaving ? 'paving' : mat));
    const resolvedColor = inferStoneColor(p);

    deduped.push({
      id: `app-cat-${idx}`,
      name: p.name,
      image: getCleanImage(p.image),
      images: [getCleanImage(p.image)],
      category: resolvedColor,
      color: resolvedColor,
      colorCategory: resolvedColor,
      material: mat,
      rawMaterial,
      isPavingLandscape: isPaving,
      pavingCategory: p.pavingCategory || '',
      type: p.type || '',
      variety: p.variety || p.type || '',
      stoneCategory: p.material || p.category || mat,
      origin: p.origin || (isSemiPrecious ? 'Atelier Kishangarh' : 'India / Imported'),
      applications: apps,
      description: `Selected ${p.name} (${mat}) slab calibrated at KM Stonex Kishangarh for ${apps.join(', ').toLowerCase()}.`,
    });
  });
  return deduped;
};

const FALLBACK_CATALOG = buildFallbackCatalog();

export default function Applications({ forcedAppSlug = null }) {
  const { tileName, appSlug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addDemand, removeDemand, demands } = useDemand();
  const { isOpen: mobileFiltersOpen, close: closeMobileFilters, toggle: toggleMobileFilters } = useMobileFilterDrawer();

  const dbAndFallbackProducts = useDbProducts('All', FALLBACK_CATALOG);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const [openGroups, setOpenGroups] = useState(() => ({
    'marble-by-color': true,
  }));

  const [filters, setFilters] = useState({
    collectionSubIds: [],
  });

  // Redirect legacy ?type=<slug> or ?filter=<slug> queries to dedicated application page routes
  useEffect(() => {
    if (forcedAppSlug) return;
    const queryType = searchParams.get('type') || searchParams.get('filter');
    if (queryType) {
      const resolved = resolveApplicationFromParam(queryType);
      if (resolved) {
        navigate(`/applications/${resolved.slug}`, { replace: true });
      }
    }
  }, [forcedAppSlug, searchParams, navigate]);

  const activeRouteSlug = forcedAppSlug || appSlug || tileName || '';
  const routeAppMeta = useMemo(
    () => (activeRouteSlug ? resolveApplicationFromParam(activeRouteSlug) : null),
    [activeRouteSlug]
  );

  // Sync route application & optional ?stoneType= / ?material= query params
  useEffect(() => {
    const materialParam = searchParams.get('stoneType') || searchParams.get('material');
    let nextSubIds = [];
    if (materialParam) {
      const lower = materialParam.toLowerCase();
      if (lower.includes('italian')) nextSubIds = ['italian-all'];
      else if (lower.includes('marble')) nextSubIds = ['marble-all'];
      else if (lower.includes('granite')) nextSubIds = ['granite-all'];
      else if (lower.includes('quartzite') || lower.includes('exotic')) nextSubIds = ['exotic-all'];
      else if (lower.includes('cobble') || lower.includes('pebble') || lower.includes('paving')) nextSubIds = ['cobbles-all'];
      else if (lower.includes('sandstone') || lower.includes('limestone') || lower.includes('slate') || lower.includes('basalt') || lower.includes('other')) nextSubIds = ['other-all'];
      else nextSubIds = ['more-all'];
    }

    setFilters({
      collectionSubIds: nextSubIds,
    });
    setCurrentPage(1);
  }, [routeAppMeta, searchParams]);

  const isDedicatedAppPage = Boolean(routeAppMeta);

  // Normalize all products with explicit DB apps, material category, and inferred color
  const normalizedCatalog = useMemo(() => {
    return dbAndFallbackProducts.map((p, idx) => {
      const explicitApps = normalizeApplications(p);
      const hasExplicitDbApps = explicitApps.length > 0;
      const effectiveApps = hasExplicitDbApps
        ? explicitApps
        : getDefaultApplicationsForMaterial(p.material || p.stoneCategory || p.category);

      const rawImg = p.thumbnail
        ? (p.thumbnail.startsWith('http') || p.thumbnail.startsWith('data:')
          ? p.thumbnail
          : `${import.meta.env.VITE_BACKEND_URL || ''}${p.thumbnail}`)
        : (p.image || (p.images && p.images[0]) || '');

      const isSemiPrecious = Boolean(
        p.isRoyalGemStone ||
        p.stoneCategory === 'Royal Gemstone' ||
        ['Agate', 'Shellstone', 'Gemstone', 'Fossil', 'Jasper', 'Semi Precious Stones'].includes(p.material)
      );
      const isPaving = Boolean(
        p.isPavingLandscape ||
        String(p.material || p.stoneCategory || '').toLowerCase().includes('paving')
      );
      const displayMaterial = isSemiPrecious
        ? 'Semi Precious Stones'
        : isPaving
          ? 'Cobbles & Stones'
          : (p.material || p.stoneCategory || p.category || 'Natural Stone');
      const colorValue = inferStoneColor(p);

      return {
        ...p,
        id: p.id || p._id || `stone-${idx}`,
        resolvedImage: getCleanImage(rawImg),
        displayMaterial,
        rawMaterial: p.rawMaterial || p.material || p.stoneCategory || p.category || '',
        isPavingLandscape: isPaving,
        pavingCategory: p.pavingCategory || (isPaving ? p.category : ''),
        colorValue,
        resolvedApplications: effectiveApps,
        hasExplicitDbApps
      };
    });
  }, [dbAndFallbackProducts]);

  const toggleGroupOpen = (groupId) => {
    setOpenGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const handleFilterChange = (category, value) => {
    setFilters((prev) => {
      const current = prev[category] || [];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [category]: next };
    });
    setCurrentPage(1);
  };

  const resetAllFilters = () => {
    setFilters({
      collectionSubIds: [],
    });
    setCurrentPage(1);
  };

  const appScopedProducts = useMemo(() => {
    if (!routeAppMeta) return normalizedCatalog;
    return normalizedCatalog.filter((p) =>
      p.resolvedApplications.includes(routeAppMeta.name)
    );
  }, [normalizedCatalog, routeAppMeta]);

  // Dynamically hide empty sub-options and empty filter groups for the active application
  const visibleCollectionGroups = useMemo(() => {
    return APPLICATION_STONE_TYPES.map((group) => {
      const specificItems = group.items.filter(
        (sub) => !sub.isAll && appScopedProducts.some((p) => productMatchesCollectionSubItem(p, sub))
      );

      if (specificItems.length === 0) {
        return null;
      }

      const allItem = group.items.find((sub) => sub.isAll);
      const allHasProducts = allItem
        ? appScopedProducts.some((p) => productMatchesCollectionSubItem(p, allItem))
        : false;

      const visibleItems = allItem && allHasProducts
        ? [allItem, ...specificItems]
        : specificItems;

      return {
        ...group,
        items: visibleItems,
      };
    }).filter(Boolean);
  }, [appScopedProducts]);

  const selectedSubItems = useMemo(() => {
    const visibleIds = new Set(visibleCollectionGroups.flatMap((g) => g.items.map((i) => i.id)));
    return ALL_COLLECTION_SUBITEMS.filter(
      (item) => filters.collectionSubIds.includes(item.id) && visibleIds.has(item.id)
    );
  }, [filters.collectionSubIds, visibleCollectionGroups]);

  const filteredProducts = useMemo(() => {
    const matched = appScopedProducts.filter((p) => {
      const matchesCollection =
        selectedSubItems.length === 0 ||
        selectedSubItems.some((subItem) => productMatchesCollectionSubItem(p, subItem));

      return matchesCollection;
    });

    return [...matched].sort((a, b) => Number(b.hasExplicitDbApps) - Number(a.hasExplicitDbApps));
  }, [appScopedProducts, selectedSubItems]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  const activeAppMeta = routeAppMeta;

  const pageTitleText = activeAppMeta ? activeAppMeta.name : 'All Stone Applications';
  const heroSubtitleText = activeAppMeta
    ? activeAppMeta.description
    : 'Explore natural marble, granite, quartzite, onyx, and semi-precious slabs curated for our 6 signature architectural spaces.';
  const heroBg = activeAppMeta ? activeAppMeta.image : '/applications/flooring.jpg';

  const hasActiveFilterChips = selectedSubItems.length > 0;

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  return (
    <>
      <SEOHead
        pageKey="applications"
        title={activeAppMeta ? `${activeAppMeta.name} Stones & Slabs | KM Stonex Kishangarh` : undefined}
        description={activeAppMeta ? `${activeAppMeta.description} Explore calibrated slabs directly from KM Stonex Kishangarh.` : undefined}
        keywords={activeAppMeta ? activeAppMeta.seoKeywords : undefined}
        structured={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Applications', path: '/applications' },
          ...(activeAppMeta ? [{ name: activeAppMeta.name, path: `/applications/${activeAppMeta.slug}` }] : [])
        ])}
      />
      <div className="page products-page app-showcase-page">
        <section
          className="app-hero-section"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(255, 252, 248, 0.34) 0%, rgba(20, 16, 13, 0.14) 52%, rgba(250, 247, 244, 0.88) 100%), url("${encodeURI(heroBg)}")`,
          }}
        >
          <div className="app-hero-inner">
            <div className="app-hero-card">
              <FadeUp>
                <span className="app-hero-eyebrow">
                  {activeAppMeta?.tagline || 'ARCHITECTURAL STONE SPACES · KISHANGARH'}
                </span>
              </FadeUp>
              <FadeUp>
                <h1 className="hero-text-animate">{pageTitleText}</h1>
              </FadeUp>
              <FadeUp delay={0.15}>
                <p className="app-hero-subtitle">{heroSubtitleText}</p>
              </FadeUp>
              {!activeAppMeta && (
                <FadeUp delay={0.25}>
                  <div className="app-hero-meta-pills">
                    <span className="app-hero-pill">6 Signature Spaces</span>
                    <span className="app-hero-pill">{appScopedProducts.length}+ Curated Slabs</span>
                    <span className="app-hero-pill">Factory-Calibrated Lots</span>
                  </div>
                </FadeUp>
              )}
            </div>
          </div>
        </section>

        {/* Visual 6-Application Architectural Spaces Strip */}
        <section className="app-spaces-section">
          <div className="app-spaces-inner">
            <div className="app-spaces-header">
              <div>
                <span className="app-spaces-kicker">Browse By Environment</span>
                <h2 className="app-spaces-title hero-text-animate">Signature Architectural Applications</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/applications')}
                className={`app-all-spaces-btn ${!isDedicatedAppPage ? 'is-active' : ''}`}
              >
                All Spaces ({normalizedCatalog.length})
              </button>
            </div>

            <div className="app-spaces-grid">
              {KM_APPLICATIONS.map((app) => {
                const isSelected = routeAppMeta?.slug === app.slug;
                return (
                  <button
                    key={app.slug}
                    type="button"
                    onClick={() => navigate(`/applications/${app.slug}`)}
                    className={`app-space-card ${isSelected ? 'is-active' : ''}`}
                  >
                    <div className="app-space-thumb">
                      <img src={app.image} alt={app.name} loading="lazy" decoding="async" />
                      {isSelected && <span className="app-space-badge">Active</span>}
                    </div>
                    <div className="app-space-meta">
                      <span className="app-space-name">{app.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="products-section app-catalog-section">
          <div className="container category-layout-container">
            <button
              type="button"
              className="filter-mobile-toggle"
              aria-expanded={mobileFiltersOpen}
              onClick={toggleMobileFilters}
            >
              View Filters
            </button>

            {mobileFiltersOpen && (
              <div
                className="km-filter-backdrop"
                onClick={closeMobileFilters}
                aria-hidden="true"
              />
            )}

            <aside className={`filter-sidebar km-app-sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
              <div className="sidebar-mobile-header">
                <h3>Filter Collections</h3>
                <button
                  type="button"
                  className="close-sidebar-btn"
                  aria-label="Close filters"
                  onClick={closeMobileFilters}
                >
                  ✕
                </button>
              </div>

              {/* Card 1: FILTER COLLECTIONS (Dynamically filtered to non-empty groups & options) */}
              <div className="km-filter-card">
                <h4 className="km-filter-eyebrow">FILTER COLLECTIONS</h4>
                <div className="km-accordion-stack">
                  {visibleCollectionGroups.map((group) => {
                    const isOpen = Boolean(openGroups[group.id]);
                    const selectedInGroup = group.items.filter((sub) =>
                      filters.collectionSubIds.includes(sub.id)
                    ).length;

                    return (
                      <div
                        key={group.id}
                        className={`km-accordion-group ${isOpen ? 'is-open' : ''}`}
                      >
                        <button
                          type="button"
                          className="km-accordion-trigger"
                          aria-expanded={isOpen}
                          onClick={() => toggleGroupOpen(group.id)}
                        >
                          <span className="km-accordion-title-wrap">
                            <span className="km-accordion-title">{group.name}</span>
                            {selectedInGroup > 0 && (
                              <span className="km-accordion-count">{selectedInGroup}</span>
                            )}
                          </span>
                          <span className="km-accordion-toggle-icon" aria-hidden="true">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="km-accordion-list">
                            {group.items.map((sub) => {
                              const isSelected = filters.collectionSubIds.includes(sub.id);
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  className={`km-collection-option ${isSelected ? 'is-selected' : ''}`}
                                  onClick={() => handleFilterChange('collectionSubIds', sub.id)}
                                >
                                  <span className="km-collection-option-left">
                                    {sub.dotColor ? (
                                      <ColorDot color={sub.dotColor} size={13} />
                                    ) : (
                                      <span
                                        aria-hidden="true"
                                        className="km-collection-dot-fallback"
                                        style={{ background: sub.dotHex || '#d4c8ba' }}
                                      />
                                    )}
                                    <span>{sub.label}</span>
                                  </span>
                                  {isSelected && (
                                    <span className="km-collection-check" aria-hidden="true">✓</span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                className="km-mobile-apply-btn"
                onClick={closeMobileFilters}
              >
                Apply &amp; View Stones ({filteredProducts.length})
              </button>
            </aside>

            <div className="products-grid-container" style={{ flex: 1 }}>
              <div className="app-results-bar">
                <span className="app-results-count">
                  Showing <strong>{filteredProducts.length === 0 ? 0 : startIndex + 1}–{Math.min(endIndex, filteredProducts.length)}</strong> of <strong>{filteredProducts.length}</strong> curated slabs
                  {activeAppMeta ? ` for ${activeAppMeta.name}` : ''}
                </span>
                {hasActiveFilterChips && (
                  <button type="button" onClick={resetAllFilters} className="app-results-reset">
                    Reset Collection Filters
                  </button>
                )}
              </div>

              {hasActiveFilterChips && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', color: '#555', marginRight: '8px' }}>Active Filters:</span>

                  {selectedSubItems.map((sub) => (
                    <div key={sub.id} style={{ padding: '4px 12px', background: '#faf3ef', border: '1px solid #eadad1', borderRadius: '16px', fontSize: '12px', color: '#9e4736', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {sub.dotColor ? (
                        <ColorDot color={sub.dotColor} size={11} />
                      ) : (
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: sub.dotHex || '#d4c8ba', border: '1px solid rgba(0,0,0,0.16)', display: 'inline-block' }} />
                      )}
                      <span>{sub.chipLabel || sub.label}</span>
                      <span style={{ cursor: 'pointer', fontWeight: 'bold' }} onClick={() => handleFilterChange('collectionSubIds', sub.id)}>×</span>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={resetAllFilters}
                    style={{ background: 'none', border: 'none', color: '#9e4736', fontSize: '12px', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Clear All
                  </button>
                </div>
              )}

              {dbAndFallbackProducts.loading && paginatedProducts.length === 0 ? (
                <ProductLoader text={`Loading ${pageTitleText}...`} />
              ) : filteredProducts.length === 0 ? (
                <NoProductsFound
                  title="No Application Stones Found"
                  description="No slabs matched your selected collection and color filters. Reset filters to view all curated slabs for this space."
                  onReset={resetAllFilters}
                />
              ) : (
                <StaggerGroup className="products-grid" itemSelector=".product-card">
                  {paginatedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="product-card"
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/products/${encodeURIComponent(product.name)}`, { state: { product } })}
                    >
                      <div className="product-image">
                        <img src={product.resolvedImage} alt={product.name} loading="lazy" decoding="async" />
                      </div>
                      <div className="product-info">
                        <h3>{product.name}</h3>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '12px',
                            marginBottom: '16px'
                          }}
                        >
                          <span
                            className="product-category"
                            style={{ margin: 0, fontSize: '13.5px', color: '#666666' }}
                          >
                            {product.displayMaterial}
                          </span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '13px',
                              color: '#555555',
                              fontWeight: 500,
                              flexShrink: 0
                            }}
                          >
                            <ColorDot color={product.colorValue} size={12} />
                            <span>{product.colorValue}</span>
                          </span>
                        </div>
                        <button
                          type="button"
                          className="get-quote-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (demands.some((d) => d.name === product.name)) {
                              removeDemand(product.name);
                            } else {
                              addDemand({
                                name: product.name,
                                image: product.resolvedImage,
                                category: product.colorValue,
                                material: product.displayMaterial,
                                applications: product.resolvedApplications
                              });
                            }
                          }}
                        >
                          {demands.some((d) => d.name === product.name) ? 'Added to Quote ✓' : 'Add to Quote'}
                        </button>
                      </div>
                    </div>
                  ))}
                </StaggerGroup>
              )}

              {totalPages > 1 && (
                <div className="app-pagination">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => handlePageChange(safePage - 1)}
                    className="app-page-btn"
                  >
                    &larr; Previous
                  </button>
                  <span className="app-page-status">
                    Page {safePage} of {totalPages} ({filteredProducts.length} stones)
                  </span>
                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => handlePageChange(safePage + 1)}
                    className="app-page-btn"
                  >
                    Next &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <CategorySEOBlock
          tag="6 Core Architectural Stone Spaces"
          title="Natural Marble, Granite, Onyx & Semi-Precious Slabs for Every Space"
          intro="Whether planning sunlit Italian marble flooring, dramatic book-matched feature walls, monolithic stone staircases, serene bathroom vanities, durable granite kitchen countertops, or a sacred Makrana marble mandir, KM Stonex supplies factory-calibrated slabs from Kishangarh."
          cards={[
            {
              heading: 'Flooring & Staircases',
              text: 'Seamless Statuario, Albeta, and Alaska Granite slabs matched sequentially for sweeping residential lobbies and chamfered staircase treads.',
              link: '/applications/flooring',
              linkLabel: 'View Flooring Collection'
            },
            {
              heading: 'Feature Walls, Bookmatch & Bathrooms',
              text: 'Book-matched slabs, backlit agate and onyx panels, Mother of Pearl shellstone, and custom marble vanity countertops & basins.',
              link: '/applications/feature-walls-bookmatch',
              linkLabel: 'Explore Feature Walls'
            },
            {
              heading: 'Kitchens, Countertops & Mandir Sanctums',
              text: 'Heat-resistant Black Galaxy granite kitchen islands paired with pure Makrana white marble and backlit onyx for home mandirs and luxury interiors.',
              link: '/applications/mandir-luxury-interiors',
              linkLabel: 'Explore Mandir & Luxury'
            }
          ]}
        />
      </div>
    </>
  );
}
