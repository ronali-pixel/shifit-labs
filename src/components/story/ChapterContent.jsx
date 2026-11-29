import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function ChapterContent({ chapter, isActive = false }) {
  if (!chapter) return null;

  return (
    <div 
      className={`transition-all duration-500 max-w-xl p-5 sm:p-6 rounded-2xl bg-dark-950/85 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/80 ${
        isActive 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-4 scale-98 pointer-events-none'
      }`}
    >
      {/* Chapter Counter & Stage Tag */}
      <div className="flex items-center gap-3 mb-2.5">
        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest uppercase bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
          CHAPTER {chapter.chapterNum} / {chapter.chapterTotal}
        </span>
        <span className="text-xs font-square font-bold tracking-wider text-slate-300 uppercase">
          {chapter.stageName}
        </span>
      </div>

      {/* Chapter Headline */}
      <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug mb-2.5">
        {chapter.headline}
      </h3>

      {/* Chapter Narrative Caption */}
      <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed mb-4">
        {chapter.caption}
      </p>

      {/* Key Focus Highlights */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.08]">
        {chapter.keyDetails && chapter.keyDetails.map((detail, idx) => (
          <span 
            key={idx}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span>{detail}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
