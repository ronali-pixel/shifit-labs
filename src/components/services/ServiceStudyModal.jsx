import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  X, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Cpu, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Clock,
  Compass
} from 'lucide-react';

export default function ServiceStudyModal({ 
  planet, 
  category, 
  isOpen, 
  onClose, 
  onPrevPlanet, 
  onNextPlanet 
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'capabilities' | 'process'

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrevPlanet();
      if (e.key === 'ArrowRight') onNextPlanet();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrevPlanet, onNextPlanet]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !category || !planet) return null;

  // Domain specific accents
  const domainConfig = {
    software: {
      label: 'SOFTWARE ENGINEERING',
      badgeClass: 'bg-cyan-500/15 border-cyan-400/40 text-cyan-300',
      glowClass: 'shadow-[0_0_30px_rgba(0,240,255,0.35)]',
      borderClass: 'border-cyan-400/30',
      accentColor: '#00f0ff',
      tagColor: 'text-cyan-400',
      bgGrad: 'from-cyan-950/40 via-dark-950 to-dark-950',
    },
    design: {
      label: 'DESIGN & USER EXPERIENCE',
      badgeClass: 'bg-purple-500/15 border-purple-400/40 text-purple-300',
      glowClass: 'shadow-[0_0_30px_rgba(192,132,252,0.35)]',
      borderClass: 'border-purple-400/30',
      accentColor: '#c084fc',
      tagColor: 'text-purple-400',
      bgGrad: 'from-purple-950/40 via-dark-950 to-dark-950',
    },
    innovation: {
      label: 'DIGITAL INNOVATION & AUTOMATION',
      badgeClass: 'bg-amber-500/15 border-amber-400/40 text-amber-300',
      glowClass: 'shadow-[0_0_30px_rgba(245,158,11,0.35)]',
      borderClass: 'border-amber-400/30',
      accentColor: '#f59e0b',
      tagColor: 'text-amber-400',
      bgGrad: 'from-amber-950/30 via-dark-950 to-dark-950',
    },
  }[planet.domain] || {
    label: 'CORE CAPABILITY',
    badgeClass: 'bg-blue-500/15 border-blue-400/40 text-blue-300',
    glowClass: 'shadow-[0_0_30px_rgba(59,130,246,0.35)]',
    borderClass: 'border-blue-400/30',
    accentColor: '#3b82f6',
    tagColor: 'text-blue-400',
    bgGrad: 'from-blue-950/40 via-dark-950 to-dark-950',
  };

  const servicesList = category.services || [];
  const processSteps = category.process || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8 select-none">
      {/* Cosmic Backdrop Blur */}
      <div 
        className="fixed inset-0 bg-dark-950/85 backdrop-blur-xl transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div 
        role="dialog"
        aria-modal="true"
        className={`relative w-full max-w-4xl max-h-[90vh] bg-gradient-to-b ${domainConfig.bgGrad} bg-dark-900/95 border ${domainConfig.borderClass} ${domainConfig.glowClass} rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10 transition-all animate-in zoom-in-95 duration-300`}
      >
        {/* Top Sci-Fi Telemetry Bar */}
        <div className="px-6 py-4 bg-dark-950/80 border-b border-white/[0.08] flex items-center justify-between gap-4 sticky top-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: domainConfig.accentColor }}></span>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-square font-semibold tracking-wider px-2.5 py-0.5 rounded-full border ${domainConfig.badgeClass}`}>
                {domainConfig.label}
              </span>
              <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400">
                ORBIT_SECTOR: #{planet.orbitRing.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Quick Orbit Cycle Controls & Close */}
          <div className="flex items-center gap-2">
            <button
              onClick={onPrevPlanet}
              title="Previous Planet Orbit (Left Arrow)"
              className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.12] text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={onNextPlanet}
              title="Next Planet Orbit (Right Arrow)"
              className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.12] text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="w-px h-5 bg-white/10 mx-1"></div>
            <button
              onClick={onClose}
              title="Close Study (Esc)"
              className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-red-500/20 hover:text-red-300 text-slate-300 flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8 custom-scrollbar">
          
          {/* Hero Header with Planet Sphere Graphic & Title */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Visual Planet Sphere */}
            <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center">
              <div 
                className="absolute inset-0 rounded-full animate-pulse"
                style={{
                  background: `radial-gradient(circle at 35% 35%, ${domainConfig.accentColor} 0%, rgba(15,23,42,0.8) 70%, #020617 100%)`,
                  boxShadow: `0 0 35px ${domainConfig.accentColor}60, inset -6px -6px 16px rgba(0,0,0,0.8), inset 4px 4px 10px rgba(255,255,255,0.4)`
                }}
              />
              {/* Planetary Orbital Ring */}
              <div 
                className="absolute w-[130%] h-[40%] rounded-full border border-dashed pointer-events-none -rotate-12"
                style={{ borderColor: `${domainConfig.accentColor}80` }}
              />
              <span className="relative z-10 text-white font-square font-bold text-xl drop-shadow-md">
                {category.name.charAt(0)}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <span className={`text-[11px] font-square font-semibold tracking-widest uppercase ${domainConfig.tagColor}`}>
                {category.eyebrow || 'SHIFIT LABS CORE SPECIALIZATION'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-square font-bold text-white tracking-tight mt-1">
                {category.name}
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
                {category.headline}
              </p>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex items-center gap-2 border-b border-white/[0.08] pb-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-t-xl text-xs font-square font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'overview'
                  ? `text-white border-b-2 bg-white/[0.04]`
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{ borderColor: activeTab === 'overview' ? domainConfig.accentColor : 'transparent' }}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>ORBITAL BRIEF</span>
            </button>

            <button
              onClick={() => setActiveTab('capabilities')}
              className={`px-4 py-2 rounded-t-xl text-xs font-square font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'capabilities'
                  ? `text-white border-b-2 bg-white/[0.04]`
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{ borderColor: activeTab === 'capabilities' ? domainConfig.accentColor : 'transparent' }}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>CAPABILITIES ({servicesList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('process')}
              className={`px-4 py-2 rounded-t-xl text-xs font-square font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'process'
                  ? `text-white border-b-2 bg-white/[0.04]`
                  : 'text-slate-400 hover:text-white'
              }`}
              style={{ borderColor: activeTab === 'process' ? domainConfig.accentColor : 'transparent' }}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>6-PHASE CYCLE</span>
            </button>
          </div>

          {/* Tab 1: Orbital Brief / Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-dark-950/60 border border-white/[0.08]">
                <h4 className="text-xs font-square uppercase tracking-wider text-slate-400 mb-2">
                  Executive Briefing
                </h4>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                  {category.shortDesc}
                </p>
              </div>

              {/* Quick Telemetry Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">DOMAIN</span>
                  <span className={`text-xs font-square font-semibold mt-0.5 block ${domainConfig.tagColor}`}>
                    {planet.domain.toUpperCase()}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">ORBIT BAND</span>
                  <span className="text-xs font-square font-semibold text-white mt-0.5 block">
                    {planet.orbitRing.toUpperCase()}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">SERVICES</span>
                  <span className="text-xs font-square font-semibold text-white mt-0.5 block">
                    {servicesList.length} Modular Units
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">DEPLOYMENT</span>
                  <span className="text-xs font-square font-semibold text-emerald-400 mt-0.5 block">
                    Enterprise SLA
                  </span>
                </div>
              </div>

              {/* Featured Services Preview Cards */}
              <div>
                <h4 className="text-xs font-square uppercase tracking-wider text-slate-300 mb-3 flex items-center justify-between">
                  <span>Core Offerings Spotlight</span>
                  <button 
                    onClick={() => setActiveTab('capabilities')}
                    className="text-[11px] text-cyan-400 hover:underline cursor-pointer"
                  >
                    View all {servicesList.length} &rarr;
                  </button>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {servicesList.slice(0, 4).map((serv) => (
                    <div 
                      key={serv.id} 
                      className="p-4 rounded-xl bg-dark-950/40 border border-white/[0.06] hover:border-white/20 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <h5 className="font-square font-bold text-sm text-white">{serv.title}</h5>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono">
                            {serv.status || 'Active'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-2 mt-1">
                          {serv.description}
                        </p>
                      </div>
                      {serv.deliverables && (
                        <div className="mt-3 pt-2.5 border-t border-white/[0.05] flex flex-wrap gap-1.5">
                          {serv.deliverables.slice(0, 2).map((del, i) => (
                            <span key={i} className="text-[10px] font-mono bg-white/[0.05] text-slate-300 px-2 py-0.5 rounded">
                              {del}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Capabilities (All Sub-Services) */}
          {activeTab === 'capabilities' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300">
                Explore individual specialized services engineered under this planetary domain:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {servicesList.map((serv, index) => (
                  <div 
                    key={serv.id || index}
                    className="p-4 rounded-xl bg-dark-950/50 border border-white/[0.08] hover:border-cyan-400/40 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-mono text-slate-500">
                          #{String(index + 1).padStart(2, '0')}
                        </span>
                        <h5 className="font-square font-bold text-sm text-white flex-1 truncate">
                          {serv.title}
                        </h5>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {serv.description}
                      </p>
                    </div>

                    {serv.deliverables && serv.deliverables.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-white/[0.05]">
                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                          Key Deliverables:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {serv.deliverables.map((del, dIdx) => (
                            <span 
                              key={dIdx} 
                              className="text-[10px] font-mono bg-white/[0.04] text-slate-300 px-2 py-0.5 rounded border border-white/[0.04]"
                            >
                              &bull; {del}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: 6-Phase Cycle */}
          {activeTab === 'process' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300">
                Every project deployed in {category.name} follows our standardized 6-phase engineering lifecycle:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {processSteps.map((step, idx) => (
                  <div 
                    key={idx}
                    className="p-4 rounded-xl bg-dark-950/60 border border-white/[0.08] relative overflow-hidden"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span 
                        className="text-xs font-square font-bold px-2 py-0.5 rounded bg-white/[0.06] text-white"
                        style={{ color: domainConfig.accentColor }}
                      >
                        {step.step}
                      </span>
                      <h5 className="font-square font-bold text-sm text-white">{step.title}</h5>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer with Actions */}
        <div className="px-6 py-4 bg-dark-950/90 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Ready to activate this planetary capability?</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              to={`/services/${category.slug}`}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-square font-semibold text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.15] transition-all"
            >
              <span>Explore Catalogue</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <Link
              to="/quote"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs font-square font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all transform hover:scale-105 active:scale-95"
            >
              <span>Start Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
