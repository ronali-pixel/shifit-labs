import React, { useRef, useEffect } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

/**
 * SHIFIT LABS — Holographic Innovation Core
 * 
 * Inspired by ultra-premium agency aesthetics (Nexora / Snap Tech):
 * - Multi-faceted iridescent crystal monolith with glass refraction gradients
 * - Internal luminescent plasma core
 * - Dual angled holographic telemetry rings
 * - Orbiting satellite crystal shards and photon particles
 * - Butter-smooth GSAP continuous floating animation & mouse-driven 3D parallax
 */
export default function HolographicCore({ mousePos = { x: 0, y: 0 } }) {
  const containerRef = useRef(null);
  const coreRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const shardsRef = useRef(null);
  const particlesRef = useRef(null);
  const glowRef = useRef(null);

  // Continuous floating & ambient breathing animation
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // 1. Core levitation & subtle 3D continuous rotation
      gsap.to(coreRef.current, {
        y: -18,
        duration: 3.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      gsap.to(coreRef.current, {
        rotateY: 10,
        rotateZ: 2.5,
        rotateX: -2,
        duration: 5.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // 2. Glow breathing
      gsap.to(glowRef.current, {
        scale: 1.12,
        opacity: 0.8,
        duration: 3.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // 3. Orbital Ring 1 rotation & tilt
      gsap.to(ring1Ref.current, {
        rotationZ: 360,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });

      // 4. Orbital Ring 2 counter-rotation
      gsap.to(ring2Ref.current, {
        rotationZ: -360,
        duration: 22,
        ease: 'none',
        repeat: -1,
      });

      // 5. Small geometric shapes around the crystal with independent floating movements
      const shards = shardsRef.current?.children;
      if (shards && shards.length >= 4) {
        // Shard 1 (Top-Right): floats upwards with slight clockwise roll
        gsap.to(shards[0], {
          y: -18,
          x: 6,
          rotation: 14,
          duration: 3.4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });

        // Shard 2 (Bottom-Left): floats downwards with counter-clockwise tilt
        gsap.to(shards[1], {
          y: 20,
          x: -8,
          rotation: -16,
          duration: 4.2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.4,
        });

        // Shard 3 (Top-Left): fast subtle bobbing
        gsap.to(shards[2], {
          y: -12,
          x: -5,
          rotation: 10,
          duration: 2.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.2,
        });

        // Shard 4 (Far-Right): lateral drift and gentle pitch
        gsap.to(shards[3], {
          y: 15,
          x: 9,
          rotation: -12,
          duration: 3.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.7,
        });
      }

      // 6. Photon particles twinkle
      const particles = particlesRef.current?.children;
      if (particles) {
        Array.from(particles).forEach((p, idx) => {
          gsap.to(p, {
            opacity: 0.15,
            scale: 0.6,
            duration: 1.8 + (idx % 4) * 0.5,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
            delay: idx * 0.2,
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Mouse Parallax Inertia
  useEffect(() => {
    if (prefersReducedMotion() || !coreRef.current) return;

    gsap.to(coreRef.current, {
      x: mousePos.x * 24,
      y: mousePos.y * 20,
      rotateY: mousePos.x * 12,
      rotateX: -mousePos.y * 12,
      duration: 1.2,
      ease: 'power2.out',
    });

    gsap.to(ring1Ref.current, {
      x: mousePos.x * 14,
      y: mousePos.y * 12,
      duration: 1.4,
      ease: 'power2.out',
    });

    gsap.to(shardsRef.current, {
      x: mousePos.x * 32,
      y: mousePos.y * 26,
      duration: 1.1,
      ease: 'power2.out',
    });
  }, [mousePos]);

  return (
    <div
      ref={containerRef}
      className="relative w-[320px] sm:w-[420px] md:w-[480px] lg:w-[560px] xl:w-[620px] aspect-square flex items-center justify-center select-none pointer-events-none"
      style={{ perspective: '1200px' }}
      aria-hidden="true"
    >
      {/* 1. Deep Volumetric Ambient Glow Behind Core */}
      <div
        ref={glowRef}
        className="absolute w-[80%] h-[80%] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.42) 0%, rgba(168, 85, 247, 0.3) 38%, rgba(2, 4, 10, 0) 70%)',
          filter: 'blur(50px)',
          opacity: 0.65,
        }}
      />

      {/* 2. Concentric Holographic Orbital Rings */}
      <div
        ref={ring1Ref}
        className="absolute w-[92%] h-[92%] rounded-full border border-cyan-400/25 pointer-events-none"
        style={{
          transform: 'rotateX(68deg) rotateY(-18deg)',
          boxShadow: '0 0 25px rgba(0, 240, 255, 0.18), inset 0 0 25px rgba(0, 240, 255, 0.12)',
        }}
      >
        {/* Ring Node Marker */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#00f0ff]" />
        <div className="absolute bottom-0 left-1/4 w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a855f7]" />
      </div>

      <div
        ref={ring2Ref}
        className="absolute w-[76%] h-[76%] rounded-full border border-violet-500/20 pointer-events-none"
        style={{
          transform: 'rotateX(62deg) rotateY(24deg)',
          borderStyle: 'dashed',
          borderColor: 'rgba(168, 85, 247, 0.3)',
        }}
      >
        <div className="absolute right-0 top-1/3 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
      </div>

      {/* 3. The Central Prismatic Crystal Monolith (SVG Faceted Geometry) */}
      <div
        ref={coreRef}
        className="relative z-10 w-[68%] h-[68%] flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <svg
          viewBox="0 0 400 480"
          className="w-full h-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)] drop-shadow-[0_0_45px_rgba(59,130,246,0.45)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Prism Facet Gradients matching Nexora / Hatom chromatic brilliance */}
            <linearGradient id="facetPrimary" x1="50" y1="20" x2="350" y2="460" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.88" />
              <stop offset="70%" stopColor="#1e1b4b" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="facetHighlight" x1="160" y1="40" x2="280" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="20%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="55%" stopColor="#a855f7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.9" />
            </linearGradient>

            <linearGradient id="facetRefraction" x1="280" y1="80" x2="120" y2="440" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.75" />
              <stop offset="30%" stopColor="#6366f1" stopOpacity="0.65" />
              <stop offset="65%" stopColor="#0284c7" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="facetWarmGleam" x1="200" y1="120" x2="320" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f472b6" stopOpacity="0.5" />
              <stop offset="45%" stopColor="#fb923c" stopOpacity="0.3" />
              <stop offset="85%" stopColor="#7c3aed" stopOpacity="0.75" />
            </linearGradient>

            <radialGradient id="plasmaCore" cx="50%" cy="48%" r="48%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="25%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>

            <filter id="monolithGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Internal Plasma Glow Sphere */}
          <circle cx="200" cy="235" r="95" fill="url(#plasmaCore)" />

          {/* Facet 1: Top Apex Pyramid Face */}
          <polygon
            points="200,24 285,148 115,148"
            fill="url(#facetHighlight)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.2"
          />

          {/* Facet 2: Left Mid Angular Diamond */}
          <polygon
            points="115,148 200,24 64,238"
            fill="url(#facetPrimary)"
            stroke="rgba(96,165,250,0.5)"
            strokeWidth="1"
          />

          {/* Facet 3: Central Dominant Monolith Crystal Prism */}
          <polygon
            points="115,148 285,148 248,348 152,348"
            fill="url(#facetRefraction)"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1.5"
            filter="url(#monolithGlow)"
          />

          {/* Facet 4: Right Specular Prism Slope */}
          <polygon
            points="285,148 200,24 336,238"
            fill="url(#facetWarmGleam)"
            stroke="rgba(216,180,254,0.6)"
            strokeWidth="1.2"
          />

          {/* Facet 5: Bottom Left Triangular Keel */}
          <polygon
            points="64,238 152,348 200,456"
            fill="url(#facetPrimary)"
            stroke="rgba(56,189,248,0.4)"
            strokeWidth="1"
          />

          {/* Facet 6: Bottom Right Crystal Spine */}
          <polygon
            points="336,238 248,348 200,456"
            fill="url(#facetHighlight)"
            stroke="rgba(192,132,252,0.5)"
            strokeWidth="1.2"
          />

          {/* Facet 7: Center-Bottom Keel Inversion */}
          <polygon
            points="152,348 248,348 200,456"
            fill="url(#facetPrimary)"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1.4"
          />

          {/* Specular Ridge Highlights (The fine laser-sharp edges of Nexora crystal) */}
          <line x1="200" y1="24" x2="200" y2="456" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="115" y1="148" x2="285" y2="148" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          <line x1="64" y1="238" x2="336" y2="238" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" strokeDasharray="3 3" />

          {/* Supernova Specular Flare Node */}
          <circle cx="200" cy="148" r="4" fill="#ffffff" filter="drop-shadow(0 0 8px #00f0ff)" />
          <circle cx="285" cy="148" r="2.5" fill="#ffffff" filter="drop-shadow(0 0 6px #c084fc)" />
        </svg>
      </div>

      {/* 4. Satellite Floating Crystal Shards (Orbiting fragments at depths) */}
      <div ref={shardsRef} className="absolute inset-0 pointer-events-none">
        {/* Shard 1: Top-Right levitating fragment */}
        <div className="absolute top-[8%] right-[10%] w-10 sm:w-14 h-16 sm:h-20 opacity-85">
          <svg viewBox="0 0 60 90" className="w-full h-full filter drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            <polygon points="30,4 54,42 30,86 6,42" fill="url(#facetHighlight)" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
          </svg>
        </div>

        {/* Shard 2: Bottom-Left angled fragment */}
        <div className="absolute bottom-[14%] left-[6%] w-12 sm:w-16 h-14 sm:h-18 opacity-75">
          <svg viewBox="0 0 70 80" className="w-full h-full filter drop-shadow-[0_0_12px_rgba(168,85,247,0.45)]">
            <polygon points="35,6 64,48 35,74 6,36" fill="url(#facetRefraction)" stroke="rgba(192,132,252,0.4)" strokeWidth="1" />
          </svg>
        </div>

        {/* Shard 3: Top-Left micro sliver */}
        <div className="absolute top-[22%] left-[12%] w-6 sm:w-8 h-10 sm:h-14 opacity-70">
          <svg viewBox="0 0 40 70" className="w-full h-full">
            <polygon points="20,2 36,35 20,68 4,35" fill="url(#facetHighlight)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
          </svg>
        </div>

        {/* Shard 4: Far-Right tiny crystal */}
        <div className="absolute bottom-[28%] right-[4%] w-8 sm:w-10 h-12 sm:h-16 opacity-80">
          <svg viewBox="0 0 45 75" className="w-full h-full">
            <polygon points="22,4 40,38 22,70 4,38" fill="url(#facetWarmGleam)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
          </svg>
        </div>
      </div>

      {/* 5. Stardust Photon Particle Field */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        <span className="absolute top-[18%] left-[28%] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#00f0ff]" />
        <span className="absolute top-[32%] right-[22%] w-2 h-2 rounded-full bg-violet-300 shadow-[0_0_10px_#a855f7]" />
        <span className="absolute bottom-[24%] left-[34%] w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
        <span className="absolute bottom-[38%] right-[18%] w-1 h-1 rounded-full bg-cyan-200 shadow-[0_0_6px_#00f0ff]" />
        <span className="absolute top-[48%] left-[8%] w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#c084fc]" />
        <span className="absolute top-[72%] right-[32%] w-2 h-2 rounded-full bg-blue-300 shadow-[0_0_10px_#38bdf8]" />
      </div>
    </div>
  );
}
