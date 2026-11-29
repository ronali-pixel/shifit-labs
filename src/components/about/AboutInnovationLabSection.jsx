import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Play, Sparkles, Target, Activity, Terminal, Calendar, Award } from 'lucide-react';
import InnovationCubeShowcase from './InnovationCubeShowcase';
import HolographicPanels from './HolographicPanels';
import CapabilityCards from './CapabilityCards';
import MissionVisionSection from './MissionVisionSection';

/**
 * SHIFIT LABS — Interactive 3D Innovation Laboratory & About Us Experience
 * 
 * Recreates the futuristic innovation laboratory with:
 * - Proper top clearance for sticky navbar (pt-28 to pt-36)
 * - 3D WebGL laboratory chamber with glowing crystal cube & SHIFIT core
 * - Interactive holographic panels (Imagine, Innovate, Impact)
 * - Capability cards with hover micro-interactions
 * - Event & Innovation Process Timeline (with real milestones)
 * - High-fidelity visual storytelling
 */
export default function AboutInnovationLabSection() {
  const [activeMode, setActiveMode] = useState('default'); // 'default' | 'imagine' | 'innovate' | 'impact'
  const [cubeHovered, setCubeHovered] = useState(false);
  const [clickMessage, setClickMessage] = useState(null);
  const [activeTimelineStage, setActiveTimelineStage] = useState(0);
  const [visionHighlighted, setVisionHighlighted] = useState(false);
  const visionRef = useRef(null);

  // Cube Click Handler
  const handleCubeClick = () => {
    setClickMessage("From imagination to meaningful impact.");
    setTimeout(() => {
      setClickMessage(null);
    }, 4000);
  };

  // Button 1: "Explore Our Vision" Handler
  const handleExploreVision = () => {
    const el = document.getElementById('vision');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setVisionHighlighted(true);
      setTimeout(() => setVisionHighlighted(false), 2400);
    }
  };

  // Button 2: "See Our Process" Handler
  const handleSeeProcess = () => {
    const el = document.getElementById('services') || document.querySelector('section[id*="service"]');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative bg-[#020510] text-slate-100 overflow-hidden">
      
      {/* ==============================================================
          ATMOSPHERIC BACKGROUND EFFECTS
          ============================================================== */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft violet radial lighting */}
        <div className="absolute -top-32 left-1/4 w-[650px] h-[650px] bg-purple-600/15 rounded-full blur-[150px]" />
        {/* Electric-blue radial lighting */}
        <div className="absolute top-1/4 right-10 w-[650px] h-[650px] bg-cyan-500/15 rounded-full blur-[150px]" />
        {/* Faint futuristic grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:32px_32px]" />
      </div>

      {/* ==============================================================
          HERO INNOVATION LABORATORY (MATCHING MOCKUP WITH FULL NAVBAR CLEARANCE)
          ============================================================== */}
      <section className="relative z-10 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ==========================================================
              LEFT COLUMN: 3D CYLINDRICAL INNOVATION LABORATORY
              (Desktop: Left | Mobile: order-2)
              ========================================================== */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-center relative">
            
            {/* Top Holographic Panels Bar (Floating above 3D Cube) */}
            <div className="w-full max-w-lg mb-3">
              <HolographicPanels 
                activeMode={activeMode} 
                onSelectMode={(mode) => setActiveMode(mode)} 
              />
            </div>

            {/* 3D WebGL Chamber Container */}
            <div className="relative w-full max-w-[540px] h-[450px] sm:h-[500px] md:h-[540px] rounded-3xl overflow-hidden bg-dark-950/40 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
              
              {/* Left Side Holographic Screen: Waveform Frequency */}
              <div className="hidden sm:flex absolute left-4 top-1/3 -translate-y-1/2 z-20 flex-col gap-1 p-2.5 rounded-xl bg-dark-900/80 border border-cyan-400/30 backdrop-blur-md shadow-xl pointer-events-none">
                <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-cyan-400">
                  <Activity className="w-3 h-3 animate-pulse" />
                  <span>NEURAL_WAVE</span>
                </div>
                <div className="w-24 h-9 flex items-end gap-1">
                  {[40, 75, 55, 90, 60, 85, 45, 95, 70, 60, 80, 50].map((h, i) => (
                    <span 
                      key={i} 
                      className="w-1.5 bg-cyan-400/70 rounded-t-sm transition-all duration-300" 
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Right Side Holographic Screen: Code Diagnostics */}
              <div className="hidden sm:flex absolute right-4 top-1/3 -translate-y-1/2 z-20 flex-col gap-1.5 p-2.5 rounded-xl bg-dark-900/80 border border-purple-400/30 backdrop-blur-md shadow-xl pointer-events-none">
                <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-purple-300">
                  <Terminal className="w-3 h-3" />
                  <span>SYS_LOG</span>
                </div>
                <div className="text-[8px] font-mono text-slate-400 leading-tight space-y-0.5">
                  <p className="text-cyan-300">&gt; core.init()</p>
                  <p className="text-purple-300">&gt; quantum_sync [OK]</p>
                  <p className="text-emerald-400">&gt; ready 60fps</p>
                </div>
              </div>

              {/* Main Interactive Cube Showcase with User's Exact Glass Cube Cluster */}
              <InnovationCubeShowcase
                activeMode={activeMode}
                onCubeClick={handleCubeClick}
                onCubeHover={setCubeHovered}
                isHovered={cubeHovered}
                className="w-full h-full"
              />

              {/* Click Shockwave Message Toast */}
              {clickMessage && (
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 z-30 px-5 py-2.5 rounded-full bg-dark-900/95 border border-cyan-400 shadow-[0_0_30px_#00f0ff] backdrop-blur-xl animate-in zoom-in-95 duration-200">
                  <p className="text-xs font-square font-bold text-cyan-200 whitespace-nowrap">
                    {clickMessage}
                  </p>
                </div>
              )}

              {/* Pedestal Laser Engraving Badge on bottom */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <div className="px-5 py-1.5 rounded-full bg-dark-950/90 border border-cyan-400/30 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                  <span className="text-[11px] font-square font-bold tracking-[0.25em] text-cyan-300 uppercase">
                    SHIFIT LABS
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* ==========================================================
              RIGHT COLUMN: EDITORIAL CONTENT & INTERACTIVE CONTROLS
              (Desktop: Right | Mobile: order-1)
              ========================================================== */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col justify-center">
            
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-[0_0_8px_#a855f7]" />
              <span className="text-xs sm:text-sm font-square font-bold tracking-[0.22em] uppercase text-purple-400">
                ABOUT SHIFIT LABS
              </span>
            </div>

            {/* Main Headline (Always 100% visible with zero navbar cutoff) */}
            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-square font-extrabold text-white tracking-tight leading-[1.12] mb-5">
              We Build Innovation That <br />
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-cyan-400 bg-clip-text text-transparent filter drop-shadow-[0_0_30px_rgba(168,85,247,0.45)]">
                Moves People Forward
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed mb-6 max-w-xl">
              SHIFIT LABS is a technology and design company focused on creating meaningful digital solutions. We turn ambitious ideas into purposeful products through strategy, design, and software development.
            </p>

            {/* 3 Capability Cards */}
            <div className="mb-7">
              <CapabilityCards />
            </div>

            {/* Mission Quote with Target Symbol */}
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-dark-900/50 border border-white/[0.08] backdrop-blur-md mb-7">
              <div className="w-7 h-7 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_12px_rgba(0,240,255,0.3)]">
                <Target className="w-3.5 h-3.5" />
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-sans italic leading-relaxed">
                "Our mission is to create systems that solve real problems, simplify experiences, and shape a more capable future."
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Button 1: Explore Our Vision */}
              <button
                onClick={handleExploreVision}
                className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-xs sm:text-sm font-square font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 shadow-[0_0_30px_rgba(124,58,237,0.5)] hover:shadow-[0_0_40px_rgba(0,240,255,0.7)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>Explore Our Vision</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {/* Button 2: See Our Process */}
              <button
                onClick={handleSeeProcess}
                className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-xs sm:text-sm font-square font-semibold text-white bg-dark-900/80 hover:bg-dark-800 border border-white/20 hover:border-cyan-400/80 backdrop-blur-xl shadow-lg shadow-black/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <div className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-12">
                  <Play className="w-2.5 h-2.5 fill-current" />
                </div>
                <span>See Our Process</span>
              </button>
            </div>

          </div>

        </div>

      </section>

      {/* ==============================================================
          FOUNDATIONAL PURPOSE: MISSION & VISION SECTION (#vision)
          ============================================================== */}
      <MissionVisionSection 
        ref={visionRef}
        isHighlighted={visionHighlighted}
      />

    </div>
  );
}
