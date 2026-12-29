import { Suspense, lazy, useEffect } from 'react';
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
import './styles/globals.css';
import './App.css';
import ScrollToTop from './pages/ScrollToTop';

// Context
import { DemandProvider } from './context/DemandContext';
import BlogPopup from './components/BlogPopup';
import FloatingContactDock from './components/FloatingContactDock';
import ScrollToTopButton from './components/ScrollToTopButton';

// Route-level code splitting (keeps initial homepage bundle lean & fast)
const About = lazy(() => import('./pages/About'));
const GetQuote = lazy(() => import('./pages/GetQuote'));
const ExportQuoteSheet = lazy(() => import('./pages/ExportQuoteSheet'));
const Sandstone = lazy(() => import('./pages/categories/Sandstone'));
const Granite = lazy(() => import('./pages/categories/Granite'));
const Marble = lazy(() => import('./pages/categories/Marble'));
const ExoticMarble = lazy(() => import('./pages/categories/ExoticMarble'));
const PavingAndLandscape = lazy(() => import('./pages/categories/PavingAndLandscape'));
const OtherNaturalStones = lazy(() => import('./pages/categories/OtherNaturalStones'));
const Applications = lazy(() => import('./pages/applications/Applications'));
const FlooringPage = lazy(() => import('./pages/applications/FlooringPage'));
const FeatureWallsPage = lazy(() => import('./pages/applications/FeatureWallsPage'));
const StaircasesPage = lazy(() => import('./pages/applications/StaircasesPage'));
const BathroomsVanityPage = lazy(() => import('./pages/applications/BathroomsVanityPage'));
const KitchensCountertopsPage = lazy(() => import('./pages/applications/KitchensCountertopsPage'));
const MandirLuxuryInteriorsPage = lazy(() => import('./pages/applications/MandirLuxuryInteriorsPage'));
const Blogs = lazy(() => import('./pages/Blogs'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const RoyalGemStones = lazy(() => import('./pages/RoyalGemStones'));
const RoyalCollection = lazy(() => import('./pages/RoyalCollection'));
const Catalogs = lazy(() => import('./pages/Catalogs'));

// Admin Imports (lazy loaded so regular visitors never download admin code)
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminProtectedRoute = lazy(() => import('./components/AdminProtectedRoute'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminBlogs = lazy(() => import('./pages/admin/AdminBlogs'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminRoyalGemStones = lazy(() => import('./pages/admin/AdminRoyalGemStones'));
const AdminEnquiries = lazy(() => import('./pages/admin/AdminEnquiries'));

function LuxuryRedirect({ prefix }) {
  const { collectionId } = useParams();
  return <Navigate to={collectionId ? `${prefix}/${collectionId}` : prefix} replace />;
}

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
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Categories */}
          <Route path="/category/granite" element={<Granite />} />
          <Route path="/category/marble" element={<Marble />} />
          <Route path="/category/exotic-marble" element={<ExoticMarble />} />
          <Route path="/category/exotic-marbles" element={<Navigate to="/category/exotic-marble" replace />} />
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
          <Route path="/export-catalog" element={<ExportQuoteSheet defaultTab="catalog" />} />
          <Route path="/export-quote" element={<ExportQuoteSheet defaultTab="quote" />} />
          <Route path="/catalogs" element={<Catalogs />} />
          <Route path="/explore-luxury" element={<RoyalGemStones />} />
          <Route path="/explore-luxury/stone/exotic-marble" element={<ExoticMarble />} />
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
        </Suspense>
      </main>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <ScrollToTopButton />}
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