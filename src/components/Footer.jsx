import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useServices } from '../context/ServicesContext';

export default function Footer() {
  const { serviceCategories } = useServices();
  return (
    <footer className="bg-dark-950 border-t border-white/[0.08] relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 ambient-glow-blue pointer-events-none opacity-40"></div>
      <div className="absolute top-0 left-1/3 w-80 h-80 ambient-glow-violet pointer-events-none opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-white/[0.06]">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-8 h-8 relative flex items-center justify-center">
                <img 
                  src="/logo_icon.png" 
                  alt="SHIFIT LABS Logo" 
                  className="w-full h-full object-contain" 
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-lg text-white tracking-wider leading-none">
                  SHIFIT
                </span>
                <span className="text-[9px] tracking-[0.25em] text-blue-400 font-semibold mt-1">
                  LABS
                </span>
              </div>
            </Link>

            <p className="text-sm font-semibold text-blue-400">
              Technology That Moves You Forward.
            </p>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              SHIFIT LABS is a premier digital technology and creative engineering consultancy. We design and build enterprise software, scalable web architectures, distinctive brand identities, and intelligent digital systems.
            </p>

            <div className="pt-2">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-colors"
              >
                <span>Request a Consultation</span>
                <ArrowUpRight className="w-3 h-3 text-blue-400" />
              </Link>
            </div>
          </div>

          {/* Services Column 1 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-heading mb-4">
              Core Engineering
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {serviceCategories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column 2 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-heading mb-4">
              Creative &amp; Growth
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {serviceCategories.slice(5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-heading mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/services" className="hover:text-blue-400 transition-colors">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link to="/#about" className="hover:text-blue-400 transition-colors">
                  About SHIFIT LABS
                </Link>
              </li>
              <li>
                <Link to="/quote" className="hover:text-blue-400 transition-colors">
                  Start a Project
                </Link>
              </li>
              <li>
                <a href="mailto:contact@shifitlabs.com" className="hover:text-blue-400 transition-colors">
                  contact@shifitlabs.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            <Link to="/admin" className="hover:text-slate-400 transition-colors cursor-default" title="Admin Access">
              &copy;
            </Link>{' '}
            {new Date().getFullYear()} SHIFIT LABS. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Enterprise SLA</span>
            <span>Zero-Trust Security</span>
            <span>Global Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
