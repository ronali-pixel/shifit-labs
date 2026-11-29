import React, { useState } from 'react';
import { Lightbulb, Layers, TrendingUp, ChevronRight, Sparkles } from 'lucide-react';

/**
 * Holographic Panels: Imagine -> Innovate -> Impact
 * Curved floating glass panels positioned over the 3D chamber
 */
export default function HolographicPanels({ activeMode, onSelectMode }) {
  const [hoveredPanel, setHoveredPanel] = useState(null);

  const panels = [
    {
      id: 'imagine',
      name: 'Imagine',
      icon: Lightbulb,
      tagline: 'Every meaningful innovation begins by understanding a real problem.',
      glowColor: '#00f0ff',
      borderActive: 'border-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.5)]',
      borderHover: 'hover:border-cyan-400/80 hover:shadow-[0_0_20px_rgba(0,240,255,0.35)]',
      badgeBg: 'bg-cyan-500/15 text-cyan-300',
      textColor: 'text-cyan-300',
    },
    {
      id: 'innovate',
      name: 'Innovate',
      icon: Layers,
      tagline: 'We transform ideas into thoughtful designs and intelligent systems.',
      glowColor: '#c084fc',
      borderActive: 'border-purple-400 shadow-[0_0_25px_rgba(192,132,252,0.5)]',
      borderHover: 'hover:border-purple-400/80 hover:shadow-[0_0_20px_rgba(192,132,252,0.35)]',
      badgeBg: 'bg-purple-500/15 text-purple-300',
      textColor: 'text-purple-300',
    },
    {
      id: 'impact',
      name: 'Impact',
      icon: TrendingUp,
      tagline: 'We build technology designed to simplify experiences and create meaningful value.',
      glowColor: '#38bdf8',
      borderActive: 'border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.5)]',
      borderHover: 'hover:border-sky-400/80 hover:shadow-[0_0_20px_rgba(56,189,248,0.35)]',
      badgeBg: 'bg-sky-500/15 text-sky-300',
      textColor: 'text-sky-300',
    },
  ];

  const currentActivePanel = panels.find(p => p.id === activeMode) || panels[0];

  return (
    <div className="relative w-full z-20 flex flex-col items-center">
      {/* 3 Curved Holographic Panels Bar */}
      <div className="flex items-center justify-between sm:justify-center gap-1 sm:gap-2.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-2xl bg-dark-950/70 border border-white/[0.08] backdrop-blur-xl shadow-2xl w-full max-w-md sm:max-w-lg">
        {panels.map((panel, idx) => {
          const Icon = panel.icon;
          const isActive = activeMode === panel.id;
          const isHov = hoveredPanel === panel.id;

          return (
            <React.Fragment key={panel.id}>
              <button
                onClick={() => onSelectMode(panel.id)}
                onMouseEnter={() => setHoveredPanel(panel.id)}
                onMouseLeave={() => setHoveredPanel(null)}
                className={`group relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border transition-all duration-300 cursor-pointer flex-1 sm:flex-initial justify-center ${
                  isActive 
                    ? `bg-dark-900/95 ${panel.borderActive} scale-[1.02]` 
                    : `bg-dark-900/50 border-white/10 ${panel.borderHover} hover:bg-dark-900/80 hover:scale-[1.01]`
                }`}
                style={{
                  perspective: '600px',
                  transform: isHov ? 'translateY(-2px) translateZ(10px)' : 'none'
                }}
                aria-label={`Select ${panel.name} Stage`}
              >
                {/* Glow Backdrop */}
                {isActive && (
                  <div 
                    className="absolute inset-0 rounded-xl blur-md opacity-30 pointer-events-none"
                    style={{ backgroundColor: panel.glowColor }}
                  />
                )}

                {/* Animated Icon */}
                <div 
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg flex items-center justify-center transition-all ${
                    isActive ? panel.badgeBg : 'bg-white/5 text-slate-400 group-hover:text-white'
                  }`}
                >
                  <Icon 
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 transition-all duration-300 ${
                      panel.id === 'imagine' && (isActive || isHov) ? 'animate-pulse' : ''
                    } ${
                      panel.id === 'innovate' && (isActive || isHov) ? 'group-hover:translate-y-[-2px]' : ''
                    } ${
                      panel.id === 'impact' && (isActive || isHov) ? 'group-hover:scale-110' : ''
                    }`} 
                  />
                </div>

                {/* Title */}
                <span className={`text-[11px] sm:text-xs font-square font-bold tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                }`}>
                  {panel.name}
                </span>

                {/* Active Indicator Dot */}
                {isActive && (
                  <span 
                    className="w-1.5 h-1.5 rounded-full animate-ping ml-0.5"
                    style={{ backgroundColor: panel.glowColor }}
                  />
                )}
              </button>

              {/* Connecting Holographic Chevron between panels */}
              {idx < panels.length - 1 && (
                <div className="flex items-center text-slate-600 px-0.5 select-none shrink-0">
                  <ChevronRight className="w-3 h-3 text-cyan-400/50" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Floating Animated Stage Quote Brief */}
      <div className="mt-3 px-4 py-2 rounded-xl bg-dark-900/80 border border-white/10 backdrop-blur-md shadow-xl text-center max-w-md animate-in fade-in slide-in-from-top-1 duration-300">
        <div className="flex items-center justify-center gap-2 mb-0.5">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          <span className={`text-[10px] font-square font-bold tracking-widest uppercase ${currentActivePanel.textColor}`}>
            PHASE // {currentActivePanel.name.toUpperCase()}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 font-sans italic leading-relaxed">
          "{currentActivePanel.tagline}"
        </p>
      </div>
    </div>
  );
}
