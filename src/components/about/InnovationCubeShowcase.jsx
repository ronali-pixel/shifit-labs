import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Activity, Terminal } from 'lucide-react';

/**
 * Interactive Innovation Cube Showcase
 * Recreates the exact multi-cube modular glass cluster requested by the user:
 * - Floating isometric translucent glass cubes with neon underglow rims (Amber, Cyan, Magenta, Violet)
 * - 3D mouse parallax tilt & perspective levitation
 * - Smooth hover acceleration and glow amplification
 * - Click interaction: shockwave pulse & rotational surge
 * - Mode synchronization (Imagine -> Cyan, Innovate -> Violet, Impact -> Amber)
 */
export default function InnovationCubeShowcase({
  activeMode = 'default',
  onCubeClick = null,
  onCubeHover = null,
  isHovered = false,
  className = ''
}) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [internalHover, setInternalHover] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [pulseWave, setPulseWave] = useState(false);

  // Mouse tilt tracking
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    setTilt({
      x: x * 14,
      y: y * 12,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setInternalHover(false);
    if (onCubeHover) onCubeHover(false);
  };

  const handleMouseEnter = () => {
    setInternalHover(true);
    if (onCubeHover) onCubeHover(true);
  };

  const handleClick = () => {
    setIsSpinning(true);
    setPulseWave(true);
    setTimeout(() => setIsSpinning(false), 900);
    setTimeout(() => setPulseWave(false), 1400);
    if (onCubeClick) onCubeClick();
  };

  // Mode accent colors
  const modeGlow = 
    activeMode === 'imagine' 
      ? 'rgba(0, 240, 255, 0.6)' 
      : activeMode === 'innovate'
      ? 'rgba(192, 132, 252, 0.6)'
      : activeMode === 'impact'
      ? 'rgba(245, 158, 11, 0.6)'
      : 'rgba(59, 130, 246, 0.45)';

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`relative w-full h-full flex items-center justify-center select-none cursor-pointer overflow-hidden rounded-3xl ${className}`}
      style={{ perspective: '1100px' }}
    >
      {/* Dynamic Ambient Color Aura based on Mode */}
      <div 
        className="absolute inset-0 rounded-3xl transition-all duration-700 pointer-events-none opacity-40 blur-[90px]"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${modeGlow} 0%, rgba(3,7,18,0) 70%)`
        }}
      />

      {/* Cybernetic Grid Floor Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

      {/* Volumetric Overhead Light Cone */}
      <div 
        className="absolute -top-10 left-1/2 -translate-x-1/2 w-72 sm:w-88 h-56 pointer-events-none opacity-25 blur-2xl transition-all duration-500"
        style={{
          background: 'radial-gradient(ellipse at top, #00f0ff 0%, #a855f7 40%, transparent 80%)'
        }}
      />

      {/* ==============================================================
          THE 3D CUBE CLUSTER CONTAINER (PARALLAX & LEVITATION)
          ============================================================== */}
      <div
        className="relative z-10 w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] md:w-[400px] md:h-[400px] transition-transform duration-200 ease-out flex items-center justify-center"
        style={{
          transform: `perspective(1100px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${internalHover ? 1.04 : 1.0}) translateY(${Math.sin(Date.now() / 800) * 4}px)`,
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Shockwave Pulse Ring on Click */}
        {pulseWave && (
          <div className="absolute inset-0 -m-8 rounded-full border-2 border-cyan-400 animate-ping pointer-events-none opacity-80" />
        )}

        {/* Floating Halo Ring Behind Cube */}
        <div 
          className="absolute inset-4 rounded-3xl border border-white/10 opacity-30 pointer-events-none animate-[spin_40s_linear_infinite]"
          style={{ transform: 'rotateX(60deg) scale(1.15)' }}
        />

        {/* The Exact Animated Glass Cube Cluster (From User's gif.gif) */}
        <div className={`relative w-full h-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.95)] border border-white/10 transition-all duration-500 ${
          isSpinning ? 'rotate-[360deg] duration-700' : ''
        }`}>
          <img
            src="/gif.gif"
            alt="SHIFIT LABS Innovation Cubes"
            className={`w-full h-full object-cover object-center filter transition-all duration-500 ${
              internalHover ? 'brightness-115 contrast-110 drop-shadow-[0_0_35px_rgba(0,240,255,0.4)]' : 'brightness-105 contrast-105'
            }`}
          />

          {/* Glowing Glass Light Sheen Overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-20 mix-blend-screen transition-opacity duration-300"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 40%, rgba(0,240,255,0.2) 70%, transparent 100%)'
            }}
          />

          {/* Mode Highlight Vignette */}
          {activeMode !== 'default' && (
            <div 
              className="absolute inset-0 pointer-events-none transition-all duration-500 mix-blend-color-dodge opacity-60"
              style={{
                boxShadow: `inset 0 0 60px ${modeGlow}`
              }}
            />
          )}

          {/* Corner Specular Sparkles */}
          <div className="absolute top-8 left-12 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#00f0ff] animate-ping pointer-events-none" />
          <div className="absolute top-1/2 right-10 w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_10px_#f59e0b] animate-ping pointer-events-none" />
          <div className="absolute bottom-12 left-1/3 w-2 h-2 rounded-full bg-purple-300 shadow-[0_0_10px_#c084fc] animate-ping pointer-events-none" />
        </div>

      </div>

      {/* Floating Sparkles & Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { top: '20%', left: '15%', color: '#00f0ff', delay: '0s' },
          { top: '35%', right: '12%', color: '#a855f7', delay: '1s' },
          { bottom: '25%', left: '22%', color: '#f59e0b', delay: '2s' },
          { top: '70%', right: '20%', color: '#38bdf8', delay: '1.5s' },
        ].map((pt, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full animate-pulse"
            style={{
              top: pt.top,
              left: pt.left,
              right: pt.right,
              bottom: pt.bottom,
              backgroundColor: pt.color,
              boxShadow: `0 0 8px ${pt.color}`,
              animationDelay: pt.delay
            }}
          />
        ))}
      </div>

      {/* Interactive Tooltip on Hover */}
      <div 
        className={`absolute bottom-5 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-300 z-30 ${
          internalHover ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'
        }`}
      >
        <div className="px-3.5 py-1 rounded-full bg-dark-900/95 border border-cyan-400/60 backdrop-blur-xl shadow-[0_0_20px_rgba(0,240,255,0.45)] flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-cyan-300 animate-spin" />
          <span className="text-[10px] font-square font-semibold text-cyan-200 tracking-wider uppercase">
            Click to Activate Innovation Core
          </span>
        </div>
      </div>

    </div>
  );
}
