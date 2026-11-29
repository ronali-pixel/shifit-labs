import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { PartnerProvider } from './context/PartnerContext';
import { ServicesProvider } from './context/ServicesContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

const ServicesOverviewPage = lazy(() => import('./pages/ServicesOverviewPage'));
const ServiceCategoryPage = lazy(() => import('./pages/ServiceCategoryPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const QuotePage = lazy(() => import('./pages/QuotePage'));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
import { refreshScrollTriggers } from './lib/gsap';

// Scroll to top and refresh ScrollTrigger on navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
    // Ensure all ScrollTrigger instances update coordinates after route transition
    const timer = setTimeout(() => {
      refreshScrollTriggers();
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Secret admin shortcut: Press Ctrl + Shift + A to jump directly to Admin Console
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        navigate('/admin/dashboard');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  // Ensure permanent dark theme
  useEffect(() => {
    try {
      localStorage.removeItem('shifit_theme_v1');
    } catch (e) {}
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return (
    <AuthProvider>
      <PortfolioProvider>
        <PartnerProvider>
          <ServicesProvider>
            <div className="min-h-screen bg-dark-950 text-slate-100 flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-200">
              <ScrollToTop />
              
              {/* Top Main Navigation (only on public client routes) */}
              {!isAdminRoute && <Navbar />}

              {/* Main Page Content */}
              <main className="flex-1">
                <Suspense fallback={<div className="min-h-[50vh] bg-dark-950 flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" /></div>}>
                  <Routes>
                    {/* Public Client Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/services" element={<ServicesOverviewPage />} />
                    <Route path="/services/:slug" element={<ServiceCategoryPage />} />
                    <Route path="/portfolio" element={<PortfolioPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/quote" element={<QuotePage />} />
                    
                    {/* Secret Admin Routes (clients do not see any links to these) */}
                    <Route path="/admin/login" element={<AdminLoginPage />} />
                    <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                    <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/services" replace />} />
                  </Routes>
                </Suspense>
              </main>

              {/* Global Agency Footer (only on public client routes) */}
              {!isAdminRoute && <Footer />}
            </div>
          </ServicesProvider>
        </PartnerProvider>
      </PortfolioProvider>
    </AuthProvider>
  );
}
