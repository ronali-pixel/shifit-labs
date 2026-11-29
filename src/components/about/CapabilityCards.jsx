import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Layers, Code2, ArrowUpRight } from 'lucide-react';

/**
 * Capability Cards for SHIFIT LABS
 * Featuring custom hover micro-interactions, glassmorphism, +6px elevation, and real routes
 */
export default function CapabilityCards() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const capabilities = [
    {
      id: 'innovation',
      title: 'Innovation Strategy',
      subtitle: 'Market Intelligence & AI',
      icon: Target,
      link: '/services/ai-automation',
      glow: 'rgba(59, 130, 246, 0.4)',
      borderColor: 'group-hover:border-blue-400/80',
      tagColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
      hoverClass: 'hover:-translate-y-1.5 shadow-[0_15px_30px_rgba(59,130,246,0.2)]',
    },
    {
      id: 'design',
      title: 'Product Design',
      subtitle: 'UI/UX & Design Systems',
      icon: Layers,
      link: '/services/ui-ux-design',
      glow: 'rgba(168, 85, 247, 0.4)',
      borderColor: 'group-hover:border-purple-400/80',
      tagColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
      hoverClass: 'hover:-translate-y-1.5 shadow-[0_15px_30px_rgba(168,85,247,0.2)]',
    },
    {
      id: 'software',
      title: 'Software Development',
      subtitle: 'Cloud & Full-Stack Apps',
      icon: Code2,
      link: '/services/software-development',
      glow: 'rgba(0, 240, 255, 0.4)',
      borderColor: 'group-hover:border-cyan-400/80',
      tagColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
      hoverClass: 'hover:-translate-y-1.5 shadow-[0_15px_30px_rgba(0,240,255,0.2)]',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 w-full">
      {capabilities.map((item) => {
        const Icon = item.icon;
        const isHov = hoveredCard === item.id;

        return (
          <Link
            key={item.id}
            to={item.link}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
            className={`group relative p-4 sm:p-5 rounded-2xl bg-dark-900/60 border border-white/10 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer ${item.borderColor} ${item.hoverClass}`}
            style={{
              transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease, border-color 0.3s ease'
            }}
          >
            {/* Background Gradient Sheen */}
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 0%, ${item.glow} 0%, transparent 75%)`
              }}
            />

            {/* Traveling Border Highlight */}
            {isHov && (
              <div className="absolute inset-0 border-2 border-transparent rounded-2xl pointer-events-none overflow-hidden">
                <div 
                  className="w-full h-1 absolute top-0 left-0 animate-[shimmer_2s_infinite]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${item.glow}, transparent)`
                  }}
                />
              </div>
            )}

            {/* Top Row: Icon with Custom Micro-interaction & Link Arrow */}
            <div className="flex items-center justify-between mb-3 relative z-10">
              <div className="relative">
                {/* Expanding Pulse on Innovation Strategy */}
                {item.id === 'innovation' && isHov && (
                  <div className="absolute inset-0 rounded-xl bg-blue-500/30 animate-ping pointer-events-none" />
                )}

                {/* Separating Layers on Product Design */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 relative ${
                  isHov ? 'bg-white/15' : 'bg-white/5 text-slate-300'
                }`}>
                  {item.id === 'design' && isHov ? (
                    <div className="relative w-5 h-5 flex flex-col items-center justify-between py-0.5">
                      <span className="w-4 h-0.5 rounded-full bg-purple-300 transform -translate-y-1 transition-transform" />
                      <span className="w-4 h-0.5 rounded-full bg-purple-400 transition-transform" />
                      <span className="w-4 h-0.5 rounded-full bg-purple-500 transform translate-y-1 transition-transform" />
                    </div>
                  ) : item.id === 'software' && isHov ? (
                    <div className="relative flex items-center justify-center">
                      <Code2 className="w-5 h-5 text-cyan-300" />
                      <span className="absolute -bottom-1 w-3 h-0.5 bg-cyan-400 animate-pulse rounded-full" />
                    </div>
                  ) : (
                    <Icon className={`w-5 h-5 transition-transform duration-300 ${
                      item.id === 'innovation' && isHov ? 'rotate-45 scale-110 text-blue-300' : 'text-slate-300'
                    }`} />
                  )}
                </div>
              </div>

              {/* Direct arrow indicator */}
              <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-white/30 transition-all">
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            {/* Bottom Row: Title and Subtitle */}
            <div className="relative z-10 mt-1">
              <h3 className="font-square font-bold text-sm sm:text-base text-white tracking-wide group-hover:text-cyan-200 transition-colors">
                {item.title}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5 font-sans">
                {item.subtitle}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
