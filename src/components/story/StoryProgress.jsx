import React from 'react';
import { storyChapters } from '../../data/storyData';

export default function StoryProgress({ activeIndex = 0, onSelectChapter, progress = 0 }) {
  return (
    <nav 
      aria-label="Story Journey Navigation"
      className="hidden md:flex flex-col gap-3 py-4 px-3 rounded-2xl bg-dark-900/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/80 z-30"
    >
      <div className="text-[10px] font-square font-bold tracking-widest text-cyan-400 uppercase px-2 mb-1">
        THE JOURNEY
      </div>

      <div className="relative flex flex-col gap-2">
        {/* Background Vertical Circuit Line */}
        <div className="absolute left-[13px] top-3 bottom-3 w-[2px] bg-white/10 -z-0">
          {/* Active Filling Progress Line */}
          <div 
            className="w-full bg-gradient-to-b from-cyan-400 via-sky-400 to-fuchsia-500 rounded-full transition-all duration-300"
            style={{ height: `${Math.min(100, Math.max(0, (progress * 100)))}%` }}
          ></div>
        </div>

        {storyChapters.map((ch, idx) => {
          const isActive = activeIndex === idx;
          const isPassed = activeIndex > idx;

          return (
            <button
              key={ch.id}
              onClick={() => onSelectChapter && onSelectChapter(idx)}
              className={`relative z-10 flex items-center gap-3 px-2 py-1.5 rounded-lg text-left transition-all duration-300 group cursor-pointer ${
                isActive 
                  ? 'bg-white/[0.08] shadow-[0_0_15px_rgba(0,210,255,0.2)]' 
                  : 'hover:bg-white/[0.04]'
              }`}
              aria-current={isActive ? 'step' : undefined}
            >
              {/* Indicator Node */}
              <div 
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'bg-cyan-400 shadow-[0_0_12px_#00f0ff] scale-125'
                    : isPassed
                    ? 'bg-blue-500 shadow-[0_0_6px_#3b82f6]'
                    : 'bg-dark-950 border border-white/30 group-hover:border-cyan-400/60'
                }`}
              >
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-dark-950 animate-ping"></div>}
              </div>

              {/* Step Info */}
              <div className="flex flex-col">
                <span className={`text-[10px] font-mono leading-none tracking-wider ${
                  isActive ? 'text-cyan-300 font-bold' : isPassed ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {ch.chapterNum}
                </span>
                <span className={`text-xs font-square font-semibold tracking-wide transition-colors ${
                  isActive ? 'text-white' : isPassed ? 'text-slate-300' : 'text-slate-500 group-hover:text-slate-300'
                }`}>
                  {ch.stageName}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
