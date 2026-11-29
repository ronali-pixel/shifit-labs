import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Play, 
  X, 
  Volume2, 
  VolumeX, 
  Code2, 
  Globe, 
  Layout, 
  Palette, 
  Gem, 
  Megaphone, 
  PlaySquare, 
  Cpu, 
  Server, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ShieldCheck,
  Zap,
  Check
} from 'lucide-react';
import CtaBanner from '../components/CtaBanner';
const CinematicHeroSection = React.lazy(() => import('../components/new_hero/CinematicHeroSection'));
import WaveDivider from '../components/WaveDivider';
import CyberFaqSection from '../components/CyberFaqSection';
import ProcessStorySection from '../components/story/ProcessStorySection';
import CosmicServicesSection from '../components/services/CosmicServicesSection';
import FloatingPartnerLogosSection from '../components/FloatingPartnerLogosSection';

// Category icon component map
const categoryIcons = {
  'software-development': Code2,
  'web-development': Globe,
  'ui-ux-design': Layout,
  'graphic-design': Palette,
  'branding': Gem,
  'digital-marketing': Megaphone,
  'video-motion': PlaySquare,
  'ai-automation': Cpu,
  'it-consulting': Server,
};

export default function HomePage() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ x: x * 15, y: -y * 15 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMouseTilt({ x: 0, y: 0 });
  };

  return (
    <div className="relative bg-dark-950 overflow-x-clip">
      
      {/* ========================================================
          1. EXACT HERO SECTION WITH INTERACTIVE 3D ANIMATION & SQUARE TYPOGRAPHY
          ======================================================== */}
      <section 
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="relative min-h-[92vh] lg:min-h-[96vh] flex flex-col justify-between overflow-hidden border-b border-white/[0.06]"
      >
        
        {/* Fullscreen Video Background with Centered 3D 'S' Portal */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover object-center filter brightness-100 contrast-105"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>

          {/* Soft vignettes that preserve full visibility of the central glowing 'S' pedestal */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-dark-950/40"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-dark-950/80 via-transparent to-dark-950/50"></div>
        </div>

        {/* Hero Main Content (Left Column - Matching User's Reference Exact Structure) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12 w-full flex-1 flex items-center">
          <div className="flex flex-col items-start text-left z-20 max-w-xl lg:max-w-2xl">
            
            {/* 1. Eyebrow Badge Pill with Gradient Border & Glowing Endbars */}
            <div className="inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-1.5 rounded-full eyebrow-tech-pill mb-6 sm:mb-7 shadow-lg shadow-blue-950/40 max-w-full">
              <span className="w-3 sm:w-4 h-[2px] rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff] shrink-0"></span>
              <span className="text-[9px] sm:text-[11px] font-orbitron font-semibold tracking-wider text-slate-200 uppercase flex flex-wrap items-center gap-1.5 sm:gap-3">
                <span>SOFTWARE DEVELOPMENT</span>
                <span className="text-slate-600 font-light">|</span>
                <span>UI/UX DESIGN</span>
                <span className="text-slate-600 font-light">|</span>
                <span>DIGITAL INNOVATION</span>
              </span>
              <span className="w-3 sm:w-4 h-[2px] rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7] shrink-0"></span>
            </div>

            {/* 2. Main Brand Title: SHIFIT LABS (Upgraded Modern Geometric Font with 3D Glass Letters & Lens Flares) */}
            <div className="relative mb-5 sm:mb-6 select-none flex flex-col items-start">
              {/* Line 1: SHIFIT (Frosted Crystal Glass) */}
              <h1 className="text-5xl sm:text-7xl lg:text-[5.6rem] font-chakra italic font-black tracking-wider leading-[0.95] uppercase glass-shifit-text relative block">
                SHIFIT
              </h1>

              {/* Line 2: LABS (Prismatic Chromatic Glass with Lens Flare Sparks - on another line below SHIFIT) */}
              <div className="relative block mt-1 sm:mt-2">
                <span className="text-5xl sm:text-7xl lg:text-[5.6rem] font-chakra italic font-black tracking-wider leading-[0.95] uppercase glass-labs-text inline-block">
                  LABS
                </span>

                {/* Horizontal Lens Flare Sparks on LABS (matching reference) */}
                <div className="absolute top-[35%] right-2 sm:right-6 pointer-events-none flex items-center justify-center">
                  <div className="w-20 sm:w-32 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_12px_#00f0ff]"></div>
                  <div className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#00f0ff] animate-ping"></div>
                </div>
                <div className="absolute bottom-[25%] left-1/4 pointer-events-none flex items-center justify-center">
                  <div className="w-14 sm:w-16 h-[1.5px] bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_10px_#3b82f6]"></div>
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-cyan-200 shadow-[0_0_8px_#00f0ff]"></div>
                </div>
              </div>
            </div>

            {/* 3. Sub-headline: Transforming Ideas into Real-World Digital Solutions. */}
            <div className="mb-5 sm:mb-6">
              <h2 className="text-lg sm:text-2xl lg:text-[1.85rem] font-sans italic font-normal text-white leading-tight">
                Transforming Ideas into <br className="hidden sm:inline" />
                <span className="gradient-solutions-text font-medium relative inline-block mt-0.5">
                  Real-World Digital Solutions.
                  {/* Curved Violet Swoosh Underline */}
                  <svg className="w-full h-2 sm:h-3 text-purple-400/90 mt-0.5 block" viewBox="0 0 320 12" fill="none">
                    <path d="M2 3C90 11 230 11 318 3" stroke="url(#swooshGrad)" strokeWidth="2.5" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="swooshGrad" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#00d2ff" />
                        <stop offset="0.5" stopColor="#a855f7" />
                        <stop offset="1" stopColor="#d946ef" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h2>
            </div>

            {/* 4. Description with Vertical Blue Line on Left */}
            <div className="border-l-2 border-blue-500/90 pl-3.5 sm:pl-4 py-1 mb-6 sm:mb-8 max-w-lg">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                We design, develop and deliver technology experiences that solve real problems, build strong brands and drive lasting growth.
              </p>
            </div>

            {/* 5. Action Buttons (Matching User's Reference Exact Colors & Style) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              {/* Start a Project (Cyan to Violet Gradient Pill with Glowing Shadow) */}
              <Link
                to="/quote"
                className="btn-shimmer inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-[#0080ff] via-[#3b82f6] to-[#9333ea] hover:from-[#006fe6] hover:to-[#7e22ce] shadow-[0_0_25px_rgba(59,130,246,0.65)] hover:shadow-[0_0_35px_rgba(147,51,234,0.85)] transition-all transform hover:scale-105 active:scale-95 text-center"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              {/* Watch Showreel (Dark Glass Pill with Subtle Gradient Border) */}
              <button
                type="button"
                onClick={() => setShowreelOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-dark-900/70 hover:bg-dark-900/90 border border-white/20 hover:border-purple-500/50 backdrop-blur-md shadow-lg transition-all transform hover:scale-105 active:scale-95 cursor-pointer text-center"
              >
                <div className="w-4 h-4 rounded-full flex items-center justify-center text-white">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Watch Showreel</span>
              </button>
            </div>

            {/* Mobile-Only Robotic Girl Showcase (Cleanly positioned below buttons without overlay collision) */}
            <div className="md:hidden mt-8 w-full flex justify-center">
              <div className="relative w-[210px] sm:w-[250px] animate-cyborg-float select-none">
                <div className="absolute top-4 left-0 z-30 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-dark-900/90 border border-cyan-400/35 backdrop-blur-xl shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                  <span className="text-[9px] font-square font-semibold text-cyan-300">
                    AI_SYNAPSE // v9.4
                  </span>
                </div>
                <img
                  src="/robotic_girl.webp"
                  alt="SHIFIT LABS Autonomous AI Cyborg"
                  loading="eager"
                  decoding="async"
                  width="250"
                  height="250"
                  className="w-full h-auto object-contain block filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] drop-shadow-[0_0_25px_rgba(0,210,255,0.4)]"
                />
                <div 
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[200px] h-[50px] pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse, rgba(0, 240, 255, 0.45) 0%, rgba(139, 92, 246, 0.25) 50%, transparent 80%)',
                    filter: 'blur(20px)',
                  }}
                ></div>
              </div>
            </div>

          </div>
        </div>

        {/* Desktop Robotic Girl Positioned in the Far Right Corner (Hidden on mobile to eliminate overlap) */}
        <div className="hidden md:flex absolute right-0 sm:right-2 lg:right-4 bottom-8 sm:bottom-12 lg:bottom-14 z-20 pointer-events-auto items-end justify-end select-none">
          <div 
            className="relative w-[360px] md:w-[430px] lg:w-[490px] xl:w-[550px] 2xl:w-[600px] group cursor-pointer"
            style={{
              perspective: '1200px',
            }}
          >
            {/* Floating Robotic Girl Container with Mouse Parallax & Levitation */}
            <div 
              className={`transition-all duration-300 ease-out relative ${!isHovered ? 'animate-cyborg-float' : ''}`}
              style={{
                transform: isHovered 
                  ? `perspective(1200px) rotateY(${mouseTilt.x * 0.7}deg) rotateX(${mouseTilt.y * 0.5}deg) translateY(-8px) scale(1.02)`
                  : undefined,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Floating Cybernetic Telemetry Badge */}
              <div className="absolute top-6 -left-2 sm:-left-4 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-900/90 border border-cyan-400/35 backdrop-blur-xl shadow-xl shadow-black/80">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                <span className="text-[10px] font-square font-semibold text-cyan-300 tracking-wider">
                  AI_SYNAPSE // v9.4
                </span>
              </div>

              {/* High-Tech Scanning Beam running over the character */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl z-20">
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent absolute shadow-[0_0_15px_#00f0ff] animate-cyber-scan"></div>
              </div>

              {/* Cutout Robotic Girl Image anchored to right corner */}
              <img
                src="/robotic_girl.webp"
                alt="SHIFIT LABS Autonomous AI Cyborg"
                loading="eager"
                decoding="async"
                width="600"
                height="600"
                className="w-full h-auto object-contain block filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.95)] drop-shadow-[0_0_35px_rgba(0,210,255,0.4)] transition-all duration-500 group-hover:drop-shadow-[0_0_55px_rgba(0,210,255,0.7)] group-hover:scale-[1.01]"
              />
            </div>

            {/* Pulsing Cybernetic Cyan & Violet Energy Aura Underneath */}
            <div 
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-[270px] h-[75px] pointer-events-none animate-cyborg-aura"
              style={{
                background: 'radial-gradient(ellipse, rgba(0, 240, 255, 0.45) 0%, rgba(139, 92, 246, 0.25) 50%, transparent 80%)',
                filter: 'blur(28px)',
              }}
            ></div>
          </div>
        </div>

        {/* ========================================================
            HERO BOTTOM BAR: VERIFIED STATS & TRUSTED BRANDS
            ======================================================== */}
        <div className="relative z-20 w-full border-t border-white/[0.1] bg-dark-950/80 backdrop-blur-2xl py-4 sm:py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left Metrics */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-8 sm:gap-12">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-square font-bold text-lg text-white leading-tight">100+</div>
                  <div className="text-xs text-slate-400">Projects Delivered</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-square font-bold text-lg text-white leading-tight">50+</div>
                  <div className="text-xs text-slate-400">Happy Clients</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-square font-bold text-lg text-white leading-tight">5+</div>
                  <div className="text-xs text-slate-400">Years of Innovation</div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-10 bg-white/[0.1]"></div>

            {/* Right: Partner Brands & Audio Control */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-center sm:text-left">
              <span className="text-[10px] font-square font-semibold tracking-widest uppercase text-slate-400">
                TRUSTED BY FORWARD-THINKING COMPANIES
              </span>
              <img
                src="/trusted_brands.webp"
                alt="Stripe, Slack, Notion, Vercel, Figma"
                loading="lazy"
                decoding="async"
                width="280"
                height="24"
                className="h-6 w-auto object-contain filter brightness-110 mx-auto sm:mx-0 opacity-80 hover:opacity-100 transition-opacity"
              />
              <button
                onClick={toggleSound}
                className="w-8 h-8 rounded-full bg-dark-900/90 hover:bg-dark-800 border border-white/15 hover:border-white/35 text-slate-300 hover:text-white flex items-center justify-center backdrop-blur-md shadow-md transition-all cursor-pointer self-center"
                title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
              </button>
            </div>

          </div>
        </div>

      </section>

      {/* ========================================================
          2. THE COSMIC ORRERY SERVICES UNIVERSE (INTERCONNECTED ORBITING PLANETS)
          ======================================================== */}
      <CosmicServicesSection />

      {/* SECTION BREAKER 3: 3-LAYER WHITE SHADING WAVES */}
      <WaveDivider />

      {/* ========================================================
          2.5. FLOATING PARTNER COMPANIES & ENTERPRISE ALLIANCES STREAM
          ======================================================== */}
      <FloatingPartnerLogosSection />

      {/* SECTION BREAKER 3B: 3-LAYER WHITE SHADING WAVES */}
      <WaveDivider flip={true} />

      {/* ========================================================
          3. CINEMATIC SCROLL-DRIVEN JOURNEY OF AN IDEA (01 TO 06)
          ======================================================== */}
      <ProcessStorySection />

      {/* SECTION BREAKER 4: 3-LAYER WHITE SHADING WAVES */}
      <WaveDivider flip={true} />

      {/* ========================================================
          3.5. CYBER FAQ KNOWLEDGE BASE (WITH 3D ROBOT & LASER BEAM)
          ======================================================== */}
      <CyberFaqSection />

      {/* SECTION BREAKER 5: 3-LAYER WHITE SHADING WAVES */}
      <WaveDivider />

      {/* ========================================================
          4. THE 3D INNOVATION LABORATORY (PRE-FOOTER GRAND SHOWCASE)
          ======================================================== */}
      <React.Suspense fallback={<div className="h-96 bg-dark-950" />}>
        <CinematicHeroSection onOpenShowreel={() => setShowreelOpen(true)} />
      </React.Suspense>

      {/* ========================================================
          5. SHOWREEL VIDEO MODAL
          ======================================================== */}
      {showreelOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/90 backdrop-blur-2xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-dark-900 border border-white/20 rounded-3xl overflow-hidden shadow-2xl shadow-black">
            <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                <span className="font-square font-bold text-white text-base">
                  SHIFIT LABS &bull; Official Showreel
                </span>
              </div>
              <button
                onClick={() => setShowreelOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Showreel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-black flex items-center justify-center">
              <video
                controls
                autoPlay
                className="w-full h-full object-cover"
              >
                <source src="/hero.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
