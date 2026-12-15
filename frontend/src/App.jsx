import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import axios from 'axios';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Global Axios configuration to seamlessly support Ngrok for temporary live reviews
axios.defaults.headers.common['ngrok-skip-browser-warning'] = 'true';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';

import GetQuote from './pages/GetQuote';
import './styles/globals.css';
import './App.css';
import ScrollToTop from './pages/ScrollToTop';

import Sandstone from './pages/categories/Sandstone';
import Granite from './pages/categories/Granite';
import Marble from './pages/categories/Marble';
import PavingAndLandscape from './pages/categories/PavingAndLandscape';
import OtherNaturalStones from './pages/categories/OtherNaturalStones';
import Applications from './pages/applications/Applications';
import FlooringPage from './pages/applications/FlooringPage';
import FeatureWallsPage from './pages/applications/FeatureWallsPage';
import StaircasesPage from './pages/applications/StaircasesPage';
import BathroomsVanityPage from './pages/applications/BathroomsVanityPage';
import KitchensCountertopsPage from './pages/applications/KitchensCountertopsPage';
import MandirLuxuryInteriorsPage from './pages/applications/MandirLuxuryInteriorsPage';
import Blogs from './pages/Blogs';
import BlogDetail from './pages/BlogDetail';
import ProductDetail from './pages/ProductDetail';
import Projects from './pages/Projects';
import RoyalGemStones from './pages/RoyalGemStones';
import RoyalCollection from './pages/RoyalCollection';
import Catalogs from './pages/Catalogs';

function LuxuryRedirect({ prefix }) {
  const { collectionId } = useParams();
  return <Navigate to={collectionId ? `${prefix}/${collectionId}` : prefix} replace />;
}

// Context
import { DemandProvider } from './context/DemandContext';
import BlogPopup from './components/BlogPopup';
import FloatingContactDock from './components/FloatingContactDock';

// Admin Imports
import AdminLogin from './pages/admin/AdminLogin';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBlogs from './pages/admin/AdminBlogs';
import AdminProducts from './pages/admin/AdminProducts';
import AdminRoyalGemStones from './pages/admin/AdminRoyalGemStones';
import AdminEnquiries from './pages/admin/AdminEnquiries';
import { useEffect } from 'react';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const headings = document.querySelectorAll('main h1, main h2, main h3');
      headings.forEach((heading) => {
        // Skip headings that are already animated by other components (FadeUp, StaggerGroup, etc.) or inside modals
        if (
          !heading.classList.contains('gsap-heading-animated') &&
          !heading.closest('.fade-up-anim') &&
          !heading.closest('.stagger-group-anim') &&
          !heading.closest('.hero-text-animate') &&
          !heading.classList.contains('hero-text-animate') &&
          !heading.closest('.product-card') &&
          !heading.closest('.km-application-card') &&
          !heading.closest('.pg-card') &&
          !heading.closest('.km-guide-card') &&
          !heading.closest('[role="dialog"]') &&
          !heading.closest('.pg-modal-backdrop')
        ) {
          heading.classList.add('gsap-heading-animated');
          gsap.fromTo(heading,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: heading,
                start: 'top 90%',
                toggleActions: 'play none none none'
              }
            }
          );
        }
      });
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [location.pathname]);

  return (
    <div className="app">
      <ScrollToTop />
      {!isAdminRoute && <Header />}

      <main className={!isAdminRoute ? "main-content" : ""}>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Categories */}
          <Route path="/category/granite" element={<Granite />} />
          <Route path="/category/marble" element={<Marble />} />
          <Route path="/category/sandstone" element={<Sandstone />} />
          <Route path="/category/other-natural-stones" element={<OtherNaturalStones />} />
          <Route path="/category/quartz" element={<Navigate to="/explore-luxury/stone/quartz" replace />} />
          <Route path="/category/onyx" element={<Navigate to="/explore-luxury/stone/onyx" replace />} />
          <Route path="/category/paving-landscape" element={<PavingAndLandscape />} />

          <Route path="/applications" element={<Applications />} />
          <Route path="/applications/flooring" element={<FlooringPage />} />
          <Route path="/applications/feature-walls-bookmatch" element={<FeatureWallsPage />} />
          <Route path="/applications/staircases" element={<StaircasesPage />} />
          <Route path="/applications/bathrooms-vanity" element={<BathroomsVanityPage />} />
          <Route path="/applications/kitchens-countertops" element={<KitchensCountertopsPage />} />
          <Route path="/applications/mandir-luxury-interiors" element={<MandirLuxuryInteriorsPage />} />
          <Route path="/applications/:appSlug" element={<Applications />} />
          <Route path="/application/interior" element={<Applications />} />
          <Route path="/application/exterior" element={<Applications />} />
          <Route path="/application/interior/:tileName" element={<Applications />} />
          <Route path="/application/exterior/:tileName" element={<Applications />} />
          <Route path="/application/:appSlug" element={<Applications />} />

          {/* Other Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/get-quote" element={<GetQuote />} />
          <Route path="/catalogs" element={<Catalogs />} />
          <Route path="/explore-luxury" element={<RoyalGemStones />} />
          <Route path="/explore-luxury/application/:collectionId" element={<RoyalCollection showFilters={true} />} />
          <Route path="/explore-luxury/stone/:collectionId" element={<RoyalCollection showFilters={false} />} />
          <Route path="/royal-gem-stones" element={<Navigate to="/explore-luxury" replace />} />
          <Route path="/royal-gem-stones/application/:collectionId" element={<LuxuryRedirect prefix="/explore-luxury/application" />} />
          <Route path="/royal-gem-stones/stone/:collectionId" element={<LuxuryRedirect prefix="/explore-luxury/stone" />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminProtectedRoute />}>
            <Route element={<AdminDashboard />}>
              <Route index element={<Navigate to="blogs" replace />} />
              <Route path="dashboard" element={<Navigate to="../blogs" replace />} />
              <Route path="blogs" element={<AdminBlogs />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="royal-gem-stones" element={<AdminRoyalGemStones />} />
              <Route path="enquiries" element={<AdminEnquiries />} />
            </Route>
          </Route>

          {/* Catch-all route (must be LAST) */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <FloatingContactDock />}
      {!isAdminRoute && <BlogPopup />}
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <DemandProvider>
        <Router>
          <AppContent />
        </Router>
      </DemandProvider>
    </HelmetProvider>
  );
}

export default App;