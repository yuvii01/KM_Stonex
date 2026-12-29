import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { EXOTIC_MARBLE_PRODUCTS } from '../../utils/constants';
import '../../styles/pages.css';
import SEOHead from '../../components/SEOHead';
import { getBreadcrumbSchema } from '../../utils/seo';
import { useDemand } from '../../context/DemandContext';
import NoProductsFound from '../../components/NoProductsFound';
import FadeUp from '../../components/animations/FadeUp';
import StaggerGroup from '../../components/animations/StaggerGroup';

const COLOR_FILTERS = ['All', 'White', 'Cream & Gold', 'Red & Pink', 'Green', 'Blue', 'Grey', 'Dark'];
const TYPE_FILTERS = ['All', 'Exotic Marble', 'Quartzite', 'Onyx'];

export default function ExoticMarble() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addDemand, removeDemand, demands } = useDemand();

  const initialColor = searchParams.get('color') || 'All';
  const initialFilter = searchParams.get('filter') || '';
  const initialType = searchParams.get('type') || 'All';

  const [activeColor, setActiveColor] = useState(
    COLOR_FILTERS.includes(initialColor) ? initialColor : 'All'
  );
  const [activeType, setActiveType] = useState(
    TYPE_FILTERS.includes(initialType) ? initialType : 'All'
  );
  const [showBackPanelOnly, setShowBackPanelOnly] = useState(
    initialFilter === 'back-panel' || initialFilter === 'top-15'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('slab'); // 'slab' | 'room' | 'kitchen'
  const [hoveredId, setHoveredId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16;

  useEffect(() => {
    const f = searchParams.get('filter') || '';
    setShowBackPanelOnly(f === 'back-panel' || f === 'top-15');
    const c = searchParams.get('color');
    if (c && COLOR_FILTERS.includes(c)) setActiveColor(c);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...EXOTIC_MARBLE_PRODUCTS];

    if (showBackPanelOnly) {
      const f = searchParams.get('filter') || '';
      if (f === 'top-15') {
        list = list
          .filter(p => p.topBackPanelRank !== null && p.topBackPanelRank !== undefined)
          .sort((a, b) => (a.topBackPanelRank || 99) - (b.topBackPanelRank || 99));
      } else {
        list = list.filter(p => p.recommendedForBackPanel);
      }
    }

    if (activeColor !== 'All') {
      list = list.filter(p =>
        Array.isArray(p.colorFamilies) && p.colorFamilies.includes(activeColor)
      );
    }

    if (activeType !== 'All') {
      list = list.filter(p => {
        const mat = (p.material || '').toLowerCase();
        if (activeType === 'Quartzite') return mat.includes('quartzite');
        if (activeType === 'Onyx') return mat.includes('onyx');
        return mat === 'exotic marble';
      });
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p => {
        const aliasMatch = Array.isArray(p.aliases) && p.aliases.some(a => a.toLowerCase().includes(q));
        return (
          p.name.toLowerCase().includes(q) ||
          (p.tagline || '').toLowerCase().includes(q) ||
          (p.color || '').toLowerCase().includes(q) ||
          (p.material || '').toLowerCase().includes(q) ||
          aliasMatch
        );
      });
    }

    return list;
  }, [activeColor, activeType, showBackPanelOnly, searchQuery, searchParams]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeColor, activeType, showBackPanelOnly, searchQuery]);

  const resetFilters = () => {
    setActiveColor('All');
    setActiveType('All');
    setShowBackPanelOnly(false);
    setSearchQuery('');
    setSearchParams({});
  };

  const getCardImage = (product) => {
    if (hoveredId === product.id && viewMode === 'slab' && product.roomImage) {
      return product.roomImage;
    }
    if (viewMode === 'room' && product.roomImage) return product.roomImage;
    if (viewMode === 'kitchen' && product.kitchenImage) return product.kitchenImage;
    return product.slabImage || product.image;
  };

  return (
    <>
      <SEOHead
        pageKey="exoticMarble"
        structured={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Marble', path: '/category/marble' },
          { name: 'Exotic Marble Collection', path: '/category/exotic-marble' }
        ])}
      />
      <div className="page products-page">
        <section className="exotic-marble-header page-header">
          <div className="container container-heading">
            <FadeUp>
              <h1>Exotic Marble Collection</h1>
            </FadeUp>
            <FadeUp delay={0.15}>
              <p>
                47 curated imported marble, quartzite &amp; onyx slabs — whole slab photos, room visualisations &amp; bookmatch back-panel selections.
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="products-section" style={{ paddingTop: '36px' }}>
          <div className="container">
            {/* Top Toolbar */}
            <div style={{
              background: '#fff',
              border: '1px solid #ece5d8',
              borderRadius: '14px',
              padding: '20px 22px',
              marginBottom: '28px',
              boxShadow: '0 4px 16px rgba(20, 21, 24, 0.04)'
            }}>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '14px',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px'
              }}>
                {/* Search */}
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search exotic stones (e.g. Picasso, Pavonazzo, Amazon Green...)"
                  style={{
                    flex: '1 1 280px',
                    maxWidth: '420px',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    border: '1px solid #d9d0c1',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />

                {/* Preview Mode Toggle */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: '#6b6359', fontWeight: 600, marginRight: '4px' }}>Preview:</span>
                  {[
                    { key: 'slab', label: 'Whole Slab' },
                    { key: 'room', label: 'Wall / Room' },
                    { key: 'kitchen', label: 'Kitchen Back Wall' }
                  ].map(m => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setViewMode(m.key)}
                      style={{
                        padding: '7px 14px',
                        borderRadius: '20px',
                        border: viewMode === m.key ? '1px solid #141518' : '1px solid #d9d0c1',
                        background: viewMode === m.key ? '#141518' : '#faf7f2',
                        color: viewMode === m.key ? '#f3dcc2' : '#2c2721',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Family Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
                {COLOR_FILTERS.map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => {
                      setActiveColor(color);
                      const next = new URLSearchParams(searchParams);
                      if (color === 'All') next.delete('color');
                      else next.set('color', color);
                      setSearchParams(next);
                    }}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '20px',
                      border: activeColor === color ? '1px solid #b48e5d' : '1px solid #e3dacb',
                      background: activeColor === color ? '#b48e5d' : '#fff',
                      color: activeColor === color ? '#fff' : '#333',
                      fontSize: '13px',
                      fontWeight: activeColor === color ? 600 : 500,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>

              {/* Stone Type + Back Panel Quick Filter */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                  {TYPE_FILTERS.map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setActiveType(t)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '6px',
                        border: activeType === t ? '1px solid #141518' : '1px solid #e3dacb',
                        background: activeType === t ? '#141518' : '#f8f5ef',
                        color: activeType === t ? '#fff' : '#4a433b',
                        fontSize: '12px',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      {t}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      const nextVal = !showBackPanelOnly;
                      setShowBackPanelOnly(nextVal);
                      const next = new URLSearchParams(searchParams);
                      if (nextVal) next.set('filter', 'top-15');
                      else next.delete('filter');
                      setSearchParams(next);
                    }}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '6px',
                      border: showBackPanelOnly ? '1px solid #8a5a19' : '1px solid #d4af37',
                      background: showBackPanelOnly ? 'linear-gradient(135deg, #b48e5d, #8a5a19)' : '#fdf8ec',
                      color: showBackPanelOnly ? '#fff' : '#734b14',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    ★ Top 15 Back Paneling Picks
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '13px', color: '#666' }}>
                    Showing <strong>{filteredProducts.length}</strong> of {EXOTIC_MARBLE_PRODUCTS.length} stones
                  </span>
                  {(activeColor !== 'All' || activeType !== 'All' || showBackPanelOnly || searchQuery) && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#b48e5d',
                        fontSize: '12px',
                        fontWeight: 600,
                        textDecoration: 'underline',
                        cursor: 'pointer'
                      }}
                    >
                      Clear All
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Grid */}
            <StaggerGroup className="products-grid" itemSelector=".product-card">
              {paginatedProducts.length === 0 ? (
                <NoProductsFound
                  title="No Exotic Marbles Found"
                  description="Try clearing a color or search filter to explore all 47 exotic marble, quartzite, and onyx slabs."
                  onReset={resetFilters}
                />
              ) : (
                paginatedProducts.map((product) => {
                  const isInDemand = demands.some(d => d.name === product.name);
                  return (
                    <div
                      key={product.id}
                      className="product-card exotic-card"
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setHoveredId(product.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => navigate(`/products/${encodeURIComponent(product.name)}`, { state: { product } })}
                    >
                      <div className="product-image" style={{ position: 'relative', overflow: 'hidden' }}>
                        <img src={getCardImage(product)}
                          alt={product.slabAlt || product.name}
                          loading="lazy"
                          style={{ transition: 'transform 0.45s ease' }} decoding="async" />
                        <div className="category-tag" style={{
                          position: 'absolute',
                          top: '10px',
                          left: '10px',
                          background: 'rgba(0,0,0,0.72)',
                          color: 'white',
                          padding: '4px 10px',
                          fontSize: '10px',
                          borderRadius: '4px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em'
                        }}>
                          {product.material}
                        </div>

                        {product.topBackPanelRank && (
                          <div style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            background: 'linear-gradient(135deg, #d4af37, #9a6d20)',
                            color: '#141518',
                            padding: '4px 8px',
                            fontSize: '10px',
                            fontWeight: 700,
                            borderRadius: '4px',
                            letterSpacing: '0.03em'
                          }}>
                            ★ #{product.topBackPanelRank} Back Panel
                          </div>
                        )}

                        {hoveredId === product.id && viewMode === 'slab' && (
                          <div style={{
                            position: 'absolute',
                            bottom: '8px',
                            right: '8px',
                            background: 'rgba(20, 21, 24, 0.78)',
                            color: '#f3dcc2',
                            fontSize: '10px',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            letterSpacing: '0.04em'
                          }}>
                            Room Preview
                          </div>
                        )}
                      </div>

                      <div className="product-info">
                        <h3>{product.name}</h3>
                        {product.tagline && (
                          <p style={{ fontSize: '12px', color: '#6b6359', fontStyle: 'italic', margin: '4px 0 8px 0', minHeight: '32px' }}>
                            {product.tagline}
                          </p>
                        )}
                        <p style={{ fontSize: '11px', color: '#7b7368', marginBottom: '10px' }}>
                          {product.color} &bull; {product.thickness || '18 / 20 mm'}
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <button
                            className="get-quote-btn"
                            style={isInDemand ? { backgroundColor: '#d9534f', color: 'white' } : {}}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isInDemand) removeDemand(product.name);
                              else addDemand(product);
                            }}
                          >
                            {isInDemand ? 'Remove from Requirement' : 'Add to Requirement'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </StaggerGroup>

            {/* Pagination Controls */}
            {filteredProducts.length > itemsPerPage && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '10px',
                marginTop: '40px',
                padding: '20px',
                flexWrap: 'wrap'
              }}>
                <button
                  onClick={() => {
                    setCurrentPage(Math.max(1, currentPage - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={currentPage === 1}
                  style={{
                    padding: '10px 16px',
                    backgroundColor: 'white',
                    color: currentPage === 1 ? '#bbb' : '#000',
                    border: currentPage === 1 ? '1px solid #ddd' : '1px solid #000',
                    borderRadius: '6px',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  ← Previous
                </button>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      style={{
                        width: '40px',
                        height: '40px',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        border: currentPage === page ? '2px solid #000' : '1px solid #ddd',
                        backgroundColor: 'white',
                        color: '#000',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: currentPage === page ? '700' : '500'
                      }}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setCurrentPage(Math.min(totalPages, currentPage + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: '10px 16px',
                    backgroundColor: 'white',
                    color: currentPage === totalPages ? '#bbb' : '#000',
                    border: currentPage === totalPages ? '1px solid #ddd' : '1px solid #000',
                    borderRadius: '6px',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  Next →
                </button>
              </div>
            )}

            {filteredProducts.length > 0 && (
              <div style={{ textAlign: 'center', padding: '12px', fontSize: '14px', color: '#666' }}>
                Page {currentPage} of {totalPages} • Showing {startIndex + 1}-{Math.min(endIndex, filteredProducts.length)} of {filteredProducts.length} exotic stones
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
