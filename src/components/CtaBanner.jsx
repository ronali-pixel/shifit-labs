import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CtaBanner({ categoryName }) {
  return (
    <section className="py-24 relative overflow-hidden border-t border-white/[0.08]">
      {/* Background Soft Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] ambient-glow-blue pointer-events-none opacity-40"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-1/2 w-[500px] h-[250px] ambient-glow-violet pointer-events-none opacity-30"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400 font-heading">
          START A CONVERSATION
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white mt-4 mb-6 tracking-tight">
          Let's Build Something<br className="hidden sm:inline" /> Worth Remembering.
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
          Whether you need a custom software system, high-converting digital platform, or a complete brand identity overhaul, our team is ready to engineer your vision.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to={categoryName ? `/quote?category=${encodeURIComponent(categoryName)}` : '/quote'}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/30 transition-all transform hover:-translate-y-0.5"
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-sm font-semibold tracking-wide text-slate-300 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-colors"
          >
            <span>Explore All Capabilities</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
