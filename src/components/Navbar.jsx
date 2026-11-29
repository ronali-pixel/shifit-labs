import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown, Search } from 'lucide-react';
import { useServices } from '../context/ServicesContext';

export default function Navbar() {
  const { serviceCategories } = useServices();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith('/services');
  const isHomeActive = location.pathname === '/';
  const isAboutActive = location.pathname === '/about';
  const isWorkActive = location.pathname === '/portfolio';

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-dark-950/25 border-b border-white/[0.08] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo (Matching Image: S logo + SHIFIT LABS) */}
        <Link to="/" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1">
          <div className="w-9 h-9 relative flex items-center justify-center">
            <img 
              src="/logo_icon.png" 
              alt="SHIFIT LABS Logo" 
              className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(168,85,247,0.6)] group-hover:scale-105 transition-transform" 
            />
          </div>
          <div className="font-sans font-bold text-xl text-white tracking-wider uppercase leading-none">
            SHIFIT LABS
          </div>
        </Link>

        {/* Center Navigation Links (Matching Image: Home, About Us with glowing pill, Services, Work, Insights) */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          <Link
            to="/"
            className={`text-sm font-medium transition-all relative py-2 ${
              isHomeActive 
                ? 'text-white font-semibold' 
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`text-sm font-medium transition-all relative py-2 ${
              isAboutActive
                ? 'text-white font-semibold after:absolute after:-bottom-2.5 after:left-1/2 after:-translate-x-1/2 after:w-11 after:h-[2.5px] after:bg-gradient-to-r after:from-cyan-400 after:via-violet-400 after:to-pink-400 after:rounded-full after:shadow-[0_0_12px_#38bdf8]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            About Us
          </Link>

          {/* Services with Dropdown Menu */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <Link
              to="/services"
              className={`text-sm font-medium flex items-center gap-1.5 transition-all py-2 ${
                isServicesActive 
                  ? 'text-white font-semibold after:absolute after:-bottom-2.5 after:left-1/2 after:-translate-x-1/2 after:w-11 after:h-[2.5px] after:bg-gradient-to-r after:from-cyan-400 after:via-violet-400 after:to-pink-400 after:rounded-full after:shadow-[0_0_12px_#38bdf8]' 
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesDropdownOpen ? 'rotate-180 text-cyan-300' : ''}`} />
            </Link>

            {/* Dropdown Panel */}
            {servicesDropdownOpen && (
              <div className="absolute top-full -left-20 w-80 bg-slate-900/90 backdrop-blur-2xl border border-white/20 rounded-2xl p-3 shadow-2xl shadow-black/80 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-3 py-2 border-b border-white/[0.08] mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-wider text-slate-300 uppercase">Our Capabilities</span>
                  <Link to="/services" className="text-xs text-cyan-300 hover:text-cyan-200 font-medium">View All &rarr;</Link>
                </div>
                <div className="space-y-1">
                  {serviceCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/services/${cat.slug}`}
                      className="block px-3 py-2 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/[0.08] rounded-lg transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/portfolio"
            className={`text-sm font-medium transition-all relative py-2 ${
              isWorkActive
                ? 'text-white font-semibold after:absolute after:-bottom-2.5 after:left-1/2 after:-translate-x-1/2 after:w-11 after:h-[2.5px] after:bg-gradient-to-r after:from-cyan-400 after:via-violet-400 after:to-pink-400 after:rounded-full after:shadow-[0_0_12px_#38bdf8]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Work
          </Link>

          <Link
            to="/services"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Insights
          </Link>
        </nav>

        {/* Right Action Controls: Search + Get in Touch */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Search Icon */}
          <Link
            to="/services"
            className="text-slate-300 hover:text-white transition-colors p-2 rounded-full hover:bg-white/[0.1]"
            title="Search Services"
          >
            <Search className="w-4 h-4" />
          </Link>

          {/* Get in Touch Button (Matching Image: Glowing Glass Pill with Arrow) */}
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wide text-white bg-white/[0.06] hover:bg-white/[0.15] border border-white/30 hover:border-pink-400/70 shadow-[0_0_16px_rgba(236,72,153,0.35),inset_0_0_8px_rgba(255,255,255,0.08)] hover:shadow-[0_0_24px_rgba(236,72,153,0.6)] backdrop-blur-md transition-all transform hover:scale-105"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-lg"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900/95 backdrop-blur-2xl border-b border-white/[0.15] px-6 py-6 space-y-4 animate-in fade-in duration-200">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-white"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-white"
          >
            About Us
          </Link>
          <Link
            to="/portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-300 hover:text-white"
          >
            Work &amp; Projects
          </Link>
          <div className="pt-2 border-t border-white/[0.08]">
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-cyan-300 mb-2"
            >
              Services &amp; Insights
            </Link>
            <div className="pl-3 space-y-2 border-l border-white/[0.1] my-2">
              {serviceCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/services/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-slate-300 hover:text-white"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          <Link
            to="/quote"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-center py-3 rounded-full text-sm font-semibold text-white bg-white/[0.15] border border-white/30 shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all hover:bg-white/[0.25]"
          >
            Get in Touch &rarr;
          </Link>
        </div>
      )}
    </header>
  );
}
