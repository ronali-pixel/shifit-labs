import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, 
  Globe, 
  Layout, 
  Palette, 
  Gem, 
  Megaphone, 
  PlaySquare, 
  Cpu, 
  Server, 
  ArrowRight,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { useServices } from '../context/ServicesContext';
import CtaBanner from '../components/CtaBanner';
import WaveDivider from '../components/WaveDivider';

// Icon Map helper
const iconMap = {
  Code2: Code2,
  Globe: Globe,
  Layout: Layout,
  Palette: Palette,
  Gem: Gem,
  Megaphone: Megaphone,
  PlaySquare: PlaySquare,
  Cpu: Cpu,
  Server: Server,
};

export default function ServicesOverviewPage() {
  const { serviceCategories } = useServices();
  const scrollToGrid = () => {
    const el = document.getElementById('bento-catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative">
      {/* Background Ambient Lighting (Restrained & Soft) */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] ambient-glow-blue pointer-events-none opacity-30"></div>
      <div className="absolute top-40 right-10 w-[500px] h-[300px] ambient-glow-violet pointer-events-none opacity-25"></div>

      {/* ========================================================
          HERO SECTION
          ======================================================== */}
      <section className="pt-24 pb-20 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400 font-heading">
              OUR EXPERTISE
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.15] mb-6">
            Ideas Engineered.<br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Experiences Designed.
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            From powerful software solutions to distinctive brand experiences, we combine technology, creativity, and strategy to help ambitious businesses move forward.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={scrollToGrid}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/25 transition-all transform hover:-translate-y-0.5"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 text-blue-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* WAVY SECTION BREAKER */}
      <WaveDivider />

      {/* ========================================================
          ASYMMETRICAL BENTO-GRID SERVICES SECTION
          Inspired by bento reference: software & web development prominent
          ======================================================== */}
      <section id="bento-catalogue" className="py-20 relative z-10 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 font-heading">
                CORE CAPABILITIES
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-heading text-white mt-2 tracking-tight">
                Complete End-to-End Solutions
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Nine specialized disciplines spanning technology, product architecture, visual identity, and strategic marketing.
            </p>
          </div>

          {/* Card Grid Matching Exact Reference Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {serviceCategories.map((cat) => {
              const IconComponent = iconMap[cat.iconName] || Code2;

              return (
                <Link
                  key={cat.id}
                  to={`/services/${cat.slug}`}
                  className="group relative rounded-[28px] overflow-hidden bg-dark-900/90 border border-white/10 hover:border-cyan-400/50 shadow-xl hover:shadow-[0_20px_40px_rgba(0,210,255,0.18)] transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
                >
                  {/* Top Bar: Title in up + Circular Arrow Button */}
                  <div className="p-5 pb-4 flex items-center justify-between gap-3 bg-dark-900/95 backdrop-blur-md border-b border-white/[0.08] relative z-10">
                    <h3 className="font-square font-bold text-lg text-white group-hover:text-cyan-300 transition-colors tracking-tight line-clamp-1">
                      {cat.name}
                    </h3>
                    
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 group-hover:bg-cyan-400 group-hover:text-dark-950 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.35)] transition-all duration-300 group-hover:scale-110">
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>

                  {/* Middle Showcase Image with Floating Icon Badge & Bottom Description Box */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-dark-950">
                    {/* Floating Circular Icon Badge Overlapping Top-Left of Image */}
                    <div className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full bg-dark-950/90 border border-cyan-400/50 text-cyan-400 shadow-xl flex items-center justify-center backdrop-blur-md group-hover:border-cyan-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    {/* Background Showcase Photo */}
                    <img
                      src={`/services/${cat.slug}.jpg`}
                      alt={cat.name}
                      className="w-full h-full object-cover object-center filter brightness-90 contrast-105 group-hover:scale-108 transition-transform duration-700"
                    />

                    {/* Subtle Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent pointer-events-none"></div>

                    {/* Bottom Description Box with Curved Top-Right Shoulder (Matching User's Reference Exact Shape) */}
                    <div className="absolute bottom-0 left-0 right-7 sm:right-9 bg-white shadow-2xl rounded-tr-[32px] p-4 sm:p-5 z-20">
                      <p className="text-xs sm:text-[13px] text-slate-900 font-medium leading-relaxed line-clamp-2">
                        {cat.shortDesc}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* WAVY SECTION BREAKER */}
      <WaveDivider flip={true} />

      {/* ========================================================
          FINAL CTA BANNER
          ======================================================== */}
      <CtaBanner />
    </div>
  );
}
