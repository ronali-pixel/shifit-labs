import React from 'react';
import { storyChapters } from '../../data/storyData';
import { getPathPoint } from '../../utils/storyPath';

/**
 * Pure Cinematic Fullscreen Visuals for "THE JOURNEY OF AN IDEA"
 * - Rides on ONE continuous, unified path from 0% to 100%.
 * - Robot coordinates directly follow getPathPoint(t).
 */
export default function StoryScenes({ progress = 0, activeIndex = 0 }) {
  const safeIndex = (typeof activeIndex === 'number' && !isNaN(activeIndex)) 
    ? Math.max(0, Math.min(5, activeIndex)) 
    : 0;
  const safeProgress = (typeof progress === 'number' && !isNaN(progress)) 
    ? Math.max(0, Math.min(1, progress)) 
    : 0;

  const currentChapter = storyChapters[safeIndex] || storyChapters[0];
  const currentOrbColor = currentChapter.orbColor || '#00f0ff';

  // Deep Parallax horizontal offset
  const bgTranslateX = -(safeProgress * 120);

  // Exact coordinates along the ONE SINGLE UNIFIED PATH (0% to 100%)
  const robotPos = getPathPoint(safeProgress);
  const robotX = robotPos.x;
  const robotY = robotPos.y;
  const robotRotation = Math.sin(safeProgress * Math.PI * 4) * 2.5;

  // Glowing orb position (travels with robot along the path)
  const orbX = robotX + 6.5;
  const orbY = robotY - 3;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
      
      {/* ========================================================
          DEEP BACKGROUND: FULLSCREEN STARFIELD & AURORA NEBULA
          ======================================================== */}
      <div 
        className="absolute inset-0 w-[125%] h-full transition-transform duration-150 ease-out"
        style={{ transform: `translate3d(${bgTranslateX}px, 0, 0)` }}
      >
        {/* Ambient Nebula Glows */}
        <div className="absolute -top-40 left-1/4 w-[800px] h-[550px] bg-blue-900/25 rounded-full blur-[160px]"></div>
        <div className="absolute top-1/4 right-1/4 w-[750px] h-[600px] bg-purple-900/20 rounded-full blur-[170px]"></div>
        <div className="absolute -bottom-32 left-1/3 w-[650px] h-[450px] bg-cyan-900/20 rounded-full blur-[150px]"></div>

        {/* Fullscreen Subtle Perspective Grid */}
        <div 
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, transparent 85%)'
          }}
        ></div>

        {/* Ambient Floating Energy Particles */}
        <div className="absolute top-[22%] left-[12%] w-1.5 h-1.5 rounded-full bg-cyan-400/60 animate-pulse"></div>
        <div className="absolute top-[38%] left-[32%] w-1 h-1 rounded-full bg-blue-300/70 animate-ping"></div>
        <div className="absolute top-[28%] left-[55%] w-1.5 h-1.5 rounded-full bg-purple-400/60 animate-pulse"></div>
        <div className="absolute top-[62%] left-[22%] w-1 h-1 rounded-full bg-cyan-300/60 animate-pulse"></div>
        <div className="absolute top-[18%] left-[78%] w-1.5 h-1.5 rounded-full bg-sky-400/60 animate-ping"></div>
        <div className="absolute top-[52%] left-[68%] w-1 h-1 rounded-full bg-violet-400/60 animate-pulse"></div>
      </div>

      {/* ========================================================
          PHASE 01: DISCOVER — DARK MOUNTAINS & CONVERGING INQUIRY
          ======================================================== */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
          safeIndex === 0 ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg 
          viewBox="0 0 1600 900" 
          preserveAspectRatio="none" 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <polygon points="0,620 280,430 560,650 840,490 1140,680 1420,470 1600,610 1600,900 0,900" fill="#040a1c" opacity="0.75" />
          <polygon points="0,710 240,550 510,710 780,540 1080,730 1360,590 1600,750 1600,900 0,900" fill="#030716" opacity="0.9" />
          <polygon points="0,780 200,680 430,810 680,660 980,820 1280,690 1600,830 1600,900 0,900" fill="#01040f" />
        </svg>

        <div className="absolute top-[40%] left-[16%] w-2 h-2 rounded-full bg-cyan-400 blur-[1px] animate-ping"></div>
        <div className="absolute top-[34%] left-[28%] w-1.5 h-1.5 rounded-full bg-blue-400 blur-[1px] animate-pulse"></div>
      </div>

      {/* ========================================================
          PHASE 05: LAUNCH — EXPANDING SHOCKWAVE PULSES
          ======================================================== */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
          safeIndex === 4 ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Subtle concentric orbital rings centered on the world */}
          <div className="absolute w-[450px] h-[450px] rounded-full border border-cyan-400/30 animate-ping pointer-events-none"></div>
          <div className="absolute w-[650px] h-[650px] rounded-full border border-blue-400/20 animate-pulse pointer-events-none"></div>
        </div>
      </div>

      {/* ========================================================
          THE GLOWING BLUE-VIOLET ENERGY ORB (TRANSITORY CHARACTER)
          Rides right alongside the robot on the ONE path
          ======================================================== */}
      <div
        className="absolute z-20 pointer-events-none transition-transform duration-100 ease-out"
        style={{
          left: `${orbX}%`,
          top: `${orbY}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="relative w-10 h-10 sm:w-14 sm:h-14 flex items-center justify-center">
          <div 
            className="absolute inset-0 rounded-full animate-ping opacity-60"
            style={{
              background: `radial-gradient(circle, ${currentOrbColor} 0%, #a855f7 70%, transparent 100%)`,
              filter: 'blur(8px)',
            }}
          ></div>

          <div 
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 border-white/80 animate-pulse"
            style={{
              background: `radial-gradient(circle at 35% 35%, #ffffff 0%, ${currentOrbColor} 50%, #7c3aed 100%)`,
              boxShadow: `0 0 30px ${currentOrbColor}`,
            }}
          ></div>

          <div className="absolute w-12 h-12 rounded-full border border-cyan-400/40 animate-[spin_3s_linear_infinite]"></div>
          <div className="absolute w-14 h-14 rounded-full border border-purple-400/30 animate-[spin_5s_linear_infinite_reverse]"></div>
        </div>
      </div>

      {/* ========================================================
          THE 3D CENTRAL ROBOT
          Rides on the ONE SINGLE UNIFIED PATH (0 to 100%)
          ======================================================== */}
      <div
        className="absolute z-20 pointer-events-none transition-all duration-150 ease-out"
        style={{
          left: `${robotX}%`,
          top: `${robotY}%`,
          transform: `translate(-50%, -50%) rotate(${robotRotation}deg)`,
        }}
      >
        {/* Compact Phase Label Above Head */}
        <div
          className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full border backdrop-blur-md shadow-lg flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-wider uppercase"
          style={{
            backgroundColor: 'rgba(2, 6, 23, 0.88)',
            borderColor: `${currentOrbColor}80`,
            color: '#ffffff',
            boxShadow: `0 0 15px ${currentOrbColor}40`,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: currentOrbColor }}
          ></span>
          <span style={{ color: currentOrbColor }}>{currentChapter.chapterNum}</span>
          <span>{currentChapter.stageName}</span>
        </div>

        {/* 3D Robot Figure */}
        <div className="relative w-32 sm:w-38 lg:w-42 group">
          {/* Ground / Levitation Glow underneath */}
          <div 
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-28 h-6 rounded-full opacity-70"
            style={{
              background: `radial-gradient(ellipse, ${currentOrbColor} 0%, rgba(139, 92, 246, 0.3) 50%, transparent 80%)`,
              filter: 'blur(10px)',
            }}
          ></div>

          <img
            src="/story_robot.webp"
            alt="SHIFIT Innovation Guide Robot"
            loading="lazy"
            decoding="async"
            width="500"
            height="700"
            className="w-full h-auto object-contain block filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
            style={{
              filter: `drop-shadow(0 20px 35px rgba(0,0,0,0.9)) drop-shadow(0 0 25px ${currentOrbColor}60)`
            }}
          />
        </div>
      </div>

    </div>
  );
}
