import React, { Suspense, lazy, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';

// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const DonorPage = lazy(() => import('./pages/DonorPage'));
const PatientPage = lazy(() => import('./pages/PatientPage'));
const AvailabilityPage = lazy(() => import('./pages/AvailabilityPage'));
const CampaignsPage = lazy(() => import('./pages/CampaignsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const FAQsPage = lazy(() => import('./pages/FAQsPage'));
const ImpactPage = lazy(() => import('./pages/ImpactPage'));

// ScrollToTop component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Simplified Smart Loader Component
const SmartLoader = () => {
  const [showLoader, setShowLoader] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setShowLoader(true);
    const timer = setTimeout(() => setShowLoader(false), 1500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return showLoader ? <Loader /> : null;
};

// Simplified Loading Boundary
const LoadingBoundary = ({ children }) => {
  return (
    <Suspense fallback={<SmartLoader />}>
      {children}
    </Suspense>
  );
};

// Simplified Initial Loader
const InitialLoader = ({ children }) => {
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const isFirstVisit = !sessionStorage.getItem('lifesaver_visited');
    sessionStorage.setItem('lifesaver_visited', 'true');
    const duration = isFirstVisit ? 2000 : 1000;
    const timer = setTimeout(() => setInitialLoading(false), duration);
    return () => clearTimeout(timer);
  }, []);

  return initialLoading ? <Loader /> : children;
};

// Performance monitoring component
const LoadingPerformanceMonitor = ({ children }) => {
  useEffect(() => {
    const startTime = performance.now();
    return () => {
      const endTime = performance.now();
      console.log(`LifeSaver loading time: ${endTime - startTime}ms`);
    };
  }, []);

  return children;
};

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* Added ScrollToTop */}
      <LoadingPerformanceMonitor>
        <InitialLoader>
          <div className="min-h-screen bg-gray-50 relative">
            <Navbar />
            <LoadingBoundary>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/donors" element={<DonorPage />} />
                <Route path="/patients" element={<PatientPage />} />
                <Route path="/availability" element={<AvailabilityPage />} />
                <Route path="/campaigns" element={<CampaignsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/partners" element={<PartnersPage />} />
                <Route path="/faqs" element={<FAQsPage />} />
                <Route path="/impact" element={<ImpactPage />} />
              </Routes>
            </LoadingBoundary>
            <Footer />
          </div>
        </InitialLoader>
      </LoadingPerformanceMonitor>
    </Router>
  );
}

export default App;
