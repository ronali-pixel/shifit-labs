import React, { useRef, useState, useEffect } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

export default function FlyingHeroRobot({ mousePos = { x: 0, y: 0 } }) {
  const containerRef = useRef(null);
  const robotWrapperRef = useRef(null);
  const robotImgRef = useRef(null);
  const wingsGlowRef = useRef(null);
  const speechBubbleRef = useRef(null);
  const [speechText, setSpeechText] = useState('System active ✨');
  const [showSpeech, setShowSpeech] = useState(false);
  const [particles, setParticles] = useState([]);

  // Generate particle trail behind the robot
  useEffect(() => {
    let particleId = 0;
    const interval = setInterval(() => {
      if (!robotWrapperRef.current || !containerRef.current) return;
      const rect = robotWrapperRef.current.getBoundingClientRect();
      const parentRect = containerRef.current.getBoundingClientRect();

      if (rect.width > 0 && parentRect.width > 0) {
        const x = rect.left - parentRect.left + rect.width / 2 + (Math.random() * 14 - 7);
        const y = rect.top - parentRect.top + rect.height * 0.72 + (Math.random() * 10 - 5);

        const newParticle = {
          id: particleId++,
          x,
          y,
          size: Math.random() * 4 + 2,
          color: Math.random() > 0.45 ? '#00f0ff' : '#c084fc',
          createdAt: Date.now(),
        };

        setParticles(prev => [...prev.slice(-16), newParticle]);
      }
    }, 160);

    return () => clearInterval(interval);
  }, []);

  // Cleanup old particles
  useEffect(() => {
    const cleanTimer = setInterval(() => {
      const now = Date.now();
      setParticles(prev => prev.filter(p => now - p.createdAt < 1300));
    }, 250);
    return () => clearInterval(cleanTimer);
  }, []);

  useEffect(() => {
    const robot = robotWrapperRef.current;
    if (!robot) return;

    const isReduced = prefersReducedMotion();

    // 1. High-frequency Wing Flutter (Iridescent Fairy Wings)
    const wingTween = gsap.to(robotImgRef.current, {
      scaleY: 1.05,
      scaleX: 0.96,
      duration: 0.13,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // 2. Gentle Natural Idle Breathing / Glow
    const bobTween = gsap.to(wingsGlowRef.current, {
      opacity: 0.9,
      scale: 1.3,
      duration: 0.75,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });

    if (isReduced) {
      gsap.set(robot, {
        left: '20%',
        top: '25%',
        scale: 1,
        rotation: 0,
      });
      return () => {
        wingTween.kill();
        bobTween.kill();
      };
    }

    // 3. Cinematic Patrolling Flight Path across the Hero Section
    // The robot gracefully patrols around the horizon, dips near the letters,
    // orbits the iridescent core, checks telemetry HUDs, and glides over the CTAs.
    const flightTl = gsap.timeline({
      repeat: -1,
      defaults: { ease: 'power1.inOut' },
    });

    // Initial position: Top-left high patrol (looking forward/right: scaleX -1)
    gsap.set(robot, {
      left: '10%',
      top: '20%',
      rotation: 6,
      scaleX: -1,
      scaleY: 1,
      transformOrigin: 'center center',
    });

    flightTl
      // Waypoint 1 -> 2: Swoop down toward the "S H I" letters (flying rightwards: scaleX -1)
      .to(robot, {
        left: '26%',
        top: '42%',
        rotation: 12,
        scaleX: -1.06,
        scaleY: 1.06,
        duration: 3.5,
      })
      // Waypoint 2 -> 3: Glide close to the central iridescent core, hovering playfully
      .to(robot, {
        left: '40%',
        top: '26%',
        rotation: -4,
        scaleX: -1.14,
        scaleY: 1.14,
        duration: 3.2,
      })
      // Waypoint 3 -> 4: Playful spiral over the glowing core
      .to(robot, {
        left: '52%',
        top: '20%',
        rotation: 14,
        scaleX: -1.02,
        scaleY: 1.02,
        duration: 2.6,
      })
      // Waypoint 4 -> 5: Glide past the "F I T" letters on the right
      .to(robot, {
        left: '74%',
        top: '36%',
        rotation: -10,
        scaleX: -1.1,
        scaleY: 1.1,
        duration: 3.4,
      })
      // Waypoint 5 -> 6: Ascend to inspect the Intelligent Systems HUD
      .to(robot, {
        left: '84%',
        top: '16%',
        rotation: -2,
        scaleX: -0.92,
        scaleY: 0.92,
        duration: 3.0,
      })
      // Turn leftward (scaleX: 1) and sweep down gracefully toward the CTA buttons
      .to(robot, {
        left: '58%',
        top: '68%',
        rotation: 12,
        scaleX: 1.06,
        scaleY: 1.06,
        duration: 4.0,
      })
      // Waypoint 7 -> 8: Hover playfully across the tagline and Innovation Core marker
      .to(robot, {
        left: '20%',
        top: '62%',
        rotation: -8,
        scaleX: 1.0,
        scaleY: 1.0,
        duration: 3.6,
      })
      // Waypoint 8 -> 1: Ascend back up along the left horizon curve and flip back
      .to(robot, {
        left: '10%',
        top: '20%',
        rotation: 6,
        scaleX: -1.0,
        scaleY: 1.0,
        duration: 3.8,
      });

    return () => {
      flightTl.kill();
      wingTween.kill();
      bobTween.kill();
    };
  }, []);

  // Playful click interaction: joyful barrel roll spin & message
  const handleRobotClick = () => {
    if (!robotWrapperRef.current) return;

    const phrases = [
      'Innovation active! ✨',
      'Scanning quantum core 🔮',
      'Technology forward 🚀',
      'All systems optimal ⚡',
      'SHIFIT LABS ready 💫',
    ];
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    setSpeechText(randomPhrase);
    setShowSpeech(true);

    gsap.timeline()
      .to(robotWrapperRef.current, {
        rotation: '+=360',
        scale: 1.35,
        duration: 0.75,
        ease: 'back.out(1.8)',
      })
      .to(robotWrapperRef.current, {
        scale: 1.0,
        duration: 0.35,
        ease: 'power2.out',
      });

    setTimeout(() => setShowSpeech(false), 2400);
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none select-none z-30 overflow-visible"
    >
      {/* Fairy Dust Stardust Trail */}
      {particles.map(p => {
        const age = (Date.now() - p.createdAt) / 1300;
        const opacity = Math.max(0, 1 - age);
        const scale = 1 + age * 1.5;
        return (
          <div
            key={p.id}
            className="absolute rounded-full pointer-events-none transition-opacity"
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              opacity,
              transform: `scale(${scale})`,
              boxShadow: `0 0 8px ${p.color}, 0 0 16px ${p.color}`,
              filter: 'blur(0.5px)',
            }}
          />
        );
      })}

      {/* The Flying Fairy Robot (Enlarged for Clear Detail & Presence) */}
      <div
        ref={robotWrapperRef}
        onClick={handleRobotClick}
        onMouseEnter={() => setShowSpeech(true)}
        onMouseLeave={() => setShowSpeech(false)}
        className="absolute pointer-events-auto cursor-pointer group will-change-transform w-[95px] h-[95px] sm:w-[110px] sm:h-[110px] md:w-[124px] md:h-[124px]"
        style={{
          // Interactive smooth cursor influence
          transform: `translate3d(${mousePos.x * 24}px, ${mousePos.y * 20}px, 0)`,
          transition: 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        {/* Glowing Energy Aura behind the robot */}
        <div
          ref={wingsGlowRef}
          className="absolute inset-0 -m-4 rounded-full pointer-events-none opacity-65"
          style={{
            background:
              'radial-gradient(circle, rgba(168, 85, 247, 0.55) 0%, rgba(0, 240, 255, 0.45) 45%, transparent 75%)',
            filter: 'blur(14px)',
          }}
        />

        {/* Tiny Speech / Status Bubble */}
        {showSpeech && (
          <div
            ref={speechBubbleRef}
            className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-0.5 rounded-full bg-slate-900/90 border border-cyan-400/60 shadow-[0_0_15px_rgba(0,240,255,0.4)] backdrop-blur-md text-[10px] font-square font-semibold text-cyan-200 tracking-wider pointer-events-none animate-fadeIn"
          >
            {speechText}
          </div>
        )}

        {/* High-res Fairy Robot Image with Wing Glow and Dynamic Hover */}
        <img
          ref={robotImgRef}
          src="/hero_fairy_robot.png"
          alt="SHIFIT Innovation Fairy Robot"
          className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(168,85,247,0.7)] drop-shadow-[0_0_24px_rgba(0,240,255,0.45)] group-hover:drop-shadow-[0_0_22px_rgba(255,255,255,0.95)] transition-all duration-300"
          draggable={false}
        />

        {/* Pulsing Core Indicator Light on Chest */}
        <span className="absolute top-[48%] left-[45%] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_6px_#00f0ff] animate-ping pointer-events-none" />
      </div>
    </div>
  );
}
