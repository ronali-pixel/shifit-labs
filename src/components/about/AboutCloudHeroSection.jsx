import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Layers, Lightbulb, Crown, ArrowRight } from 'lucide-react';

export default function AboutCloudHeroSection() {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 16;
    const y = (clientY / innerHeight - 0.5) * 12;
    setMouseTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMouseTilt({ x: 0, y: 0 });
  };

  const cards = [
    {
      id: 'mission',
      title: 'Our Mission',
      description: 'To empower people and businesses with innovative, reliable, and impactful digital solutions.',
      icon: Target,
      iconColor: 'text-[#f472b6] drop-shadow-[0_0_10px_rgba(244,114,182,0.85)]',
      borderStyle: 'border-purple-400/60 shadow-[0_0_22px_rgba(168,85,247,0.32),inset_0_0_15px_rgba(255,255,255,0.06)]',
      sparklePos: 'bottom-right',
      sparkleColor: 'bg-cyan-300 shadow-[0_0_10px_#00f0ff]',
      link: '/quote'
    },
    {
      id: 'what-we-build',
      title: 'What We Build',
      description: 'Modern software, intelligent platforms, and digital experiences that solve real-world problems and create lasting value.',
      icon: Layers,
      iconColor: 'text-[#38bdf8] drop-shadow-[0_0_10px_rgba(56,189,248,0.85)]',
      borderStyle: 'border-cyan-400/60 shadow-[0_0_22px_rgba(0,240,255,0.32),inset_0_0_15px_rgba(255,255,255,0.06)]',
      sparklePos: 'bottom-left',
      sparkleColor: 'bg-cyan-300 shadow-[0_0_10px_#00f0ff]',
      link: '/services'
    },
    {
      id: 'innovation',
      title: 'Innovation',
      description: 'We blend creativity, technology, and forward thinking to craft solutions that unlock new possibilities.',
      icon: Lightbulb,
      iconColor: 'text-[#f472b6] drop-shadow-[0_0_10px_rgba(244,114,182,0.85)]',
      borderStyle: 'border-pink-400/60 shadow-[0_0_22px_rgba(236,72,153,0.32),inset_0_0_15px_rgba(255,255,255,0.06)]',
      sparklePos: 'top-left',
      sparkleColor: 'bg-pink-400 shadow-[0_0_10px_#ec4899]',
      link: '/portfolio'
    },
    {
      id: 'why-choose-us',
      title: 'Why Choose Us',
      description: 'A passionate team, a product-first mindset, and a proven focus on quality, speed, and long-term impact.',
      icon: Crown,
      iconColor: 'text-[#c084fc] drop-shadow-[0_0_10px_rgba(192,132,252,0.85)]',
      borderStyle: 'border-blue-400/60 shadow-[0_0_22px_rgba(96,165,250,0.32),inset_0_0_15px_rgba(255,255,255,0.06)]',
      sparklePos: 'bottom-left',
      sparkleColor: 'bg-blue-300 shadow-[0_0_10px_#38bdf8]',
      link: '/quote'
    }
  ];

  return (
    <section 
      id="about" 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[calc(100vh-80px)] w-full flex items-center justify-start overflow-hidden bg-cover bg-no-repeat bg-[center_right] sm:bg-right-top py-16 sm:py-20 lg:py-24"
      style={{
        backgroundImage: "url('/about_cloud_ocean_bg.jpg')",
      }}
    >
      {/* Subtle Left Vignette for Perfect Text/Card Contrast while Preserving Ocean and Code Cloud */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#030718]/80 via-[#030718]/40 to-transparent pointer-events-none z-0"></div>

      {/* Bottom Sea Mist Feathering into the Smoky Fog Breaker */}
      <div className="absolute bottom-0 left-0 right-0 h-36 sm:h-48 bg-gradient-to-t from-[#02040a] via-[#02040a]/60 to-transparent pointer-events-none z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-3xl">
          
          {/* 1. Eyebrow */}
          <div className="flex items-center gap-3 mb-2.5 select-none">
            <span className="text-[11px] sm:text-xs font-sans font-semibold tracking-[0.25em] text-slate-300 uppercase">
              ABOUT SHIFIT LABS
            </span>
            <span className="w-10 sm:w-16 h-[1.5px] bg-slate-400/50 inline-block"></span>
          </div>

          {/* 2. Main Title: About Us */}
          <h1 className="text-5xl sm:text-7xl lg:text-[5.4rem] font-sans font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#d8b4fe] via-[#f3e8ff] to-[#ffffff] leading-[1] mb-1.5 select-none">
            About Us
          </h1>

          {/* 3. Subtitle: SHIFIT LABS */}
          <div className="font-sans font-extrabold text-xl sm:text-2xl lg:text-3xl text-white tracking-[0.26em] uppercase mb-6 sm:mb-7 drop-shadow-[0_2px_15px_rgba(255,255,255,0.3)] select-none">
            SHIFIT LABS
          </div>

          {/* 4. Description with Blue Vertical Accent Bar */}
          <div className="flex items-start gap-4 max-w-xl mb-8 lg:mb-10">
            <div className="w-[3px] self-stretch rounded-full bg-cyan-400 shadow-[0_0_12px_#00f0ff] shrink-0 mt-0.5"></div>
            <p className="text-xs sm:text-sm lg:text-[0.95rem] text-slate-200/95 leading-relaxed font-normal">
              We&apos;re a software and digital innovation company focused on turning bold ideas into powerful, scalable digital solutions—building what&apos;s next and moving technology forward.
            </p>
          </div>

          {/* 5. Four Glowing Glass Cards (2x2 Horizontal Layout Matching Reference) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 max-w-3xl">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.id}
                  to={card.link}
                  className={`group relative rounded-[26px] p-5 lg:p-6 backdrop-blur-2xl bg-[#1c2748]/45 hover:bg-[#223058]/55 border ${card.borderStyle} transition-all duration-300 hover:scale-[1.015] flex items-center justify-between gap-4 cursor-pointer`}
                >
                  {/* Glowing Sparkle Flare in Corner */}
                  {card.sparklePos === 'bottom-right' && (
                    <div className="absolute -bottom-1 -right-1 pointer-events-none">
                      <div className={`w-3.5 h-3.5 rounded-full blur-[2px] ${card.sparkleColor}`}></div>
                      <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white"></div>
                    </div>
                  )}
                  {card.sparklePos === 'bottom-left' && (
                    <div className="absolute -bottom-1 -left-1 pointer-events-none">
                      <div className={`w-3.5 h-3.5 rounded-full blur-[2px] ${card.sparkleColor}`}></div>
                      <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white"></div>
                    </div>
                  )}
                  {card.sparklePos === 'top-left' && (
                    <div className="absolute -top-1 -left-1 pointer-events-none">
                      <div className={`w-3.5 h-3.5 rounded-full blur-[2px] ${card.sparkleColor}`}></div>
                      <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white"></div>
                    </div>
                  )}

                  {/* Left: Neon Outline Icon */}
                  <div className="shrink-0 flex items-center justify-center">
                    <Icon className={`w-9 h-9 sm:w-10 sm:h-10 ${card.iconColor}`} />
                  </div>

                  {/* Middle: Title & Description */}
                  <div className="flex-1 min-w-0 pr-1">
                    <h2 className="text-base sm:text-lg font-bold text-white mb-1 tracking-wide group-hover:text-cyan-200 transition-colors">
                      {card.title}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-slate-300/95 leading-snug">
                      {card.description}
                    </p>
                  </div>

                  {/* Right: Circle with Arrow */}
                  <div className="shrink-0">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/30 flex items-center justify-center text-white/70 group-hover:text-white group-hover:border-white/70 group-hover:bg-white/[0.08] transition-all">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </div>

      {/* ========================================================
          6. RIGHT COLUMN: HOODED CYBORG ORACLE (CLEAN & INTEGRATED)
          Sits neatly in the lower-right emerging from the sea, completely unobstructed!
          ======================================================== */}
      <div 
        className="hidden lg:flex absolute right-4 sm:right-8 lg:right-12 xl:right-20 bottom-0 z-20 pointer-events-auto items-end justify-center select-none"
      >
        <div 
          className="relative w-[190px] md:w-[230px] lg:w-[265px] xl:w-[290px] group cursor-pointer"
          style={{ perspective: '1200px' }}
        >
          {/* Floating Robot Container with Parallax & Levitation */}
          <div 
            className={`transition-all duration-300 ease-out relative ${!isHovered ? 'animate-cyborg-float' : ''}`}
            style={{
              transform: isHovered 
                ? `perspective(1200px) rotateY(${mouseTilt.x * 0.6}deg) rotateX(${mouseTilt.y * 0.4}deg) translateY(-6px) scale(1.02)`
                : undefined,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Hooded Robot Cutout Image */}
            <img
              src="/about_hooded_cyborg.webp"
              alt="SHIFIT LABS Autonomous AI Oracle"
              className="w-full max-h-[340px] md:max-h-[380px] lg:max-h-[420px] object-contain object-bottom block filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.95)] drop-shadow-[0_0_25px_rgba(0,210,255,0.35)] transition-all duration-500 group-hover:drop-shadow-[0_0_45px_rgba(0,210,255,0.65)] group-hover:scale-[1.01]"
            />
          </div>

          {/* Bioluminescent Water Reflection Glow Underneath */}
          <div 
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[260px] h-[65px] pointer-events-none animate-cyborg-aura"
            style={{
              background: 'radial-gradient(ellipse, rgba(0, 240, 255, 0.5) 0%, rgba(168, 85, 247, 0.3) 50%, transparent 80%)',
              filter: 'blur(24px)',
            }}
          />
        </div>
      </div>

      {/* Mobile/Tablet View: Centered Compact Showcase */}
      <div className="lg:hidden mt-10 w-full flex justify-center relative z-20">
        <div className="relative w-[180px] sm:w-[220px] select-none">
          {/* Robot Image */}
          <img
            src="/about_hooded_cyborg.webp"
            alt="SHIFIT LABS Autonomous AI Oracle"
            className="w-full max-h-[260px] sm:max-h-[300px] object-contain object-bottom block filter drop-shadow-[0_12px_25px_rgba(0,0,0,0.9)] drop-shadow-[0_0_20px_rgba(0,210,255,0.35)] animate-cyborg-float"
          />

          {/* Reflection Glow */}
          <div 
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[200px] h-[50px] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse, rgba(0, 240, 255, 0.5) 0%, rgba(168, 85, 247, 0.3) 50%, transparent 80%)',
              filter: 'blur(20px)',
            }}
          />
        </div>
      </div>

    </section>
  );
}
