import React from 'react';
import { Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturedWorkSection({ categoryName }) {
  return (
    <section className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 font-heading">
              PORTFOLIO &amp; CASE STUDIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white mt-2">
              Featured Work in {categoryName}
            </h2>
            <p className="text-sm text-slate-400 max-w-xl mt-2">
              Authentic architecture, design systems, and client solutions engineered by SHIFIT LABS.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>NDA-Compliant Portfolio</span>
          </div>
        </div>

        {/* Tasteful Concept & Curation Notice */}
        <div className="rounded-3xl bg-dark-900/40 border border-white/[0.08] p-8 sm:p-12 text-center max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-4">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-semibold text-lg text-white mb-2">
            Curated Client Archive Under Non-Disclosure
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-lg mx-auto mb-6">
            A significant portion of our enterprise software architectures and proprietary digital products operate under strict non-disclosure agreements. We share relevant sanitized architecture references during tailored discovery consultations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
            >
              <span>Discuss Your Project Needs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
