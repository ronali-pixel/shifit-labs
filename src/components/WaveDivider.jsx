import React, { useId } from 'react';

/**
 * Reusable Section Breaker featuring 3 layered white shading waves
 * with organic Bézier curves, soft translucent gradients, and luminous crests.
 *
 * @param {boolean} flip - If true, inverts the wave vertically for bottom-to-top transition
 * @param {string} className - Optional container styling / margin overrides
 */
export default function WaveDivider({ flip = false, className = '' }) {
  const uniqueId = useId().replace(/:/g, '');

  return (
    <div 
      className={`w-full overflow-hidden leading-none relative z-10 pointer-events-none select-none ${
        flip ? 'rotate-180 -mt-1' : '-mb-1'
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 md:h-16 lg:h-20 block"
      >
        <defs>
          {/* Wave 1: Soft Ambient White Shading (Deepest Layer) */}
          <linearGradient id={`wave-shade-1-${uniqueId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Wave 2: Middle Translucent White Shading Layer */}
          <linearGradient id={`wave-shade-2-${uniqueId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Wave 3: Foreground Shading Layer with Brightest Crest */}
          <linearGradient id={`wave-shade-3-${uniqueId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Luminous Horizontal Glow for Front Wave Crest */}
          <linearGradient id={`wave-crest-glow-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="25%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="75%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* ========================================================
            LAYER 1: BACK WAVE (Gentle broad sweep)
            ======================================================== */}
        <path
          d="M0,32 C240,6 480,58 720,24 C960,-10 1200,48 1440,26 L1440,90 L0,90 Z"
          fill={`url(#wave-shade-1-${uniqueId})`}
        />

        {/* ========================================================
            LAYER 2: MIDDLE WAVE (Phase-shifted counter-curve)
            ======================================================== */}
        <path
          d="M0,48 C300,72 580,20 860,54 C1140,82 1320,28 1440,42 L1440,90 L0,90 Z"
          fill={`url(#wave-shade-2-${uniqueId})`}
        />

        {/* ========================================================
            LAYER 3: FRONT WAVE (Crisp leading edge with glowing crest)
            ======================================================== */}
        <path
          d="M0,64 C220,36 460,76 720,46 C980,18 1220,68 1440,54 L1440,90 L0,90 Z"
          fill={`url(#wave-shade-3-${uniqueId})`}
        />

        {/* Glowing Crest Accent Line along front wave */}
        <path
          d="M0,64 C220,36 460,76 720,46 C980,18 1220,68 1440,54"
          fill="none"
          stroke={`url(#wave-crest-glow-${uniqueId})`}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
