import React, { forwardRef } from 'react';
import { Target, Compass, Sparkles, Shield, Cpu, Zap } from 'lucide-react';

/**
 * Mission & Vision Section
 * Anchor target for "Explore Our Vision ->" button
 */
const MissionVisionSection = forwardRef(function MissionVisionSection({ isHighlighted = false }, ref) {
  return (
    <section 
      id="vision" 
      ref={ref}
      className={`relative py-20 sm:py-28 bg-[#030712] border-t border-white/[0.08] transition-all duration-700 ${
        isHighlighted ? 'bg-blue-950/20' : ''
      }`}
    >
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/30 text-purple-300 text-xs font-square font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>FOUNDATIONAL PURPOSE</span>
          </div>

          <h2 className={`text-3xl sm:text-5xl font-square font-extrabold text-white tracking-tight transition-all duration-500 ${
            isHighlighted ? 'text-cyan-300 scale-105 filter drop-shadow-[0_0_25px_#00f0ff]' : ''
          }`}>
            Our Mission &amp; Vision
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 font-sans leading-relaxed">
            The guiding principles that drive every system architecture, user interface, and intelligent product we engineer.
          </p>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Mission Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-dark-900/60 border border-white/10 backdrop-blur-xl relative overflow-hidden group hover:border-cyan-400/50 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,240,255,0.2)] group-hover:scale-110 transition-transform">
              <Target className="w-7 h-7" />
            </div>
            <span className="text-xs font-square font-bold tracking-widest uppercase text-cyan-400">
              OUR MISSION
            </span>
            <h3 className="text-2xl sm:text-3xl font-square font-bold text-white mt-2 mb-4 leading-snug">
              To create systems that solve real problems and simplify experiences.
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              We reject artificial complexity. We believe technology achieves its highest potential when it works seamlessly in the background, eliminating friction and unlocking measurable human productivity.
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-dark-900/60 border border-white/10 backdrop-blur-xl relative overflow-hidden group hover:border-purple-400/50 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(168,85,247,0.2)] group-hover:scale-110 transition-transform">
              <Compass className="w-7 h-7" />
            </div>
            <span className="text-xs font-square font-bold tracking-widest uppercase text-purple-400">
              OUR VISION
            </span>
            <h3 className="text-2xl sm:text-3xl font-square font-bold text-white mt-2 mb-4 leading-snug">
              To be the innovation lab where bold ideas become enduring systems.
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              We cultivate a perpetual environment of curiosity, technical rigor, and artistic craft. We build digital assets that remain adaptable, secure, and valuable years into the future.
            </p>
          </div>

        </div>

        {/* Three Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-dark-950/80 border border-white/[0.08] flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-square font-bold text-white text-base">Architectural Integrity</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans leading-relaxed">
                Clean, documented, maintainable code engineered for high uptime and effortless horizontal scaling.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-dark-950/80 border border-white/[0.08] flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-square font-bold text-white text-base">Intuitive Aesthetics</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans leading-relaxed">
                High-contrast, responsive visual craft where every pixel serves user comprehension and clarity.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-dark-950/80 border border-white/[0.08] flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-square font-bold text-white text-base">Sustainable Velocity</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans leading-relaxed">
                Rapid iterative sprints powered by agile orchestration and continuous deployment pipelines.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
});

export default MissionVisionSection;
