import React from 'react';

/**
 * SmokyFoggyDivider
 * Atmospheric, cinematic rolling smoke and cosmic sea fog section breaker.
 * Blends twilight sea and celestial scenes into deep cosmic dark space with
 * multi-harmonic billowing mist, luminescent cyan/violet vapor scatters, and drifting fog.
 */
export default function SmokyFoggyDivider({ flip = false, className = '' }) {
  return (
    <div 
      className={`relative w-full overflow-hidden pointer-events-none select-none z-20 ${className}`}
      style={{
        height: '180px',
        marginTop: flip ? '0' : '-80px',
        marginBottom: flip ? '-80px' : '0',
        transform: flip ? 'rotate(180deg)' : 'none',
      }}
    >
      {/* 1. Deep Atmospheric Gradient Bleed */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, rgba(3, 7, 24, 0.4) 25%, rgba(2, 5, 16, 0.85) 60%, #02040a 100%)',
        }}
      />

      {/* 2. Ambient Luminescent Fog Scatters (Scattering light from neon code rain on the right & twilight purple on left) */}
      <div 
        className="absolute bottom-0 right-10 sm:right-28 w-[380px] sm:w-[550px] h-[160px] rounded-full animate-fog-slow opacity-60"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0, 240, 255, 0.22) 0%, rgba(56, 189, 248, 0.1) 45%, transparent 75%)',
          filter: 'blur(45px)',
        }}
      />
      <div 
        className="absolute bottom-2 left-10 sm:left-32 w-[340px] sm:w-[480px] h-[140px] rounded-full animate-fog-fast opacity-50"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.18) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 75%)',
          filter: 'blur(50px)',
        }}
      />
      <div 
        className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[120px] rounded-full animate-smoke-pulse opacity-70"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(8, 16, 42, 0.95) 0%, rgba(4, 9, 24, 0.7) 50%, transparent 80%)',
          filter: 'blur(35px)',
        }}
      />

      {/* 3. Multi-Harmonic Billowing Fog Silhouette SVG (Layer 1: Deep Back Mist) */}
      <svg 
        className="absolute bottom-0 left-0 w-[120%] h-full -ml-[10%] opacity-75 animate-fog-slow" 
        viewBox="0 0 1440 180" 
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="deepFogGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#04091c" stopOpacity="0" />
            <stop offset="35%" stopColor="#050e2c" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#030718" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#02040a" stopOpacity="1" />
          </linearGradient>
          <filter id="mistBlurBack" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>
        <path 
          d="M0,60 C180,110 320,20 520,75 C720,130 900,40 1100,85 C1280,125 1380,45 1440,70 L1440,180 L0,180 Z" 
          fill="url(#deepFogGrad)"
          filter="url(#mistBlurBack)"
        />
      </svg>

      {/* 4. Layer 2: Mid-Level Rolling Smoke Clouds */}
      <svg 
        className="absolute bottom-0 left-0 w-[125%] h-[90%] -ml-[12%] opacity-85 animate-fog-fast" 
        viewBox="0 0 1440 160" 
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="midFogGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#030617" stopOpacity="0" />
            <stop offset="30%" stopColor="#071233" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#041830" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#02040a" stopOpacity="1" />
          </linearGradient>
          <filter id="mistBlurMid" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
        <path 
          d="M0,80 C150,30 360,110 540,55 C740,0 920,95 1120,40 C1290,-10 1390,75 1440,50 L1440,160 L0,160 Z" 
          fill="url(#midFogGrad)"
          filter="url(#mistBlurMid)"
        />
      </svg>

      {/* 5. Layer 3: Foreground Vapor Pillows & Bioluminescent Whispers */}
      <svg 
        className="absolute bottom-0 left-0 w-full h-[75%] opacity-95" 
        viewBox="0 0 1440 130" 
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="frontFogGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#02040a" stopOpacity="0" />
            <stop offset="40%" stopColor="#02040a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#02040a" stopOpacity="1" />
          </linearGradient>
          <filter id="mistBlurFront" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <path 
          d="M0,50 C220,10 420,70 650,35 C880,0 1080,60 1280,25 C1360,10 1410,40 1440,30 L1440,130 L0,130 Z" 
          fill="url(#frontFogGrad)"
          filter="url(#mistBlurFront)"
        />
      </svg>

      {/* 6. Solid Black Anchor Base to Guarantee Absolute Zero Seam into Next Section */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#02040a]" />
    </div>
  );
}
