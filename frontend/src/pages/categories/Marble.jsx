import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom'; // Required for URL filtering
import '../../styles/pages.css';
import SEOHead from '../../components/SEOHead';
import { getBreadcrumbSchema } from '../../utils/seo';
import { useDemand } from '../../context/DemandContext';
import ProductLoader from '../../components/ProductLoader';
import NoProductsFound from '../../components/NoProductsFound';
import { useDbProducts } from '../../utils/useDbProducts';
import { useMobileFilterDrawer } from '../../utils/useMobileFilterDrawer';
import CategorySEOBlock from '../../components/CategorySEOBlock';
import FadeUp from '../../components/animations/FadeUp';
import StaggerGroup from '../../components/animations/StaggerGroup';
import ColorDot from '../../components/ColorDot';
import { getAvailableColorOptions } from '../../utils/stoneColors';

const MARBLE_COLORS = [
  { name: 'White', hex: '#ffffff' },
  { name: 'Black', hex: '#000000' },
  { name: 'Green', hex: '#2e8b57' },
  { name: 'Pink', hex: '#ffc0cb' },
  { name: 'Brown', hex: '#8b4513' },
  { name: 'Grey', hex: '#808080' },
  { name: 'Yellow', hex: '#ffd700' },
  { name: 'Beige', hex: '#f5f5dc' },
  { name: 'Red', hex: '#ff0000' },
  { name: 'Blue', hex: '#0000ff' }
];

const IMPORTED_OPTIONS = ["Statuario Marble", "Calacatta Marble", "Carrara Marble", "Botticino Marble", "More Italian Marble"];
const INDIAN_ORIGIN_MATCHES = ["makrana white", "katni", "ambaji", "rajnagar", "udaipur green", "kishangarh", "jaisalmer yellow"];
const INDIAN_OPTION = "Indian";
const ORIGIN_OPTIONS = [...IMPORTED_OPTIONS, INDIAN_OPTION];
const THICKNESS_RANGE = [16, 18, 20, 22, 24, 26, 28, 30];

const MARBLE_PRODUCTS = [
  { name: "Statuario White Marble", image: "/indian_marble_images/Statuario.jpg", category: "White", origin: "Italian" },
  { name: "Statuario Venatino Marble", image: "/indian_marble_images/Statuario Venatino.jpg", category: "White", origin: "Italian" },
  { name: "Makrana Pure White Marble", image: "/indian_marble_images/Albeta white marble.png", category: "White", origin: "Makrana white" },
  { name: "Carrara White Marble", image: "/indian_marble_images/Carrara White.jpg", category: "White", origin: "Italian" },
  { name: "Calacatta Gold Marble", image: "/indian_marble_images/Calacatta Gold.jpg", category: "White", origin: "Italian" },
  { name: "Calacatta Borghini Marble", image: "/indian_marble_images/Calacatta Borghini.jpg", category: "White", origin: "Italian" },
  { name: "Arabescato Marble", image: "/indian_marble_images/Arabescato.png", category: "White", origin: "Italian" },
  { name: "Bianco Lasa Marble", image: "/indian_marble_images/Bianco Lasa Marble.jpg", category: "White", origin: "Italian" },
  { name: "Botticino Italian Marble", image: "/indian_marble_images/Botticino Marble.jpg", category: "Beige", origin: "Italian" },
  { name: "Botticino Fiorito Marble", image: "/indian_marble_images/Botticino Fiorito.png", category: "Beige", origin: "Italian" },
  { name: "Crema Marfil Marble", image: "/indian_marble_images/Crema Marfil.jpg", category: "Beige", origin: "Spanish" },
  { name: "Spanish Emperador Dark Marble", image: "/indian_marble_images/Dark Emperador.png", category: "Brown", origin: "Spanish" },
  { name: "Nero Marquina Marble", image: "/indian_marble_images/Black Marquina.png", category: "Black", origin: "Spanish" },
  { name: "Nero Portoro Marble", image: "/indian_marble_images/Nero Portoro.png", category: "Black", origin: "Italian" },
  { name: "Black Forest Marble", image: "/indian_marble_images/Black Forest.jpg", category: "Black", origin: "Kishangarh" },
  { name: "Rosso Levanto Marble", image: "/indian_marble_images/Rosso Levanto Marble.jpg", category: "Red", origin: "Italian" },
  { name: "Michel Angelo Marble", image: "/indian_marble_images/Michel Angelo.jpg", category: "White", origin: "Italian" },
  { name: "Perlato Sicilia Marble", image: "/indian_marble_images/Perlato Sicilia Marble.jpg", category: "Beige", origin: "Italian" },
  { name: "Dyna Marble", image: "/indian_marble_images/Dyna.png", category: "Beige", origin: "Italian" },
  { name: "Armani Brown Marble", image: "/indian_marble_images/Armani Brown.png", category: "Brown", origin: "Spanish" },
  { name: "Armani Grey Marble", image: "/indian_marble_images/Armani Grey.png", category: "Grey", origin: "Spanish" },
  { name: "Turkish Light Beige Marble", image: "/indian_marble_images/Athens Beige.png", category: "Beige", origin: "Turkish" },
  { name: "Katni Beige Marble", image: "/indian_marble_images/Katni Marble.jpg", category: "Beige", origin: "Katni" },
  { name: "Ambaji White Marble", image: "/indian_marble_images/Ambaji White Marble.jpg", category: "White", origin: "Ambaji" },
  { name: "Rajnagar White Marble", image: "/indian_marble_images/Rajnagar white marble.png", category: "White", origin: "Rajnagar" },
  { name: "Agaria White Marble", image: "/indian_marble_images/Agaria White Marble.jpg", category: "White", origin: "Rajnagar" },
  { name: "Albeta White Marble", image: "/indian_marble_images/Albeta white marble.png", category: "White", origin: "Makrana white" },
  { name: "Dungri White Marble", image: "/indian_marble_images/Dungri Marble.jpg", category: "White", origin: "Makrana white" },
  { name: "Morwad White Marble", image: "/indian_marble_images/Morwad white marble.png", category: "White", origin: "Rajnagar" },
  { name: "Udaipur Green Marble", image: "/indian_marble_images/Udaipur Green Marble.jpg", category: "Green", origin: "Udaipur green" },
  { name: "Banswara Purple Marble", image: "/indian_marble_images/Banswara Purple Marble.jpg", category: "White", origin: "Kishangarh" },
  { name: "Jaisalmer Yellow Marble", image: "/indian_marble_images/Jaisalmer Yellow marble.png", category: "Yellow", origin: "Jaisalmer Yellow" },
  { name: "Pink Katni Marble", image: "/indian_marble_images/Pink marble.png", category: "Pink", origin: "Katni" },
  { name: "Oman Red Marble", image: "/indian_marble_images/Oman red marble.png", category: "Red", origin: "Imported" },
  { name: "Pure White Marble", image: "/indian_marble_images/Pure White Marble.png", category: "White", origin: "Vietnamese" },
  { name: "Onyx White Marble", image: "/indian_marble_images/Onyx White Marble.jpg", category: "White", origin: "Imported" },
  { name: "Golden Spider Marble", image: "/indian_marble_images/Golden Spider.png", category: "Yellow", origin: "Greece" },
  { name: "Palissandro Blue Marble", image: "/indian_marble_images/Palissandro.png", category: "Blue", origin: "Italian" },
  { name: "Rainbow Sandstone Marble", image: "/indian_marble_images/Rainbow marble.png", category: "Brown", origin: "Kishangarh" },
  { name: "Baltic Sea Wave Marble", image: "/indian_marble_images/Baltic Sea Wave.png", category: "Beige", origin: "Imported" },
  { name: "Sahara Beige Marble", image: "/indian_marble_images/Sahara Beige Marble.webp", category: "Beige", origin: "Imported" },
  { name: "Tundra Grey Marble", image: "/indian_marble_images/Tundra Grey Marble.webp", category: "Grey", origin: "Imported" },
  { name: "Fendi Grey Marble", image: "/indian_marble_images/Fendi Grey Marble.webp", category: "Grey", origin: "Italian" },
  { name: "Pietra Grey Marble", image: "/indian_marble_images/Pietra Grey Marble.webp", category: "Grey", origin: "Italian" },
  { name: "Angelo White Marble", image: "/indian_marble_images/Angelo White Marble.webp", category: "White", origin: "Italian" },
  { name: "Dover White Marble", image: "/indian_marble_images/Dover White Marble.webp", category: "White", origin: "Italian" },
  { name: "White Italian Marble", image: "/indian_marble_images/White Italian Marble.jpg", category: "White", origin: "Italian" },
  { name: "Grey Italian Marble", image: "/indian_marble_images/Grey Italian Marble.webp", category: "Grey", origin: "Italian" },
  { name: "Crystal White Marble", image: "/indian_marble_images/Crystal White Marble.jpg", category: "White", origin: "Imported" },
  { name: "Snow White Marble", image: "/indian_marble_images/Snow White Marble.webp", category: "White", origin: "Imported" },
  { name: "Namibia White Marble", image: "/indian_marble_images/Namibia White Marble.jpg", category: "White", origin: "Imported" },
  { name: "Thassos White Marble", image: "/indian_marble_images/Thassos White Marble.webp", category: "White", origin: "Greece" },
  { name: "Panda White Marble", image: "/indian_marble_images/Panda White Marble.webp", category: "White", origin: "Imported" },
  { name: "Botticino Semiclassico Marble", image: "/indian_marble_images/Botticino Semiclassico Marble.webp", category: "Beige", origin: "Italian" },
  { name: "Botticino Crema Marble", image: "/indian_marble_images/Botticino Crema Marble.webp", category: "Beige", origin: "Italian" },
  { name: "Botticino Classico Marble", image: "/indian_marble_images/Botticino Classico Marble.jpg", category: "Beige", origin: "Italian" },
  { name: "Bianco Carrara Marble", image: "/indian_marble_images/Bianco Carrara Marble.webp", category: "White", origin: "Italian" },
  { name: "Carrara Gioia Marble", image: "/indian_marble_images/Carrara Gioia Marble.jpg", category: "White", origin: "Italian" },
  { name: "Carrara Venato Marble", image: "/indian_marble_images/Carrara Venato Marble.webp", category: "White", origin: "Italian" },
  { name: "Calacatta Vagli Marble", image: "/indian_marble_images/Calacatta Vagli Marble.jpg", category: "White", origin: "Italian" },
  { name: "Statuario Gold Marble", image: "/indian_marble_images/Statuario Gold Marble.webp", category: "White", origin: "Italian" },
  { name: "Statuario Altissimo Marble", image: "/indian_marble_images/Statuario Altissimo Marble.jpg", category: "White", origin: "Italian" },
  { name: "Statuario Extra Marble", image: "/indian_marble_images/Statuario Extra Marble.webp", category: "White", origin: "Italian" },
  { name: "Statuario Classico Marble", image: "/indian_marble_images/Statuario Classico Marble.jpg", category: "White", origin: "Italian" },
  { name: "San Andreas Marble", image: "/indian_marble_images/San Andreas Marble.jpg", category: "Grey", origin: "Imported" },
  { name: "Blue Ocean Marble", image: "/indian_marble_images/Blue Ocean Marble.jpg", category: "Blue", origin: "Imported" },
  { name: "Macchia Vecchia Marble", image: "/indian_marble_images/Macchia Vecchia Marble.jpg", category: "White", origin: "Italian" },
  { name: "Rosso Orobico Marble", image: "/indian_marble_images/Rosso Orobico Marble.webp", category: "Red", origin: "Italian" },
  { name: "Volakas Marble", image: "/indian_marble_images/Volakas Marble.jpg", category: "White", origin: "Greece" },
  { name: "Bianco Fusion Marble", image: "/indian_marble_images/Bianco Fusion Marble.png", category: "White", origin: "Imported" },
  { name: "Crystal Beige Marble", image: "/indian_marble_images/Crystal Beige Marble.png", category: "White", origin: "Imported" },
  { name: "Burberry Beige Marble", image: "/indian_marble_images/Burberry Beige Marble.png", category: "Beige", origin: "Imported" },
  { name: "Sugar Beige Marble", image: "/indian_marble_images/Sugar Beige Marble.png", category: "Beige", origin: "Imported" },
  { name: "Grey Dyna Marble", image: "/indian_marble_images/Grey Dyna Marble.png", category: "Grey", origin: "Italian" },
  { name: "Agora Beige Marble", image: "/indian_marble_images/Agora Beige Marble.png", category: "Beige", origin: "Imported" },
  { name: "Light Emperador Marble", image: "/indian_marble_images/Light Emperador Marble.png", category: "Brown", origin: "Spanish" },
  { name: "Black Gold Marble", image: "/indian_marble_images/Black Gold Marble.png", category: "Black", origin: "Imported" },
  { name: "Silver Portoro Marble", image: "/indian_marble_images/Silver Portoro Marble.png", category: "Black", origin: "Italian" },
  { name: "Fusion Brown Marble", image: "/indian_marble_images/Fusion Brown Marble.png", category: "Brown", origin: "Imported" },
  { name: "Metal Rust Marble", image: "/indian_marble_images/Metal Rust Marble.png", category: "Brown", origin: "Imported" },
  { name: "Temptation Grey Marble", image: "/indian_marble_images/Temptation Grey Marble.png", category: "Grey", origin: "Imported" },
  { name: "Silver Flash Marble", image: "/indian_marble_images/Silver Flash Marble.png", category: "Grey", origin: "Imported" },
  { name: "Nero Saint Laurent Marble", image: "/indian_marble_images/Nero Saint Laurent Marble.png", category: "Black", origin: "Imported" },
  { name: "Tobacco Brown Marble", image: "/indian_marble_images/Tobacco Brown Marble.png", category: "Brown", origin: "Imported" },
  { name: "Red Chigen Marble", image: "/indian_marble_images/Red Chigen Marble.png", category: "Red", origin: "Imported" },
  { name: "Red Alicante Marble", image: "/indian_marble_images/Red Alicante Marble.png", category: "Red", origin: "Spanish" },
  { name: "Automan Beige Marble", image: "/indian_marble_images/Automan Beige Marble.png", category: "Beige", origin: "Imported" },
  { name: "Gold Forest Marble", image: "/indian_marble_images/Gold Forest Marble.png", category: "Yellow", origin: "Imported" },
  { name: "Casa Nova Marble", image: "/indian_marble_images/Casa Nova Marble.png", category: "Beige", origin: "Imported" },
  { name: "Brown Bulgari Marble", image: "/indian_marble_images/Brown Bulgari Marble.png", category: "Brown", origin: "Imported" }
];

const ALL_PRODUCTS = MARBLE_PRODUCTS.map((item, index) => {
  return {
    id: `marble-${index}`,
    name: item.name,
    image: item.image,
    category: item.category,
    origin: item.origin,
    touch: ["Polished", "Honed"],
    thickness: THICKNESS_RANGE,
    description: "Exquisite marble slab for luxury flooring, wall cladding, and countertops."
  };
});

export const MARBLE_FALLBACK_PRODUCTS = ALL_PRODUCTS;

export default function Marble() {
  const productsList = useDbProducts('Marble', ALL_PRODUCTS);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addDemand, removeDemand, demands } = useDemand();
  const { isOpen: mobileFiltersOpen, close: closeMobileFilters, toggle: toggleMobileFilters } = useMobileFilterDrawer();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const importedCheckboxRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(12);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 2. Get category from URL (e.g. ?category=White)
  const categoryFilter = searchParams.get('category') || 'All';

  const [filters, setFilters] = useState({
    origin: [...ORIGIN_OPTIONS],
    color: [],
    thickness: []
  });

  useEffect(() => {
    const type = searchParams.get('type');
    if (type === 'imported' || type === 'Country of Origin') {
      setFilters(prev => ({ ...prev, origin: [...IMPORTED_OPTIONS] }));
    } else if (type === 'indian') {
      setFilters(prev => ({ ...prev, origin: [INDIAN_OPTION] }));
    } else if (type === 'statuario') {
      setFilters(prev => ({ ...prev, origin: ['Statuario Marble'] }));
    } else if (type === 'calacatta') {
      setFilters(prev => ({ ...prev, origin: ['Calacatta Marble'] }));
    } else if (type === 'carrara') {
      setFilters(prev => ({ ...prev, origin: ['Carrara Marble'] }));
    } else if (type === 'botticino') {
      setFilters(prev => ({ ...prev, origin: ['Botticino Marble'] }));
    } else if (type === 'more-italian') {
      setFilters(prev => ({ ...prev, origin: ['More Italian Marble'] }));
    } else {
      setFilters(prev => ({ ...prev, origin: [...ORIGIN_OPTIONS] }));
    }
  }, [searchParams]);

  const handleFilterChange = (category, value) => {
    setFilters(prev => {
      const current = prev[category] || [];
      if (current.includes(value)) {
        return { ...prev, [category]: current.filter(item => item !== value) };
      } else {
        return { ...prev, [category]: [...current, value] };
      }
    });
  };

  const allImportedSelected = IMPORTED_OPTIONS.every(opt => (filters.origin || []).includes(opt));
  const someImportedSelected = IMPORTED_OPTIONS.some(opt => (filters.origin || []).includes(opt));

  useEffect(() => {
    if (importedCheckboxRef.current) {
      importedCheckboxRef.current.indeterminate = someImportedSelected && !allImportedSelected;
    }
  }, [someImportedSelected, allImportedSelected]);

  const handleImportedToggle = () => {
    setFilters(prev => {
      const current = prev.origin || [];
      const nonImported = current.filter(item => !IMPORTED_OPTIONS.includes(item));
      if (allImportedSelected) {
        return { ...prev, origin: nonImported };
      }
      return { ...prev, origin: [...nonImported, ...IMPORTED_OPTIONS] };
    });
  };

  const typeParam = searchParams.get('type');

  // 3. Filtered List Logic (Origin/URL first, then Color)
  const baseProducts = useMemo(() => {
    return productsList.filter(p => {
      const matchesUrlCategory = categoryFilter === 'All' || (p.category && p.category.toLowerCase() === categoryFilter.toLowerCase());
      const isAllOrigin = (filters.origin || []).length === ORIGIN_OPTIONS.length;
      const matchesOrigin = isAllOrigin
        ? true
        : (filters.origin || []).length === 0
          ? false
          : (filters.origin || []).some(org => {
        const pOrg = (p.origin || '').toLowerCase();
        const pName = (p.name || '').toLowerCase();
        const pDesc = (p.description || '').toLowerCase();
        const isStatuario = pName.includes('statuario') || pDesc.includes('statuario');
        const isCalacatta = pName.includes('calacatta') || pDesc.includes('calacatta');
        const isCarrara = pName.includes('carrara') || pDesc.includes('carrara');
        const isBotticino = pName.includes('botticino') || pName.includes('bottochino') || pDesc.includes('botticino');
        const isImportedMarble = pOrg.includes('ital') || pOrg.includes('spain') || pOrg.includes('viet') || pOrg.includes('turk') || pOrg.includes('gree') || pOrg.includes('import') || (!pOrg.includes('indi') && pOrg !== '' && pOrg !== 'india' && !INDIAN_ORIGIN_MATCHES.includes(pOrg)) || isStatuario || isCalacatta || isCarrara || isBotticino;

        if (org === 'Statuario Marble') return isStatuario;
        if (org === 'Calacatta Marble') return isCalacatta;
        if (org === 'Carrara Marble') return isCarrara;
        if (org === 'Botticino Marble') return isBotticino;
        if (org === 'More Italian Marble') return isImportedMarble && !isStatuario && !isCalacatta && !isCarrara && !isBotticino;
        if (org === INDIAN_OPTION) {
          return INDIAN_ORIGIN_MATCHES.includes(pOrg) || pOrg.includes('indi') || pOrg.includes('rajasthan') || ['makrana', 'katni', 'ambaji', 'rajnagar', 'udaipur', 'kishangarh', 'jaisalmer', 'dungo', 'morwad', 'green marble'].some(w => pName.includes(w)) || (!isImportedMarble && pOrg === '');
        }
        return p.origin === org;
      });
      return matchesUrlCategory && matchesOrigin;
    });
  }, [categoryFilter, filters.origin, productsList]);

  const availableColors = useMemo(
    () => getAvailableColorOptions(baseProducts, MARBLE_COLORS, p => p.category),
    [baseProducts]
  );

  useEffect(() => {
    if (productsList.loading) return;
    setFilters(prev => {
      if (!prev.color || prev.color.length === 0) return prev;
      const validNames = new Set(availableColors.map(c => c.name.toLowerCase()));
      const nextColors = prev.color.filter(c => validNames.has(c.toLowerCase()));
      return nextColors.length === prev.color.length ? prev : { ...prev, color: nextColors };
    });
  }, [availableColors, productsList.loading]);

  const filteredProducts = useMemo(() => {
    if ((filters.color || []).length === 0) return baseProducts;
    const selectedColors = filters.color.map(c => c.toLowerCase());
    return baseProducts.filter(p => selectedColors.includes(String(p.category || '').toLowerCase()));
  }, [baseProducts, filters.color]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const [selectedProduct, setSelectedProduct] = useState(filteredProducts[0] || null);

  // Sync selected product when filtered list changes
  useEffect(() => {
    if (filteredProducts.length > 0) {
      setSelectedProduct(filteredProducts[0]);
    }
  }, [filteredProducts]);

  // Reset to page 1 only when active filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryFilter, filters]);

  // Clamp current page if totalPages shrinks
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  return (
    <>
      <SEOHead
        pageKey="marble"
        structured={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Marble', path: '/category/marble' }
        ])}
      />
      <div className="page products-page">
        <section className="marble-header page-header">
          <div className="container container-heading">
            <FadeUp>
              <h1>
                {(() => {
                  const prefix =
                    typeParam === 'statuario'
                      ? 'Statuario'
                      : typeParam === 'calacatta'
                        ? 'Calacatta'
                        : typeParam === 'carrara'
                          ? 'Carrara'
                          : typeParam === 'botticino'
                            ? 'Botticino'
                            : typeParam === 'indian'
                              ? 'Indian'
                              : typeParam === 'more-italian' || typeParam === 'imported'
                                ? ''
                                : categoryFilter !== 'All'
                                  ? categoryFilter
                                  : '';
                  return prefix ? `Our ${prefix} Marble Collection` : 'Our Marble Collection';
                })()}
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p>Italian &amp; Indian Makrana marbles near you in Kishangarh — book-matched {typeParam === 'statuario' ? 'Statuario ' : categoryFilter !== 'All' ? `${categoryFilter.toLowerCase()} ` : ''}marble slabs for puja rooms, mandirs, temples, flooring, tabletops &amp; countertops</p>
            </FadeUp>
          </div>
        </section>

        <section className="products-section" style={{ paddingTop: '40px' }}>
          <div className="container category-layout-container">
            {/* Mobile Filter Toggle */}
            <button
              type="button"
              className="filter-mobile-toggle"
              aria-expanded={mobileFiltersOpen}
              onClick={toggleMobileFilters}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="21" x2="4" y2="14"></line>
                <line x1="4" y1="10" x2="4" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12" y2="3"></line>
                <line x1="20" y1="21" x2="20" y2="16"></line>
                <line x1="20" y1="12" x2="20" y2="3"></line>
                <line x1="1" y1="14" x2="7" y2="14"></line>
                <line x1="9" y1="8" x2="15" y2="8"></line>
                <line x1="17" y1="16" x2="23" y2="16"></line>
              </svg>
              View Filters
            </button>

            {mobileFiltersOpen && (
              <div
                className="km-filter-backdrop"
                onClick={closeMobileFilters}
                aria-hidden="true"
              />
            )}

            {/* Sidebar Filters */}
            <aside className={`filter-sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
              <div className="sidebar-mobile-header">
                <h3>Filters</h3>
                <button
                  type="button"
                  className="close-sidebar-btn"
                  aria-label="Close filters"
                  onClick={closeMobileFilters}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <div className="filter-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4>Types</h4>
                  <button
                    type="button"
                    onClick={() => {
                      if (filters.origin.length === ORIGIN_OPTIONS.length) {
                        setFilters(prev => ({ ...prev, origin: [] }));
                      } else {
                        setFilters(prev => ({ ...prev, origin: [...ORIGIN_OPTIONS] }));
                      }
                    }}
                    style={{ background: 'none', border: 'none', fontSize: '12px', color: '#a45040', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    {filters.origin.length === ORIGIN_OPTIONS.length ? 'Deselect All' : 'Select All'}
                  </button>
                </div>

                <div className="filter-checkbox-group" style={{ marginBottom: '12px' }}>
                  <label className="filter-checkbox-label" style={{ fontWeight: 600, color: '#333' }}>
                    <input
                      ref={importedCheckboxRef}
                      type="checkbox"
                      checked={allImportedSelected}
                      onChange={handleImportedToggle}
                    />
                    Imported
                  </label>
                  <div className="filter-checkbox-group" style={{ marginLeft: '22px', marginTop: '4px' }}>
                    {IMPORTED_OPTIONS.map(org => (
                      <label key={org} className="filter-checkbox-label">
                        <input
                          type="checkbox"
                          checked={filters.origin.includes(org)}
                          onChange={() => handleFilterChange('origin', org)}
                        />
                        {org}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="filter-checkbox-group">
                  <label className="filter-checkbox-label" style={{ fontWeight: 600, color: '#333' }}>
                    <input
                      type="checkbox"
                      checked={filters.origin.includes(INDIAN_OPTION)}
                      onChange={() => handleFilterChange('origin', INDIAN_OPTION)}
                    />
                    Indian
                  </label>
                </div>
              </div>

              {availableColors.length > 0 && (
                <div className="filter-section">
                  <h4>Color</h4>
                  <div className="color-swatches">
                    {availableColors.map(c => (
                      <div
                        key={c.name}
                        className={`color-swatch-wrapper ${filters.color.includes(c.name) ? 'active' : ''}`}
                        onClick={() => handleFilterChange('color', c.name)}
                      >
                        <div className="color-swatch" style={{ background: c.hex }}></div>
                        <span className="color-swatch-label">{c.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                className="km-mobile-apply-btn"
                onClick={closeMobileFilters}
              >
                Apply &amp; View Stones ({filteredProducts.length})
              </button>
            </aside>

            {/* Products Area */}
            <div style={{ flex: 1 }}>
              {/* Active Filters Display */}
              {(filters.origin.length !== ORIGIN_OPTIONS.length || filters.color.length > 0 || categoryFilter !== 'All') && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', color: '#555', marginRight: '8px' }}>Active Filters:</span>

                  {categoryFilter !== 'All' && (
                    <div style={{ padding: '4px 12px', background: '#f0f0f0', borderRadius: '16px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Category: {categoryFilter}
                      <span style={{ cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setSearchParams({ category: 'All' })}>×</span>
                    </div>
                  )}

                  {filters.origin.length !== ORIGIN_OPTIONS.length && filters.origin.map(org => (
                    <div key={org} style={{ padding: '4px 12px', background: '#f0f0f0', borderRadius: '16px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {org}
                      <span style={{ cursor: 'pointer', fontWeight: 'bold' }} onClick={() => handleFilterChange('origin', org)}>×</span>
                    </div>
                  ))}

                  {filters.color.map(c => (
                    <div key={c} style={{ padding: '4px 12px', background: '#f0f0f0', borderRadius: '16px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Color: <ColorDot color={c} size={11} /> {c}
                      <span style={{ cursor: 'pointer', fontWeight: 'bold' }} onClick={() => handleFilterChange('color', c)}>×</span>
                    </div>
                  ))}

                  <button
                    onClick={() => {
                      setFilters({ origin: [...ORIGIN_OPTIONS], color: [] });
                      setSearchParams({});
                      navigate(window.location.pathname, { replace: true });
                    }}
                    style={{ background: 'none', border: 'none', color: 'var(--color-primary, #b48e5d)', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Clear All
                  </button>
                </div>
              )}

              <StaggerGroup className="products-grid" itemSelector=".product-card">
                {productsList.loading ? (
                  <ProductLoader text="Loading products..." />
                ) : paginatedProducts.length === 0 ? (
                  <NoProductsFound
                    title="No Marble Varieties Found"
                    description="We couldn't find any marble varieties matching your selected filters. Try clearing a filter or resetting all selections."
                    onReset={() => {
                      setFilters({ origin: [...ORIGIN_OPTIONS], color: [] });
                      setSearchParams({});
                      navigate(window.location.pathname, { replace: true });
                    }}
                  />
                ) : (
                  paginatedProducts.map((product) => (
                    <div
                      key={product.id}
                      className={`product-card ${selectedProduct?.id === product.id ? 'selected' : ''}`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/products/${encodeURIComponent(product.name || product.id || product._id)}`, { state: { product } })}
                    >
                      <div className="product-image km-hover-media">
                        <img src={product.image} alt={product.name} loading="lazy" decoding="async" className="km-img-primary" />
                        {(product.roomImage || (Array.isArray(product.images) && product.images.find((u) => u && u !== product.image))) && (
                          <>
                            <img
                              src={product.roomImage || product.images.find((u) => u && u !== product.image)}
                              alt={`${product.name} implemented view`}
                              loading="lazy"
                              decoding="async"
                              className="km-img-secondary"
                            />
                            <span className="km-room-badge">Room Preview</span>
                          </>
                        )}

                        <div className="category-tag" style={{
                          position: 'absolute',
                          top: '10px',
                          left: '10px',
                          background: 'rgba(0,0,0,0.7)',
                          color: 'white',
                          padding: '4px 10px',
                          fontSize: '10px',
                          borderRadius: '4px',
                          textTransform: 'uppercase',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}>
                          <ColorDot color={product.category} size={9} />
                          <span>{product.category}</span>
                        </div>
                      </div>
                      <div className="product-info">
                        <h3>{product.name}</h3>
                        <p style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                          Origin: {product.origin || 'India'} | Thickness: {Array.isArray(product.thickness) && product.thickness.length > 0 ? `16-${parseInt(product.thickness[product.thickness.length - 1], 10) || 20}` : '16-20'}mm
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <button
                            className="get-quote-btn"
                            style={demands.some(d => d.name === product.name) ? { backgroundColor: '#d9534f', color: 'white' } : {}}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (demands.some(d => d.name === product.name)) {
                                removeDemand(product.name);
                              } else {
                                addDemand(product);
                              }
                            }}
                          >
                            {demands.some(d => d.name === product.name) ? "Remove from Requirement" : "Add to Requirement"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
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
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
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
                        onClick={() => handlePageChange(page)}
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
                          fontWeight: currentPage === page ? '700' : '500',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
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
                <div style={{
                  textAlign: 'center',
                  padding: '15px',
                  fontSize: '14px',
                  color: '#666'
                }}>
                  Page {currentPage} of {totalPages} • Showing {startIndex + 1}-{Math.min(endIndex, filteredProducts.length)} of {filteredProducts.length} products
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Marble Buying Guide - Slider */}
        <section className="guide-slider-section" style={{ backgroundImage: 'url("https://www.regattamarblesindia.com/wp-content/uploads/2026/04/Stream-White-Swatch.webp")', padding: '60px 0' }}>
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '40px' }}>Marble Buying Guide</h2>

            <div style={{
              maxWidth: '900px',
              margin: '0 auto',
              backgroundColor: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>
              {/* Slider Content */}
              <div style={{ padding: '60px 50px', minHeight: '500px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {currentSlide === 0 && (
                  <div>
                    <h3 style={{ fontSize: '28px', marginBottom: '20px', color: '#a45040' }}>What is Marble?</h3>
                    <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#333' }}>
                      Marble is one of the most popular natural stones, available in 100+ unique varieties worldwide. Each piece has distinctive designs, shades, and color combinations. Prized for exceptional durability, strength, and resistance to acids, alkalis, and extreme temperatures - making it perfect for residential and commercial applications.
                    </p>
                  </div>
                )}

                {currentSlide === 1 && (
                  <div>
                    <h3 style={{ fontSize: '28px', marginBottom: '20px', color: '#a45040' }}>Selection & Testing</h3>
                    <div style={{ fontSize: '16px', lineHeight: '1.9', color: '#333' }}>
                      <p><strong>🏢 Visit Showrooms:</strong> Explore varieties under one roof to find the perfect match</p>
                      <p><strong>📦 Collect Samples:</strong> Take samples to your space - compare colors and designs in actual lighting</p>
                      <p><strong>💧 Porosity Test:</strong> Pour water drops, wait 15 min. If traces remain, too porous for kitchens</p>
                      <p><strong>🍋 Acid Test:</strong> Place lemon overnight. Dullness indicates poor acid resistance</p>
                    </div>
                  </div>
                )}

                {currentSlide === 2 && (
                  <div>
                    <h3 style={{ fontSize: '28px', marginBottom: '20px', color: '#a45040' }}>Finalization</h3>
                    <div style={{ fontSize: '16px', lineHeight: '1.9', color: '#333' }}>
                      <p><strong>📏 Measure Precisely:</strong> Record exact length & width. Use measuring tape, not estimates</p>
                      <p><strong>🔧 Find Fabricators:</strong> Locate 2-3 local options, compare experience & reviews. They'll discuss edge options & provide quotes</p>
                      <p><strong>🧩 Get Seaming Samples:</strong> Two pieces should match perfectly & appear as one continuous piece</p>
                      <p><strong>📋 Check Warranty:</strong> Review coverage thoroughly. Many offer lifetime workmanship warranties</p>
                    </div>
                  </div>
                )}

                {currentSlide === 3 && (
                  <div style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '28px', marginBottom: '30px', color: '#a45040' }}>Ready to Choose Your Marble?</h3>
                    <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#333', marginBottom: '25px' }}>
                      With proper selection and maintenance, marble lasts for decades. Our experts are ready to help you find the perfect marble for your project.
                    </p>
                    <div style={{ fontSize: '16px', color: '#555' }}>
                      {/* <p>📞 <strong>Call:</strong> +91-9256901351</p> */}
                      <p>📞 <strong>Call:</strong> +91-1234567890</p>
                      {/* <p>✉️ <strong>Email:</strong> infokmstonex@gmail.com</p> */}
                      <p>✉️ <strong>Email:</strong> demo@example.com</p>
                      {/* <p>💬 <strong>WhatsApp:</strong> +91-9256901351</p> */}
                      <p>💬 <strong>WhatsApp:</strong> +91-1234567890</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 30px',
                backgroundColor: '#f9f9f9',
                borderTop: '1px solid #eee'
              }}>
                <button
                  onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                  disabled={currentSlide === 0}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: currentSlide === 0 ? '#ccc' : '#a45040',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: currentSlide === 0 ? 'not-allowed' : 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  ← Previous
                </button>

                <div style={{ display: 'flex', gap: '8px' }}>
                  {[0, 1, 2, 3].map((index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        border: 'none',
                        backgroundColor: currentSlide === index ? '#a45040' : '#ddd',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setCurrentSlide(Math.min(3, currentSlide + 1))}
                  disabled={currentSlide === 3}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: currentSlide === 3 ? '#ccc' : '#a45040',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: currentSlide === 3 ? 'not-allowed' : 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  Next →
                </button>
              </div>

              {/* Slide Counter */}
              <div style={{
                textAlign: 'center',
                padding: '10px',
                backgroundColor: '#f0f0f0',
                fontSize: '14px',
                color: '#666'
              }}>
                Slide {currentSlide + 1} of 4
              </div>
            </div>
          </div>
        </section>

        <CategorySEOBlock
          tag="Italian & Indian Marble Gallery • Kishangarh"
          title="Sacred Mandir Marble, Book-Matched Flooring & Stone Tops"
          intro="Whether you are searching for Italian marble or Indian marbles near you, our Kishangarh stockyard curates luminous white Makrana, pure Vietnam White, Statuario, Calacatta, and warm beige slabs inspectable under natural daylight."
          cards={[
            {
              heading: 'Puja Room, Home Mandir & Temple Marble',
              text: 'Pure crystalline white Makrana, Banswara, and Vietnam marble lots hand-sorted for spotless sanctity in home puja rooms, carved home mandirs, and monumental temple sanctums.',
              link: '/blogs/best-marble-and-stones-for-puja-mandir-temple',
              linkLabel: 'Read Puja Marble Guide'
            },
            {
              heading: 'Book-Matched Flooring & Back Panels',
              text: 'Resin-treated, Italian-line polished Statuario, Calacatta, and Armani Bronze marble slabs matched sequentially for seamless living room floors and dramatic TV wall back panels.',
              link: '/application/interior',
              linkLabel: 'Explore Interior Spaces'
            },
            {
              heading: 'Custom Vanity Countertops & Tabletops',
              text: 'Precision-cut marble tabletops, powder-room vanity countertops, and sculptural stone wash basins dispatched pan-India directly from Kishangarh.',
              link: '/blogs/rk-marbles-kishangarh-marble-guide',
              linkLabel: 'Kishangarh Buying Guide'
            }
          ]}
        />
      </div>
    </>
  );
}
