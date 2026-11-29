import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { useServices } from '../context/ServicesContext';
import Breadcrumbs from '../components/Breadcrumbs';
import CtaBanner from '../components/CtaBanner';
import { 
  ExternalLink, 
  Play, 
  X, 
  Video, 
  Layers, 
  Sparkles, 
  Star, 
  ArrowRight, 
  Search,
  Filter
} from 'lucide-react';

export default function PortfolioPage() {
  const { projects } = usePortfolio();
  const { serviceCategories } = useServices();
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVideoModal, setActiveVideoModal] = useState(null);

  // Category Map
  const categoryMap = useMemo(() => {
    return serviceCategories.reduce((acc, cat) => {
      acc[cat.slug] = cat.name;
      return acc;
    }, {});
  }, [serviceCategories]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchCat = activeCategory === 'ALL' || p.category === activeCategory;
      const matchSearch = 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
      return matchCat && matchSearch;
    });
  }, [projects, activeCategory, searchQuery]);

  return (
    <div className="relative pt-20 pb-24 bg-dark-950">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-10 left-1/3 -translate-x-1/2 w-[700px] h-[350px] ambient-glow-blue opacity-25 pointer-events-none"></div>
      <div className="absolute top-36 right-10 w-[500px] h-[300px] ambient-glow-violet opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: 'Work', to: '/portfolio' },
            { label: activeCategory === 'ALL' ? 'Selected Case Studies' : categoryMap[activeCategory] || activeCategory }
          ]}
        />

        {/* Hero Section */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            <span className="text-[11px] font-square font-semibold uppercase tracking-widest text-blue-400">
              FEATURED CLIENT PORTFOLIO
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-orbitron font-bold text-white tracking-tight leading-[1.1] mb-4">
            Selected Work &amp; <br />
            <span className="gradient-text-electric inline-block">
              Digital Deployments
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            Explore authentic digital solutions, scalable custom software architectures, and product design systems engineered by SHIFIT LABS.
          </p>
        </div>

        {/* Category Filter Bar & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/[0.08]">
          
          {/* Scrollable Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setActiveCategory('ALL')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === 'ALL'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white bg-dark-900/60 border border-white/[0.08]'
              }`}
            >
              All Projects ({projects.length})
            </button>

            {serviceCategories.map((cat) => {
              const count = projects.filter(p => p.category === cat.slug).length;
              if (count === 0 && activeCategory !== cat.slug) return null; // Only show populated or selected categories
              const isActive = activeCategory === cat.slug;

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                      : 'text-slate-400 hover:text-white bg-dark-900/60 border border-white/[0.08]'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white/20' : 'bg-white/[0.06] text-slate-500'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Filter by keyword or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-dark-900/80 border border-white/[0.1] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/60 transition-all"
            />
          </div>

        </div>

        {/* Portfolio Projects Bento Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-16 text-center rounded-3xl bg-dark-900/40 border border-white/[0.08] max-w-lg mx-auto">
            <Layers className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <h3 className="font-orbitron font-semibold text-lg text-white">
              No Projects Found
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              There are currently no public case studies matching your active search or category filter.
            </p>
            <button
              onClick={() => { setActiveCategory('ALL'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-blue-400 hover:text-blue-300 underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="group relative rounded-3xl bg-dark-900/60 border border-white/[0.08] hover:border-blue-500/40 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/60"
              >
                <div>
                  {/* Project Image & Video Overlay */}
                  <div className="relative aspect-video bg-dark-950 overflow-hidden border-b border-white/[0.08]">
                    <img
                      src={proj.imageUrl}
                      alt={proj.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Gradient Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-60"></div>

                    {/* Category Pill */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-3 py-1 rounded-full text-[10px] font-square font-semibold uppercase tracking-wider bg-dark-950/85 backdrop-blur-md text-blue-300 border border-blue-500/30">
                        {categoryMap[proj.category] || proj.category}
                      </span>
                    </div>

                    {/* Video Play Button Overlay (if video attached) */}
                    {proj.videoUrl && (
                      <button
                        onClick={() => setActiveVideoModal(proj)}
                        className="absolute bottom-3 right-3 z-10 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-dark-950/85 hover:bg-violet-600 text-white flex items-center gap-1.5 backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg"
                      >
                        <Play className="w-3 h-3 fill-current text-cyan-400" />
                        <span>Watch Demo</span>
                      </button>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-orbitron font-bold text-xl text-white group-hover:text-blue-300 transition-colors">
                        {proj.title}
                      </h3>
                      {proj.featured && (
                        <span className="text-amber-400 shrink-0" title="Featured Case Study">
                          <Star className="w-4 h-4 fill-current" />
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3 mb-5">
                      {proj.description}
                    </p>

                    {/* Tags */}
                    {proj.tags && proj.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {proj.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg text-[10px] font-medium text-slate-300 bg-white/[0.04] border border-white/[0.06]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="p-6 pt-0 flex items-center justify-between gap-3">
                  {proj.liveUrl ? (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <span>Explore Live Solution</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500 italic">
                      Private Enterprise Deployment
                    </span>
                  )}

                  <Link
                    to={`/quote?category=${proj.category}&project=${encodeURIComponent(proj.title)}`}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors"
                  >
                    Inquire
                  </Link>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* ========================================================
          VIDEO DEMO MODAL
          ======================================================== */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/90 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-dark-900 border border-white/20 rounded-3xl overflow-hidden shadow-2xl shadow-black">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                  {categoryMap[activeVideoModal.category] || activeVideoModal.category}
                </span>
                <h3 className="font-orbitron font-bold text-white text-base sm:text-lg">
                  {activeVideoModal.title} &bull; Video Walkthrough
                </h3>
              </div>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Walkthrough"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="aspect-video bg-black flex items-center justify-center">
              <video
                controls
                autoPlay
                className="w-full h-full object-cover"
              >
                <source src={activeVideoModal.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Footer */}
            <div className="p-4 bg-dark-950/60 border-t border-white/[0.06] flex items-center justify-between">
              <p className="text-xs text-slate-400 truncate max-w-md">
                {activeVideoModal.description}
              </p>
              {activeVideoModal.liveUrl && (
                <a
                  href={activeVideoModal.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
                >
                  <span>Launch Live</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Final Call to Action */}
      <div className="mt-20">
        <CtaBanner />
      </div>

    </div>
  );
}
