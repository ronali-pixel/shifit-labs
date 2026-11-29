import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Layers, Shield, Sparkles } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap';
import Hero3DCanvas from './Hero3DCanvas';
import FlyingHeroRobot from './FlyingHeroRobot';

export default function CinematicHeroSection({ onOpenShowreel }) {
  const sectionRef = useRef(null);
  const heroContentRef = useRef(null);
  const orbContainerRef = useRef(null);
  const horizonArcRef = useRef(null);
  const bgTextRef = useRef(null);
  const eyebrowRef = useRef(null);
  const taglineRef = useRef(null);
  const descRef = useRef(null);
  const ctaGroupRef = useRef(null);
  const primaryBtnRef = useRef(null);
  const secondaryBtnRef = useRef(null);
  const bottomBarRef = useRef(null);

  // Mouse coordinate state for smooth parallax
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // GSAP Entrance Timeline & Scroll-Based Handoff
  useGSAP(
    () => {
      const isReduced = prefersReducedMotion();

      if (isReduced) {
        gsap.set(
          [
            horizonArcRef.current,
            '.char-shifit',
            '.labs-badge',
            orbContainerRef.current,
            eyebrowRef.current,
            taglineRef.current,
            descRef.current,
            ctaGroupRef.current,
            bottomBarRef.current,
          ],
          { opacity: 1, scale: 1, y: 0, filter: 'none' }
        );
        return;
      }

      // Initial state setup to prevent flashes
      gsap.set(horizonArcRef.current, { opacity: 0, scaleX: 0.7, y: -30, filter: 'blur(15px)' });
      gsap.set(orbContainerRef.current, { opacity: 0, y: 35, filter: 'blur(15px)' });
      gsap.set(eyebrowRef.current, { opacity: 0, y: -20, filter: 'blur(6px)' });
      gsap.set(taglineRef.current, { opacity: 0, y: 30, filter: 'blur(8px)' });
      gsap.set(descRef.current, { opacity: 0, y: 20 });
      gsap.set(ctaGroupRef.current, { opacity: 0, y: 20 });
      gsap.set(bottomBarRef.current, { opacity: 0, y: 20 });

      // Master Entrance Timeline triggered when scrolled into view
      const masterTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
      window.__heroTl = masterTl;

      // 1. Horizon Arc Ignites
      masterTl.to(horizonArcRef.current, {
        opacity: 1,
        scaleX: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.0,
        ease: 'power4.out',
      });

      // 2. Central 3D Orb Materializes
      masterTl.to(
        orbContainerRef.current,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'power3.out',
        },
        '-=0.8'
      );

      // 3. Clear, Luminous Character-by-Character Reveal of SHIFIT
      masterTl.from(
        '.char-shifit',
        {
          opacity: 0,
          y: 28,
          scale: 0.94,
          duration: 0.45,
          stagger: 0.03,
          ease: 'power3.out',
        },
        '-=0.8'
      );

      // 3.5. Sleek Reveal for LABS Badge in the bottom right corner
      masterTl.from(
        '.labs-badge',
        {
          opacity: 0,
          y: 12,
          scale: 0.85,
          duration: 0.5,
          ease: 'power3.out',
        },
        '-=0.5'
      );

      // 4. Eyebrow Badge Slides in
      masterTl.to(
        eyebrowRef.current,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.6,
        },
        '-=0.6'
      );

      // 5. Tagline Reveals Sequentially
      masterTl.to(
        taglineRef.current,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.65,
          ease: 'power3.out',
        },
        '-=0.4'
      );

      // 6. Narrative Description
      masterTl.to(
        descRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        '-=0.3'
      );

      // 7. Centered Action Buttons
      masterTl.to(
        ctaGroupRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        '-=0.25'
      );

      // 8. Bottom Telemetry Bar
      masterTl.to(
        bottomBarRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        '-=0.2'
      );
    },
    { scope: sectionRef }
  );

  // Mouse Move Parallax Handler
  const handleMouseMove = (e) => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Button Hover & Dynamic Glow Animations
  const handlePrimaryHoverEnter = () => {
    if (prefersReducedMotion() || !primaryBtnRef.current) return;
    gsap.to(primaryBtnRef.current, {
      scale: 1.05,
      boxShadow: '0 0 35px rgba(168, 85, 247, 0.75), 0 0 70px rgba(59, 130, 246, 0.55)',
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handlePrimaryHoverLeave = () => {
    if (prefersReducedMotion() || !primaryBtnRef.current) return;
    gsap.to(primaryBtnRef.current, {
      scale: 1,
      boxShadow: '0 0 25px rgba(168, 85, 247, 0.5)',
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleSecondaryHoverEnter = () => {
    if (prefersReducedMotion() || !secondaryBtnRef.current) return;
    gsap.to(secondaryBtnRef.current, {
      scale: 1.05,
      borderColor: 'rgba(0, 240, 255, 0.75)',
      boxShadow: '0 0 25px rgba(0, 240, 255, 0.4), inset 0 0 15px rgba(0, 240, 255, 0.1)',
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleSecondaryHoverLeave = () => {
    if (prefersReducedMotion() || !secondaryBtnRef.current) return;
    gsap.to(secondaryBtnRef.current, {
      scale: 1,
      borderColor: 'rgba(255, 255, 255, 0.2)',
      boxShadow: '0 0 0px rgba(0, 240, 255, 0)',
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[92vh] bg-[#02040a] flex flex-col justify-between items-center overflow-x-clip select-none border-b border-white/[0.06]"
      aria-label="SHIFIT LABS Innovation Experience"
    >
      {/* ========================================================
          1. SNAP TECH AMBIENT ATMOSPHERE & GLOWING HORIZON ARC
          ======================================================== */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Glowing Horizon Arc (Matching Snap Tech Image 2) */}
        <div
          ref={horizonArcRef}
          className="absolute top-[4%] sm:top-[6%] left-1/2 -translate-x-1/2 w-[90vw] max-w-[1300px] h-[300px] pointer-events-none opacity-85 will-change-transform"
        >
          {/* Intense Upper Rim Laser Arc */}
          <div
            className="w-full h-full rounded-[100%] border-t-[3px] border-violet-400"
            style={{
              boxShadow: '0 -15px 45px rgba(168, 85, 247, 0.8), 0 -35px 90px rgba(139, 92, 246, 0.5), inset 0 10px 40px rgba(0, 240, 255, 0.25)',
            }}
          />
        </div>

        {/* Deep Volumetric Ambient Glow Beneath Arc */}
        <div
          className="absolute top-[16%] left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] h-[500px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.22) 0%, rgba(59, 130, 246, 0.14) 45%, rgba(2, 4, 10, 0) 75%)',
            filter: 'blur(75px)',
          }}
        />

        {/* Floating Cosmic Star Sparks */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => {
            const top = (i * 17 + 8) % 92;
            const left = (i * 23 + 5) % 94;
            const size = i % 4 === 0 ? 3.5 : i % 2 === 0 ? 2.5 : 1.5;
            const isCyan = i % 3 !== 0;
            return (
              <div
                key={i}
                className="absolute rounded-full animate-pulse"
                style={{
                  top: `${top}%`,
                  left: `${left}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: isCyan ? '#00f0ff' : '#c084fc',
                  boxShadow: `0 0 ${size * 4}px ${isCyan ? '#00f0ff' : '#e879f9'}`,
                  animationDuration: `${2.2 + (i % 4) * 0.7}s`,
                  animationDelay: `${(i * 0.35) % 3}s`,
                  opacity: 0.85,
                }}
              />
            );
          })}
        </div>

        {/* Ambient Bottom Corner Light */}
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(0, 240, 255, 0.08) 0%, rgba(2, 4, 10, 0) 70%)',
            filter: 'blur(80px)',
          }}
        />

        {/* Subtle Cyber Grid */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px)`,
            backgroundSize: '90px 90px',
          }}
        />
      </div>

      {/* ========================================================
          1.8. FLYING TINY FAIRY ROBOT PATROLLING THE HERO
          ======================================================== */}
      <FlyingHeroRobot mousePos={mousePos} />

      {/* ========================================================
          2. MAIN CENTERED HERO STAGE
          ======================================================== */}
      <div
        ref={heroContentRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-4 pb-3 w-full flex-1 flex flex-col items-center justify-center text-center"
      >
        {/* 2.1. Top Eyebrow Badge Pill */}
        <div
          ref={eyebrowRef}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900/90 border border-violet-400/50 backdrop-blur-xl mb-1 shadow-lg shadow-violet-950/50"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff] animate-ping" />
          <span className="text-[10px] sm:text-[11px] font-square font-bold tracking-wider text-cyan-200 uppercase">
            INNOVATION LABORATORY
          </span>
          <span className="text-slate-500 font-light">•</span>
          <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-wide text-violet-300 uppercase">
            NEXT-GEN SOFTWARE
          </span>
        </div>

        {/* 2.2. Center Visual Container: Giant Backdrop Typography + Real 3D Three.js Orb */}
        <div className="relative w-full max-w-7xl xl:max-w-[1400px] h-[260px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px] flex items-center justify-center select-none my-0.5">
          
          {/* Volumetric White Light Halo Radiating Behind Letters */}
          <div
            className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-50 z-0"
            style={{
              background: 'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.08) 55%, transparent 80%)',
              filter: 'blur(50px)',
            }}
          />

          {/* Giant Centered Background Typography: S H I [ORB] F I T (Snap Tech Reference Style) */}
          <div
            ref={bgTextRef}
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none px-1 sm:px-3 lg:px-4"
            style={{
              zIndex: 15,
              transform: `translate3d(${mousePos.x * -16}px, ${mousePos.y * -12}px, 0)`,
              transition: 'transform 0.4s ease-out',
            }}
          >
            {/* Left Trio: S - H - I (Much Bigger, Crystal Glass with Pure White Light Rim) */}
            <div className="flex items-center justify-end gap-1 sm:gap-2 md:gap-2.5 lg:gap-3 flex-1">
              {['S', 'H', 'I'].map((char, index) => (
                <span
                  key={index}
                  className="char-shifit inline-block will-change-transform font-square font-black text-[15.5vw] sm:text-[13.5vw] md:text-[11.5vw] lg:text-[10.2rem] xl:text-[12.2rem] tracking-tight leading-none uppercase select-none relative"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 1.0) 0%, rgba(255, 255, 255, 0.65) 28%, rgba(255, 255, 255, 0.18) 50%, rgba(220, 245, 255, 0.48) 75%, rgba(255, 255, 255, 0.92) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    WebkitTextStroke: '2.5px #ffffff',
                    filter: 'drop-shadow(0 0 16px #ffffff) drop-shadow(0 0 35px #ffffff) drop-shadow(0 0 70px rgba(255, 255, 255, 0.85)) drop-shadow(0 8px 30px rgba(0, 0, 0, 0.95))',
                  }}
                >
                  {char}
                </span>
              ))}
            </div>

            {/* Dedicated Stage Gap for 3D Core - Perfectly calibrated so letters hug the core without colliding */}
            <div className="w-[160px] sm:w-[195px] md:w-[235px] lg:w-[275px] xl:w-[310px] flex-shrink-0 pointer-events-none" />

            {/* Right Trio: F - I - T (Much Bigger, Crystal Glass with Pure White Light Rim) */}
            <div className="flex items-center justify-start flex-1">
              <div className="relative inline-flex items-center gap-1 sm:gap-2 md:gap-2.5 lg:gap-3">
                {['F', 'I', 'T'].map((char, index) => (
                  <span
                    key={index + 3}
                    className="char-shifit inline-block will-change-transform font-square font-black text-[15.5vw] sm:text-[13.5vw] md:text-[11.5vw] lg:text-[10.2rem] xl:text-[12.2rem] tracking-tight leading-none uppercase select-none relative"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255, 255, 255, 1.0) 0%, rgba(255, 255, 255, 0.65) 28%, rgba(255, 255, 255, 0.18) 50%, rgba(220, 245, 255, 0.48) 75%, rgba(255, 255, 255, 0.92) 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      WebkitTextStroke: '2.5px #ffffff',
                      filter: 'drop-shadow(0 0 16px #ffffff) drop-shadow(0 0 35px #ffffff) drop-shadow(0 0 70px rgba(255, 255, 255, 0.85)) drop-shadow(0 8px 30px rgba(0, 0, 0, 0.95))',
                    }}
                  >
                    {char}
                  </span>
                ))}

                {/* "LABS" a bit bigger, identical crystal-glass white-light styling to SHIFIT */}
                <div 
                  className="labs-badge absolute right-0 sm:right-1 md:right-1.5 -bottom-5 sm:-bottom-6 md:-bottom-7 lg:-bottom-9 xl:-bottom-10 z-20 flex items-center gap-1 sm:gap-1.5 md:gap-2 select-none pointer-events-none"
                >
                  {['L', 'A', 'B', 'S'].map((char, index) => (
                    <span
                      key={index}
                      className="inline-block font-square font-black text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl tracking-tight leading-none uppercase select-none relative"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255, 255, 255, 1.0) 0%, rgba(255, 255, 255, 0.65) 28%, rgba(255, 255, 255, 0.18) 50%, rgba(220, 245, 255, 0.48) 75%, rgba(255, 255, 255, 0.92) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        WebkitTextStroke: '1.4px #ffffff',
                        filter: 'drop-shadow(0 0 10px #ffffff) drop-shadow(0 0 20px #ffffff) drop-shadow(0 0 40px rgba(255, 255, 255, 0.85)) drop-shadow(0 4px 16px rgba(0, 0, 0, 0.95))',
                      }}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating Cybernetic Telemetry Markers (Snap Tech Style) */}
          <div className="hidden md:block absolute top-[4%] right-[3%] lg:right-[5%] text-left pointer-events-none z-20">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-[9px] font-square font-semibold tracking-wider text-cyan-300">
                INTELLIGENT // SYSTEMS
              </span>
            </div>
            <div className="text-[9px] font-sans text-slate-400 tracking-wide font-medium">
              Adaptive Architecture v4.8
            </div>
            <div className="w-20 h-px bg-gradient-to-r from-cyan-400/70 to-transparent mt-0.5" />
          </div>

          <div className="hidden md:block absolute bottom-[4%] left-[3%] lg:left-[5%] text-left pointer-events-none z-20">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-[9px] font-square font-semibold tracking-wider text-violet-300">
                INNOVATION // CORE
              </span>
            </div>
            <div className="text-[9px] font-sans text-slate-400 tracking-wide font-medium">
              Real-time 3D Engine
            </div>
            <div className="w-18 h-px bg-gradient-to-r from-violet-400/70 to-transparent mt-0.5" />
          </div>

          {/* REAL THREE.JS 3D CANVAS: Iridescent Orb, 3D Orbiting Shards, & Star Dust */}
          <div
            ref={orbContainerRef}
            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          >
            <div className="w-[320px] sm:w-[380px] md:w-[440px] lg:w-[500px] xl:w-[540px] h-full relative">
              <Hero3DCanvas mousePos={mousePos} />
            </div>
          </div>

        </div>

        {/* 2.3. Tagline: Technology That Moves You Forward */}
        <div ref={taglineRef} className="mt-2 max-w-2xl z-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-semibold text-white tracking-tight leading-snug drop-shadow-[0_2px_20px_rgba(255,255,255,0.3)]">
            Technology That{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent font-bold drop-shadow-[0_0_25px_rgba(0,240,255,0.4)]">
              Moves You Forward.
            </span>
          </h2>
        </div>

        {/* 2.4. Narrative Description with Clean Spacing */}
        <div ref={descRef} className="mt-2 mb-6 max-w-lg z-20">
          <p className="text-xs sm:text-sm md:text-base text-slate-200 font-sans font-normal leading-relaxed">
            We engineer high-performance software systems, intelligent digital architectures, and transformative product interfaces.
          </p>
        </div>

        {/* 2.5. Centered Action Buttons (Snap Tech Reference Style) */}
        <div ref={ctaGroupRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto z-20 mb-3">
          {/* Primary: Explore Our Services */}
          <Link
            ref={primaryBtnRef}
            to="/services"
            onMouseEnter={handlePrimaryHoverEnter}
            onMouseLeave={handlePrimaryHoverLeave}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-square font-bold tracking-wider text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 border border-violet-400/50 shadow-[0_0_30px_rgba(168,85,247,0.65)] hover:shadow-[0_0_45px_rgba(168,85,247,0.9)] transition-all overflow-hidden text-center cursor-pointer"
          >
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
            <span className="relative z-10 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">EXPLORE OUR SERVICES</span>
            <ArrowRight className="relative z-10 w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>

          {/* Secondary: Start a Project */}
          <Link
            ref={secondaryBtnRef}
            to="/quote"
            onMouseEnter={handleSecondaryHoverEnter}
            onMouseLeave={handleSecondaryHoverLeave}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-square font-semibold tracking-wider text-white bg-slate-900/90 hover:bg-slate-800 border border-white/25 hover:border-cyan-400/70 backdrop-blur-md shadow-lg shadow-black/70 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all text-center cursor-pointer"
          >
            <span>START A PROJECT</span>
          </Link>
        </div>

      </div>

      {/* ========================================================
          3. HERO BOTTOM TELEMETRY BAR
          ======================================================== */}
      <div
        ref={bottomBarRef}
        className="relative z-20 w-full border-t border-white/[0.08] bg-slate-950/60 backdrop-blur-xl py-3.5 sm:py-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Capabilities Pillars */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 sm:gap-10 text-xs sm:text-sm font-sans text-slate-300">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Software Engineering</span>
            </div>
            <div className="hidden sm:block text-slate-700">•</div>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-violet-400" />
              <span>Web Development</span>
            </div>
            <div className="hidden sm:block text-slate-700">•</div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              <span>UI/UX & Product Design</span>
            </div>
          </div>

          {/* Telemetry Status */}
          <div className="flex items-center gap-4 text-slate-400 text-xs font-square tracking-wider uppercase">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              SYSTEM ACTIVE // THREE.JS 3D CORE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
