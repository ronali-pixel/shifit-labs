import React, { useState, useEffect, useRef, useCallback } from 'react';
import { storyChapters } from '../../data/storyData';
import StoryScenes from './StoryScenes';
import EnergyTrail from './EnergyTrail';

export default function ProcessStorySection() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    const handler = (e) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Compute scroll progress within the 600vh track
  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const containerHeight = containerRef.current.offsetHeight - window.innerHeight;
    if (containerHeight <= 0) {
      setScrollProgress(0);
      setActiveIndex(0);
      return;
    }

    // How much has scrolled past the top of the container
    const scrolled = -rect.top;
    const rawProgress = Math.max(0, Math.min(1, scrolled / containerHeight));
    const safeProgress = Number.isFinite(rawProgress) ? rawProgress : 0;
    
    setScrollProgress(safeProgress);

    // Compute active chapter index (0 to 5)
    const index = Math.min(5, Math.max(0, Math.floor(safeProgress * 5.99)));
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [handleScroll]);

  // Jump to a specific chapter smoothly
  const handleSelectChapter = (index) => {
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = containerTop + (index / 5) * containerHeight;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  const currentChapter = storyChapters[activeIndex] || storyChapters[0];

  return (
    <section 
      id="how-we-work"
      ref={containerRef}
      className="relative bg-[#020512] text-white"
    >
      {/* ========================================================
          DESKTOP: PINNED 6-VIEWPORT SCROLL STORYTELLING
          All-in-one view: compact HUD displays section topic and chapter topic
          without obstructing the glowing energy path.
          ======================================================== */}
      <div className="hidden md:block relative h-[480vh]">
        
        {/* Sticky Viewport Stage (100% Fullscreen Viewport Canvas) */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          
          {/* ========================================================
              1. 100% FULLSCREEN CINEMATIC 3D CANVAS & ENERGY TRAIL
              (Completely clear of heavy cards so the path shines through)
              ======================================================== */}
          <div className="absolute inset-0 w-full h-full">
            <StoryScenes progress={scrollProgress} activeIndex={activeIndex} />
            <EnergyTrail progress={scrollProgress} />
          </div>

          {/* ========================================================
              2. TOP VIGNETTE (Atmospheric gradient for navbar separation)
              ======================================================== */}
          <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#020512] via-[#020512]/50 to-transparent pointer-events-none z-20"></div>

          {/* ========================================================
              3. EXACT SCI-FI CYBER HUD HEADER (Matching User's Reference)
              [ SHIFIT LABS: THE JOURNEY OF AN IDEA ] + HORIZONTAL TABS + TOPIC
              ======================================================== */}
          <div className="absolute top-20 sm:top-22 left-1/2 -translate-x-1/2 z-30 pointer-events-auto flex flex-col items-center max-w-full px-4">
            
            {/* Chamfered Sci-Fi Cyber Frame */}
            <div className="relative px-5 py-2 sm:px-8 sm:py-2.5 bg-[#03091e]/90 border border-cyan-400/50 rounded-lg backdrop-blur-xl shadow-[0_0_30px_rgba(0,240,255,0.25)] flex items-center gap-3">
              
              {/* Corner Bracket Accents */}
              <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-300"></div>
              <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-cyan-400"></div>
              <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-400"></div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-cyan-300"></div>

              {/* Cyber Hash Marks (top right) */}
              <div className="absolute -top-2.5 right-6 flex gap-0.5 text-[8px] font-mono text-cyan-400 tracking-tighter select-none">
                <span>/</span><span>/</span><span>/</span><span>/</span>
              </div>

              {/* Main Title Matching User's Reference Image */}
              <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base lg:text-lg font-square font-black tracking-wider uppercase select-none whitespace-nowrap">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 drop-shadow-[0_0_15px_rgba(0,240,255,0.7)]">
                  SHIFIT LABS:
                </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                  THE JOURNEY OF AN IDEA
                </span>
              </div>

            </div>

            {/* Horizontal Phase Selector Tabs (Matching Bottom of User's Image) */}
            <div className="flex items-center gap-1 sm:gap-1.5 mt-2 bg-dark-950/85 p-1 rounded-xl border border-white/10 backdrop-blur-md shadow-xl overflow-x-auto max-w-full">
              {storyChapters.map((ch, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={ch.id}
                    onClick={() => handleSelectChapter(idx)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-mono font-bold uppercase transition-all duration-300 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                      isActive 
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/60 shadow-[0_0_12px_rgba(0,240,255,0.4)]' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span className={isActive ? 'text-cyan-400' : 'text-slate-500'}>{ch.chapterNum}</span>
                    <span>{ch.stageName}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Topic Subtitle */}
            <div className="mt-2 px-4 py-1.5 rounded-full bg-dark-950/75 border border-white/10 backdrop-blur-md flex items-center gap-2 text-xs font-square font-bold text-slate-200 shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-white">{currentChapter.headline}</span>
            </div>

          </div>

          {/* ========================================================
              4. BOTTOM-RIGHT: CLEAN ACTIVE PHASE STORY CARD
              (Positioned in the open bottom-right quadrant, never overlapping the curve)
              ======================================================== */}
          <div className="absolute bottom-8 right-6 sm:right-12 z-30 pointer-events-auto max-w-sm lg:max-w-md w-full">
            <div
              className="p-5 sm:p-6 rounded-2xl bg-[#03091e]/85 border backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-all duration-300 space-y-3"
              style={{
                borderColor: `${currentChapter.orbColor}55`,
                boxShadow: `0 0 30px ${currentChapter.orbColor}18, 0 20px 50px rgba(0,0,0,0.85)`
              }}
            >
              {/* Header row */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: `${currentChapter.orbColor}20`,
                    color: currentChapter.orbColor,
                    border: `1px solid ${currentChapter.orbColor}45`
                  }}
                >
                  Phase {currentChapter.chapterNum} // {currentChapter.stageName}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {Math.round(scrollProgress * 100)}%
                </span>
              </div>

              {/* Headline */}
              <h3 className="text-lg sm:text-xl font-heading font-extrabold text-white leading-snug">
                {currentChapter.headline}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentChapter.caption}
              </p>

              {/* Key Deliverables */}
              <div className="pt-2.5 border-t border-white/10 space-y-1.5">
                {currentChapter.keyDetails.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-mono text-slate-200">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: currentChapter.orbColor,
                        boxShadow: `0 0 8px ${currentChapter.orbColor}`
                      }}
                    ></span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              {/* Subtle Journey Progress Bar */}
              <div className="pt-1">
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${Math.max(4, Math.round(scrollProgress * 100))}%`,
                      backgroundColor: currentChapter.orbColor
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================
              5. BOTTOM VIGNETTE (Atmospheric gradient into next section)
              ======================================================== */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#020512] via-[#020512]/40 to-transparent pointer-events-none z-20"></div>
        </div>

      </div>

      {/* ========================================================
          MOBILE & REDUCED MOTION: ACCESSIBLE VERTICAL STORYBOARD
          ======================================================== */}
      <div className="md:hidden py-16 px-4 space-y-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span className="text-[11px] font-square font-bold uppercase tracking-widest text-cyan-400">
              THE JOURNEY OF AN IDEA
            </span>
          </div>
          <h2 className="text-2xl font-heading font-extrabold text-white tracking-tight leading-tight">
            From a Spark of Possibility to a Solution That Matters.
          </h2>
          <p className="text-xs text-slate-400 mt-2">
            Discover how we transform real-world challenges into purposeful digital innovations — one thoughtful step at a time.
          </p>
        </div>

        {/* 6 Mobile Storyboard Cards */}
        <div className="space-y-8">
          {storyChapters.map((ch, idx) => (
            <div 
              key={ch.id}
              className="p-6 rounded-3xl bg-dark-900/90 border border-white/10 shadow-xl space-y-4"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono font-bold text-cyan-300">
                  CHAPTER {ch.chapterNum} // {ch.stageName}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  STAGE 0{idx + 1}
                </span>
              </div>

              {/* Headline */}
              <h3 className="font-heading font-extrabold text-xl text-white">
                {ch.headline}
              </h3>

              {/* Caption */}
              <p className="text-xs text-slate-300 leading-relaxed">
                {ch.caption}
              </p>

              {/* Focus highlights */}
              <div className="pt-3 border-t border-white/10 space-y-1.5">
                {ch.keyDetails.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
