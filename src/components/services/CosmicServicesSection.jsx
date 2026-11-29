import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  RotateCw, 
  Play, 
  Pause, 
  Sparkles, 
  Code2, 
  Globe, 
  Layout, 
  Palette, 
  Gem, 
  Megaphone, 
  PlaySquare, 
  Cpu, 
  Server, 
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Target
} from 'lucide-react';
import { useServices } from '../../context/ServicesContext';
import ServiceStudyModal from './ServiceStudyModal';

// Icon map by iconName or slug
const ICON_BY_NAME = {
  Code2,
  Globe,
  Layout,
  Palette,
  Gem,
  Megaphone,
  PlaySquare,
  Cpu,
  Server,
  Sparkles,
};

// Icon map for planetary symbols
const PLANET_ICONS = {
  'software-development': Code2,
  'web-development': Globe,
  'it-consulting': Server,
  'ui-ux-design': Layout,
  'graphic-design': Palette,
  'branding': Gem,
  'ai-automation': Cpu,
  'digital-marketing': Megaphone,
  'video-motion': PlaySquare,
};

const ACCENT_PALETTE = {
  blue: { color: '#38bdf8', secondaryColor: '#1d4ed8', glow: 'rgba(56, 189, 248, 0.45)' },
  cyan: { color: '#00f0ff', secondaryColor: '#0369a1', glow: 'rgba(0, 240, 255, 0.45)' },
  violet: { color: '#c084fc', secondaryColor: '#6b21a8', glow: 'rgba(192, 132, 252, 0.45)' },
  emerald: { color: '#34d399', secondaryColor: '#047857', glow: 'rgba(52, 211, 153, 0.45)' },
  amber: { color: '#fbbf24', secondaryColor: '#b45309', glow: 'rgba(251, 191, 36, 0.45)' },
  rose: { color: '#fb7185', secondaryColor: '#be123c', glow: 'rgba(251, 113, 133, 0.45)' },
};

// 9 Planets evenly balanced across 3 concentric rings (R1=185, R2=290, R3=395)
// Spaced every 40 degrees around the orbit to completely prevent collisions
const CELESTIAL_PLANETS = [
  // --- SECTOR 1: SOFTWARE (Electric Cyan & Deep Sky Blue) ---
  {
    id: 'software-development',
    slug: 'software-development',
    name: 'Software Development',
    domain: 'software',
    orbitRing: 'inner',
    baseRadius: 185,
    baseAngle: 0, // 0 deg
    size: 54,
    color: '#00f0ff',
    secondaryColor: '#1d4ed8',
    glow: 'rgba(0, 240, 255, 0.45)',
    tag: 'SOFTWARE',
  },
  {
    id: 'web-development',
    slug: 'web-development',
    name: 'Website Development',
    domain: 'software',
    orbitRing: 'mid',
    baseRadius: 290,
    baseAngle: 40 * (Math.PI / 180), // 40 deg
    size: 48,
    color: '#38bdf8',
    secondaryColor: '#0369a1',
    glow: 'rgba(56, 189, 248, 0.45)',
    tag: 'SOFTWARE',
  },
  {
    id: 'it-consulting',
    slug: 'it-consulting',
    name: 'IT & Cloud Solutions',
    domain: 'software',
    orbitRing: 'outer',
    baseRadius: 395,
    baseAngle: 80 * (Math.PI / 180), // 80 deg
    size: 46,
    color: '#60a5fa',
    secondaryColor: '#1e3a8a',
    glow: 'rgba(96, 165, 250, 0.45)',
    tag: 'SOFTWARE',
  },

  // --- SECTOR 2: DESIGN (Electric Violet & Ultraviolet) ---
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    name: 'UI/UX & Product Design',
    domain: 'design',
    orbitRing: 'inner',
    baseRadius: 185,
    baseAngle: 120 * (Math.PI / 180), // 120 deg
    size: 54,
    color: '#c084fc',
    secondaryColor: '#6b21a8',
    glow: 'rgba(192, 132, 252, 0.45)',
    tag: 'DESIGN',
  },
  {
    id: 'graphic-design',
    slug: 'graphic-design',
    name: 'Graphic Design',
    domain: 'design',
    orbitRing: 'mid',
    baseRadius: 290,
    baseAngle: 160 * (Math.PI / 180), // 160 deg
    size: 48,
    color: '#e879f9',
    secondaryColor: '#86198f',
    glow: 'rgba(232, 121, 249, 0.45)',
    tag: 'DESIGN',
  },
  {
    id: 'branding',
    slug: 'branding',
    name: 'Branding & Identity',
    domain: 'design',
    orbitRing: 'outer',
    baseRadius: 395,
    baseAngle: 200 * (Math.PI / 180), // 200 deg
    size: 46,
    color: '#a855f7',
    secondaryColor: '#4c1d95',
    glow: 'rgba(168, 85, 247, 0.45)',
    tag: 'DESIGN',
  },

  // --- SECTOR 3: INNOVATION (Solar Gold & Emerald) ---
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    name: 'AI & Automation',
    domain: 'innovation',
    orbitRing: 'inner',
    baseRadius: 185,
    baseAngle: 240 * (Math.PI / 180), // 240 deg
    size: 54,
    color: '#f59e0b',
    secondaryColor: '#059669',
    glow: 'rgba(245, 158, 11, 0.45)',
    tag: 'INNOVATION',
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    name: 'Digital Marketing & SEO',
    domain: 'innovation',
    orbitRing: 'mid',
    baseRadius: 290,
    baseAngle: 280 * (Math.PI / 180), // 280 deg
    size: 48,
    color: '#10b981',
    secondaryColor: '#065f46',
    glow: 'rgba(16, 185, 129, 0.45)',
    tag: 'INNOVATION',
  },
  {
    id: 'video-motion',
    slug: 'video-motion',
    name: 'Video & Motion',
    domain: 'innovation',
    orbitRing: 'outer',
    baseRadius: 395,
    baseAngle: 320 * (Math.PI / 180), // 320 deg
    size: 46,
    color: '#fbbf24',
    secondaryColor: '#b45309',
    glow: 'rgba(251, 191, 36, 0.45)',
    tag: 'INNOVATION',
  },
];

export default function CosmicServicesSection() {
  const { serviceCategories } = useServices();

  // Navigation & Modal State
  const [activePlanetId, setActivePlanetId] = useState(null);
  const [hoveredPlanetId, setHoveredPlanetId] = useState(null);
  const [selectedDomain, setSelectedDomain] = useState('all');
  
  // Mobile Display View Mode: 'orbit' | 'grid'
  const [mobileViewMode, setMobileViewMode] = useState('orbit');
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  // Track responsive screen size for orbit scaling
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Orbital Physics & Rotation State
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [orbitSpeed, setOrbitSpeed] = useState(1);
  const [pulseCore, setPulseCore] = useState(false);

  // Drag physics tracking refs
  const dragRef = useRef({
    startX: 0,
    lastX: 0,
    velocity: 0,
    lastTimestamp: 0,
  });

  const requestRef = useRef(null);

  // Dynamically merge admin-editable serviceCategories with orbital visual presets
  const planets = useMemo(() => {
    const total = Math.max(serviceCategories.length, 1);
    const rings = [
      { ring: 'inner', radius: 185, size: 54 },
      { ring: 'mid', radius: 290, size: 48 },
      { ring: 'outer', radius: 395, size: 46 },
    ];
    return serviceCategories.map((cat, idx) => {
      const preset = CELESTIAL_PLANETS.find(
        (p) => p.slug === cat.slug || p.id === cat.id
      );
      const ringCfg = rings[idx % rings.length];
      const palette = ACCENT_PALETTE[cat.accentColor] || ACCENT_PALETTE.blue;
      const domain = cat.domain || preset?.domain || 'software';

      if (preset) {
        return {
          ...preset,
          id: cat.id || preset.id,
          slug: cat.slug || preset.slug,
          name: cat.name || preset.name,
          domain,
          tag: domain.toUpperCase(),
          color: cat.accentColor && ACCENT_PALETTE[cat.accentColor] ? palette.color : preset.color,
          secondaryColor:
            cat.accentColor && ACCENT_PALETTE[cat.accentColor]
              ? palette.secondaryColor
              : preset.secondaryColor,
          glow: cat.accentColor && ACCENT_PALETTE[cat.accentColor] ? palette.glow : preset.glow,
          iconName: cat.iconName,
        };
      }

      return {
        id: cat.id || cat.slug,
        slug: cat.slug,
        name: cat.name,
        domain,
        orbitRing: ringCfg.ring,
        baseRadius: ringCfg.radius,
        baseAngle: ((idx * (360 / total)) % 360) * (Math.PI / 180),
        size: ringCfg.size,
        color: palette.color,
        secondaryColor: palette.secondaryColor,
        glow: palette.glow,
        tag: domain.toUpperCase(),
        iconName: cat.iconName,
      };
    });
  }, [serviceCategories]);

  // Category lookup map
  const categoryMap = useMemo(() => {
    const map = {};
    serviceCategories.forEach(cat => {
      map[cat.slug] = cat;
    });
    return map;
  }, [serviceCategories]);

  // Filtered planets based on domain
  const filteredPlanets = useMemo(() => {
    if (selectedDomain === 'all') return planets;
    return planets.filter(p => p.domain === selectedDomain);
  }, [selectedDomain, planets]);

  // Active planet object
  const activePlanet = useMemo(() => {
    if (!activePlanetId) return null;
    return planets.find(p => p.id === activePlanetId) || null;
  }, [activePlanetId, planets]);

  const activeCategory = useMemo(() => {
    if (!activePlanet) return null;
    return categoryMap[activePlanet.slug] || null;
  }, [activePlanet, categoryMap]);

  // Planet currently under focus (hovered planet)
  const focusedPlanet = useMemo(() => {
    if (hoveredPlanetId) {
      return planets.find(p => p.id === hoveredPlanetId) || null;
    }
    return null;
  }, [hoveredPlanetId, planets]);

  // Smooth Orbit Animation Loop with Inertia Damping
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (currentTime) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      setRotationAngle((prevAngle) => {
        let newAngle = prevAngle;

        if (isDragging) {
          return prevAngle;
        }

        // Apply drag release inertia velocity
        if (Math.abs(dragRef.current.velocity) > 0.0001) {
          newAngle += dragRef.current.velocity;
          dragRef.current.velocity *= 0.94;
        } else {
          dragRef.current.velocity = 0;
          if (autoRotate) {
            const speedFactor = hoveredPlanetId ? 0.25 : 1.0;
            const step = 0.16 * orbitSpeed * speedFactor * dt;
            newAngle += step;
          }
        }

        return newAngle;
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isDragging, autoRotate, orbitSpeed, hoveredPlanetId]);

  // Pointer Drag Handlers
  const handlePointerDown = useCallback((e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;

    setIsDragging(true);
    dragRef.current.startX = e.clientX;
    dragRef.current.lastX = e.clientX;
    dragRef.current.velocity = 0;
    dragRef.current.lastTimestamp = performance.now();
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragRef.current.lastX;
    const now = performance.now();
    const dt = Math.max(now - dragRef.current.lastTimestamp, 1);

    dragRef.current.velocity = (deltaX / dt) * 0.10;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastTimestamp = now;

    setRotationAngle((prev) => prev + deltaX * 0.005);
  }, [isDragging]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Modal navigation
  const handleNextPlanet = useCallback(() => {
    if (!activePlanetId || planets.length === 0) return;
    const currentIndex = planets.findIndex(p => p.id === activePlanetId);
    const nextIndex = (currentIndex + 1) % planets.length;
    setActivePlanetId(planets[nextIndex].id);
  }, [activePlanetId, planets]);

  const handlePrevPlanet = useCallback(() => {
    if (!activePlanetId || planets.length === 0) return;
    const currentIndex = planets.findIndex(p => p.id === activePlanetId);
    const prevIndex = (currentIndex - 1 + planets.length) % planets.length;
    setActivePlanetId(planets[prevIndex].id);
  }, [activePlanetId, planets]);

  // Trigger cosmic shockwave from core
  const handleCoreClick = () => {
    setPulseCore(true);
    setTimeout(() => setPulseCore(false), 1000);
  };

  // 3D Perspective Projection for Planets
  const tiltRad = 52 * (Math.PI / 180);
  const cosTilt = Math.cos(tiltRad); // ~0.615
  const sinTilt = Math.sin(tiltRad); // ~0.788
  const radiusScale = isMobile ? 0.38 : 1.0;

  // Calculate 3D projected coordinates for all planets
  const projectedPlanets = useMemo(() => {
    return planets.map((planet) => {
      const angle = planet.baseAngle + rotationAngle;
      const currentRadius = planet.baseRadius * radiusScale;
      const x = currentRadius * Math.cos(angle);
      const y = currentRadius * Math.sin(angle) * cosTilt;
      const z = currentRadius * Math.sin(angle) * sinTilt;

      // Depth factor from -1 (far back) to +1 (front)
      const depthFactor = z / ((395 * radiusScale) * sinTilt);

      // Scale
      const baseScale = isMobile ? 0.72 : 1.0;
      const scale = (0.85 + 0.30 * ((depthFactor + 1) / 2)) * baseScale;

      // Opacity: 0.70 to 1.0
      const opacity = 0.70 + 0.30 * ((depthFactor + 1) / 2);

      // zIndex: 10 to 35 (Core is at 20)
      const zIndex = Math.round(20 + depthFactor * 14);

      // Is planet dimmed by domain filter?
      const isFilteredOut = selectedDomain !== 'all' && planet.domain !== selectedDomain;

      return {
        ...planet,
        x,
        y,
        z,
        depthFactor,
        scale,
        opacity: isFilteredOut ? 0.15 : opacity,
        zIndex,
        isFilteredOut,
      };
    });
  }, [planets, rotationAngle, cosTilt, sinTilt, selectedDomain, radiusScale, isMobile]);

  // Geometric Parameters for 3D Luminous Orbit Rings
  const rx1 = 185 * radiusScale;
  const ry1 = 185 * radiusScale * cosTilt;
  const rx2 = 290 * radiusScale;
  const ry2 = 290 * radiusScale * cosTilt;
  const rx3 = 395 * radiusScale;
  const ry3 = 395 * radiusScale * cosTilt;

  // Closed SVG Ellipse Paths for Continuous Orbit Particle Flows
  const pathRing1 = `M ${-rx1} 0 A ${rx1} ${ry1} 0 1 0 ${rx1} 0 A ${rx1} ${ry1} 0 1 0 ${-rx1} 0`;
  const pathRing2 = `M ${-rx2} 0 A ${rx2} ${ry2} 0 1 0 ${rx2} 0 A ${rx2} ${ry2} 0 1 0 ${-rx2} 0`;
  const pathRing3 = `M ${-rx3} 0 A ${rx3} ${ry3} 0 1 0 ${rx3} 0 A ${rx3} ${ry3} 0 1 0 ${-rx3} 0`;

  // Deep Celestial Starfield Generator
  const starField = useMemo(() => {
    return Array.from({ length: 55 }, (_, i) => ({
      id: i,
      x: ((i * 37 + 13) % 96) + 2,
      y: ((i * 59 + 29) % 96) + 2,
      size: (i % 4 === 0 ? 2.4 : i % 3 === 0 ? 1.6 : 1.0),
      opacity: 0.25 + (i % 5) * 0.14,
      delay: (i % 6) * 0.5,
      duration: 3 + (i % 4) * 1.2,
    }));
  }, []);

  return (
    <section className="py-20 sm:py-28 bg-dark-950 relative overflow-hidden select-none">
      
      {/* Ambient Celestial Space Nebulae */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-cyan-950/20 via-blue-950/20 to-purple-950/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[400px] h-[300px] ambient-glow-violet opacity-20 pointer-events-none"></div>
      <div className="absolute top-10 right-10 w-[400px] h-[300px] ambient-glow-blue opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ==============================================================
            SECTION HEADER
            ============================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div className="max-w-3xl">
            {/* Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]"></span>
              <span className="text-[11px] font-square font-semibold uppercase tracking-widest text-cyan-400">
                OUR SERVICES
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-5xl font-square font-bold text-white tracking-tight">
              End-to-End <br className="sm:hidden" />
              <span className="gradient-text-electric inline-block">
                Digital Solutions
              </span>
            </h2>

            {/* Subtitle Description */}
            <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed max-w-2xl font-normal">
              Technology, design and strategy — interconnected planets orbiting around our central innovation philosophy. Drag to rotate the system, select any planet to explore its full study.
            </p>
          </div>

          {/* Direct Link to Complete Catalogue */}
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-square font-semibold text-white bg-dark-900/80 hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.25] transition-all backdrop-blur-md self-start md:self-end shadow-lg group"
          >
            <span>Explore Complete Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ==============================================================
            ORBITAL CONTROL HUD (Clean Filter Tabs & Tactile Controls)
            ============================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-3 rounded-2xl bg-dark-900/60 border border-white/[0.08] backdrop-blur-md">
          
          {/* Domain Filter Pills with distinct signature colors */}
          <div className="flex items-center gap-2 overflow-x-auto py-1 max-w-full no-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              onClick={() => setSelectedDomain('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-square font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                selectedDomain === 'all'
                  ? 'bg-white/15 text-white border border-white/30 shadow-sm'
                  : 'text-slate-400 hover:text-white bg-transparent border border-transparent'
              }`}
            >
              ALL ORBITS (9)
            </button>

            <button
              onClick={() => setSelectedDomain('software')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-square font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                selectedDomain === 'software'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 shadow-[0_0_12px_rgba(0,240,255,0.3)]'
                  : 'text-slate-400 hover:text-cyan-300 bg-transparent border border-transparent'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00f0ff]"></span>
              <span>SOFTWARE (3)</span>
            </button>

            <button
              onClick={() => setSelectedDomain('design')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-square font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                selectedDomain === 'design'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-400/50 shadow-[0_0_12px_rgba(192,132,252,0.3)]'
                  : 'text-slate-400 hover:text-purple-300 bg-transparent border border-transparent'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_6px_#c084fc]"></span>
              <span>DESIGN (3)</span>
            </button>

            <button
              onClick={() => setSelectedDomain('innovation')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-square font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                selectedDomain === 'innovation'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-400/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                  : 'text-slate-400 hover:text-amber-300 bg-transparent border border-transparent'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]"></span>
              <span>INNOVATION (3)</span>
            </button>
          </div>

          {/* Interactive Navigation Controls */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="hidden lg:inline text-[11px] text-slate-400 mr-2">
              DRAG TO ROTATE &bull; CLICK PLANET TO INSPECT
            </span>

            {/* Auto-Rotate Play/Pause Toggle */}
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              title={autoRotate ? 'Pause Orbit' : 'Resume Orbit'}
              className="px-3 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer border border-white/[0.08]"
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5 text-cyan-400" /> : <Play className="w-3.5 h-3.5 text-slate-400" />}
              <span className="text-[11px] font-square">
                {autoRotate ? 'AUTO: ON' : 'AUTO: OFF'}
              </span>
            </button>

            {/* Orbit Speed Multiplier */}
            <button
              onClick={() => {
                setOrbitSpeed(prev => prev === 1 ? 1.5 : prev === 1.5 ? 0.5 : 1);
              }}
              title="Cycle Speed"
              className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white transition-all flex items-center gap-1 cursor-pointer border border-white/[0.08] text-[11px] font-square"
            >
              <RotateCw className="w-3 h-3 text-purple-400" />
              <span>{orbitSpeed}x</span>
            </button>

            {/* Mobile View Switcher */}
            <div className="md:hidden flex items-center bg-dark-950 p-0.5 rounded-lg border border-white/[0.08]">
              <button
                onClick={() => setMobileViewMode('orbit')}
                className={`px-2.5 py-1 rounded-md text-[10px] font-square font-semibold ${
                  mobileViewMode === 'orbit' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400'
                }`}
              >
                ORBIT
              </button>
              <button
                onClick={() => setMobileViewMode('grid')}
                className={`px-2.5 py-1 rounded-md text-[10px] font-square font-semibold ${
                  mobileViewMode === 'grid' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400'
                }`}
              >
                CARDS
              </button>
            </div>
          </div>
        </div>

        {/* ==============================================================
            MAIN 3D COSMIC ORRERY VIEWPORT (Fully Responsive for Desktop & Mobile)
            ============================================================== */}
        <div 
          className={`relative w-full h-[520px] sm:h-[580px] md:h-[620px] lg:h-[720px] rounded-3xl bg-dark-950 border border-white/[0.08] shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden cursor-grab active:cursor-grabbing ${
            mobileViewMode === 'grid' ? 'hidden md:block' : 'block'
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'pan-y' }}
        >
          {/* Multi-Layer Deep Space Cosmic Nebulae */}
          <div className="absolute -top-24 -left-24 w-[480px] h-[360px] bg-gradient-to-br from-cyan-600/18 via-blue-700/10 to-transparent rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-[520px] h-[400px] bg-gradient-to-tl from-purple-600/18 via-fuchsia-700/10 to-transparent rounded-full blur-[110px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-gradient-to-r from-blue-900/15 via-cyan-900/15 to-violet-900/15 rounded-full blur-[130px] pointer-events-none" />

          {/* Twinkling Starfield */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {starField.map((star) => (
              <span
                key={star.id}
                className="absolute rounded-full bg-white animate-pulse"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  animationDelay: `${star.delay}s`,
                  animationDuration: `${star.duration}s`,
                  boxShadow: star.size > 2 ? '0 0 6px #ffffff' : 'none',
                }}
              />
            ))}
          </div>

          {/* Subtle Celestial Coordinates Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none opacity-60" />

          {/* SVG 3D Concentric Elliptical Holographic Orbit Tracks */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            viewBox={isMobile ? "-210 -170 420 340" : "-500 -360 1000 720"}
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Radial Sun Corona Halo */}
              <radialGradient id="centralSunGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.65" />
                <stop offset="25%" stopColor="#3b82f6" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#a855f7" stopOpacity="0.10" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>

              {/* Luminous Glow Filter for Orbit Rings */}
              <filter id="orbitGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Intense Glow for Energy Photons */}
              <filter id="photonGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Depth Gradients (front brighter, back softly fading into space) */}
              <linearGradient id="ringGradInner" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.75" />
                <stop offset="40%" stopColor="#00f0ff" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.10" />
              </linearGradient>

              <linearGradient id="ringGradMid" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#c084fc" stopOpacity="0.75" />
                <stop offset="40%" stopColor="#a855f7" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.10" />
              </linearGradient>

              <linearGradient id="ringGradOuter" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
                <stop offset="40%" stopColor="#60a5fa" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
              </linearGradient>
            </defs>

            {/* Celestial Radar Polar Crosshairs */}
            <line x1={-rx3 * 0.95} y1="0" x2={rx3 * 0.95} y2="0" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 8" strokeWidth="1" />
            <line x1="0" y1={-ry3 * 0.95} x2="0" y2={ry3 * 0.95} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 8" strokeWidth="1" />

            {/* Orbit Ring 1 (Inner) - Ambient Glow Underlayer */}
            <ellipse 
              cx="0" cy="0" rx={rx1} ry={ry1}
              fill="none" 
              stroke="#00f0ff" 
              strokeOpacity="0.15" 
              strokeWidth="3.5"
              filter="url(#orbitGlow)"
            />
            {/* Orbit Ring 1 (Inner) - Crisp Segmented Track */}
            <path
              d={pathRing1}
              fill="none"
              stroke="url(#ringGradInner)"
              strokeWidth={isMobile ? "1.2" : "1.5"}
              strokeDasharray="6 8 2 8"
            />
            {/* Photon Particle 1A (Inner Ring) */}
            <circle r="2.5" fill="#00f0ff" filter="url(#photonGlow)">
              <animateMotion path={pathRing1} dur="16s" repeatCount="indefinite" />
            </circle>
            {/* Photon Particle 1B (Inner Ring offset) */}
            <circle r="1.8" fill="#ffffff" filter="url(#photonGlow)">
              <animateMotion path={pathRing1} dur="16s" begin="-8s" repeatCount="indefinite" />
            </circle>

            {/* Orbit Ring 2 (Mid) - Ambient Glow Underlayer */}
            <ellipse 
              cx="0" cy="0" rx={rx2} ry={ry2}
              fill="none" 
              stroke="#a855f7" 
              strokeOpacity="0.14" 
              strokeWidth="3.5"
              filter="url(#orbitGlow)"
            />
            {/* Orbit Ring 2 (Mid) - Crisp Segmented Track */}
            <path
              d={pathRing2}
              fill="none"
              stroke="url(#ringGradMid)"
              strokeWidth={isMobile ? "1.2" : "1.5"}
              strokeDasharray="8 10 3 10"
            />
            {/* Photon Particle 2A (Mid Ring) */}
            <circle r="2.5" fill="#c084fc" filter="url(#photonGlow)">
              <animateMotion path={pathRing2} dur="24s" repeatCount="indefinite" />
            </circle>
            {/* Photon Particle 2B (Mid Ring offset) */}
            <circle r="1.8" fill="#ffffff" filter="url(#photonGlow)">
              <animateMotion path={pathRing2} dur="24s" begin="-12s" repeatCount="indefinite" />
            </circle>

            {/* Orbit Ring 3 (Outer) - Ambient Glow Underlayer */}
            <ellipse 
              cx="0" cy="0" rx={rx3} ry={ry3}
              fill="none" 
              stroke="#38bdf8" 
              strokeOpacity="0.12" 
              strokeWidth="3.5"
              filter="url(#orbitGlow)"
            />
            {/* Orbit Ring 3 (Outer) - Crisp Segmented Track */}
            <path
              d={pathRing3}
              fill="none"
              stroke="url(#ringGradOuter)"
              strokeWidth={isMobile ? "1.2" : "1.5"}
              strokeDasharray="10 12 4 12"
            />
            {/* Photon Particle 3A (Outer Ring) */}
            <circle r="2.5" fill="#38bdf8" filter="url(#photonGlow)">
              <animateMotion path={pathRing3} dur="34s" repeatCount="indefinite" />
            </circle>
            {/* Photon Particle 3B (Outer Ring offset) */}
            <circle r="1.8" fill="#ffffff" filter="url(#photonGlow)">
              <animateMotion path={pathRing3} dur="34s" begin="-17s" repeatCount="indefinite" />
            </circle>

            {/* Central Glow Halo */}
            <circle cx="0" cy="0" r={isMobile ? 65 : 120} fill="url(#centralSunGrad)" />

            {/* Dynamic Energy Beam connecting ONLY to hovered/selected planet */}
            {hoveredPlanetId && (() => {
              const p = projectedPlanets.find(item => item.id === hoveredPlanetId);
              if (!p) return null;
              return (
                <g>
                  {/* Soft beam glow */}
                  <line 
                    x1="0" 
                    y1="0" 
                    x2={p.x} 
                    y2={p.y} 
                    stroke={p.color} 
                    strokeWidth="4"
                    strokeOpacity="0.35"
                    filter="url(#orbitGlow)"
                  />
                  {/* Crisp core laser */}
                  <line 
                    x1="0" 
                    y1="0" 
                    x2={p.x} 
                    y2={p.y} 
                    stroke={p.color} 
                    strokeWidth="2"
                    strokeOpacity="0.95"
                    strokeDasharray="5 5"
                    className="animate-pulse"
                  />
                  {/* Traveling Data Packet along the beam */}
                  <circle cx={p.x * 0.4} cy={p.y * 0.4} r="3" fill="#ffffff" filter="url(#photonGlow)">
                    <animate attributeName="cx" from="0" to={p.x} dur="1.2s" repeatCount="indefinite" />
                    <animate attributeName="cy" from="0" to={p.y} dur="1.2s" repeatCount="indefinite" />
                  </circle>
                </g>
              );
            })()}

            {/* Pulse ripple wave on core click */}
            {pulseCore && (
              <circle cx="0" cy="0" r={isMobile ? 180 : 320} fill="none" stroke="#00f0ff" strokeWidth="2.5" strokeOpacity="0.8" className="animate-ping" />
            )}
          </svg>

          {/* ==========================================================
              CENTRAL SHIFIT CORE (Radiant Celestial Sun & Gyroscopic Rings)
              ========================================================== */}
          <div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group select-none"
            style={{ zIndex: 20 }}
            onClick={handleCoreClick}
            title="SHIFIT Innovation Sun — Click to trigger solar pulse"
          >
            {/* Multi-Tier Volumetric Plasma Corona */}
            <div className="absolute inset-0 -m-6 sm:-m-8 rounded-full bg-gradient-to-r from-cyan-400/40 via-blue-500/30 to-purple-600/40 blur-xl group-hover:blur-2xl transition-all duration-500 animate-pulse"></div>

            {/* Radiant Solar Lens Flare Rays */}
            <div 
              className="absolute -inset-8 sm:-inset-12 rounded-full pointer-events-none opacity-40 group-hover:opacity-75 transition-opacity duration-500 animate-[spin_45s_linear_infinite]"
              style={{
                background: 'conic-gradient(from 0deg at 50% 50%, rgba(0,240,255,0.3) 0deg, transparent 45deg, rgba(168,85,247,0.3) 90deg, transparent 135deg, rgba(56,189,248,0.3) 180deg, transparent 225deg, rgba(192,132,252,0.3) 270deg, transparent 315deg, rgba(0,240,255,0.3) 360deg)',
                filter: 'blur(10px)',
              }}
            />

            {/* Gyroscopic Orbital Reticle Ring 1 (Clockwise) */}
            <div className="absolute inset-0 -m-4 sm:-m-6 rounded-full border border-dashed border-cyan-400/40 animate-[spin_25s_linear_infinite] pointer-events-none"></div>

            {/* Gyroscopic Orbital Reticle Ring 2 (Counter-Clockwise) */}
            <div className="absolute inset-0 -m-2 sm:-m-3 rounded-full border border-dotted border-purple-400/45 animate-[spin_18s_linear_infinite_reverse] pointer-events-none"></div>

            {/* Spherical Crystal Core Body with 3D Specular Highlight */}
            <div className="relative w-14 h-14 sm:w-18 sm:h-18 md:w-22 md:h-22 rounded-full bg-gradient-to-br from-[#0c1a38] via-[#050a1b] to-[#02040a] border-2 border-cyan-300/80 shadow-[0_0_35px_rgba(0,240,255,0.7),inset_0_2px_6px_rgba(255,255,255,0.6),inset_0_-3px_8px_rgba(0,0,0,0.9)] flex flex-col items-center justify-center p-1.5 sm:p-2 backdrop-blur-2xl group-hover:scale-108 group-hover:border-cyan-200 transition-all duration-300">
              <img 
                src="/logo_icon.png" 
                alt="SHIFIT Core"
                className="w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 object-contain filter drop-shadow-[0_0_12px_#00f0ff] group-hover:scale-110 transition-transform duration-300"
              />
              <span className="text-[7px] sm:text-[8px] font-square font-black tracking-widest text-cyan-200 uppercase mt-0.5 drop-shadow-[0_0_6px_#00f0ff]">
                SHIFIT
              </span>
            </div>
          </div>

          {/* ==========================================================
              INTERACTIVE CELESTIAL PLANETS (Photorealistic 3D Spheres & Cyber Satellites)
              ========================================================== */}
          <div className="absolute inset-0 pointer-events-none">
            {projectedPlanets.map((planet) => {
              const IconComp = PLANET_ICONS[planet.slug] || ICON_BY_NAME[planet.iconName] || Code2;
              const isHovered = hoveredPlanetId === planet.id;
              const isFilteredOut = planet.isFilteredOut;
              const planetSize = isMobile ? Math.round(planet.size * 0.72) : planet.size;

              return (
                <div
                  key={planet.id}
                  className={`absolute pointer-events-auto transition-transform duration-75 ease-out ${
                    isFilteredOut ? 'pointer-events-none opacity-15' : ''
                  }`}
                  style={{
                    left: `calc(50% + ${planet.x}px)`,
                    top: `calc(50% + ${planet.y}px)`,
                    zIndex: isHovered ? 45 : planet.zIndex,
                    transform: `translate(-50%, -50%) scale(${isHovered ? planet.scale * 1.18 : planet.scale})`,
                    opacity: planet.opacity,
                  }}
                  onMouseEnter={() => setHoveredPlanetId(planet.id)}
                  onMouseLeave={() => setHoveredPlanetId(null)}
                  onClick={() => setActivePlanetId(planet.id)}
                >
                  <div className="relative group cursor-pointer flex flex-col items-center">
                    
                    {/* Atmospheric Corona Glow */}
                    <div 
                      className={`absolute rounded-full transition-all duration-300 ${
                        isHovered ? 'w-20 h-20 sm:w-24 sm:h-24 blur-xl opacity-90' : 'w-12 h-12 sm:w-14 sm:h-14 blur-md opacity-40'
                      }`}
                      style={{
                        backgroundColor: planet.color,
                      }}
                    />

                    {/* Miniature Orbiting Moon/Satellite Beacon */}
                    <div className="absolute inset-0 -m-2 sm:-m-3 rounded-full pointer-events-none animate-[spin_5s_linear_infinite]">
                      <div 
                        className="w-1.5 h-1.5 rounded-full shadow-sm"
                        style={{
                          backgroundColor: '#ffffff',
                          boxShadow: `0 0 8px ${planet.color}`,
                        }}
                      />
                    </div>

                    {/* Planetary Saturn-Style Cyber Ring on Design & Innovation Orbs */}
                    {(planet.domain === 'design' || planet.domain === 'innovation') && (
                      <div 
                        className="absolute inset-0 -m-2.5 sm:-m-3 rounded-full pointer-events-none opacity-60 group-hover:opacity-95 transition-opacity"
                        style={{
                          border: `1.5px solid ${planet.color}`,
                          transform: 'rotateX(72deg) rotateY(-24deg)',
                          boxShadow: `0 0 10px ${planet.glow}`,
                        }}
                      />
                    )}

                    {/* Photorealistic 3D Spherical Planet Body */}
                    <div 
                      className="relative rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl border border-white/30"
                      style={{
                        width: `${planetSize}px`,
                        height: `${planetSize}px`,
                        background: `radial-gradient(circle at 32% 28%, #ffffff 0%, ${planet.color} 25%, ${planet.secondaryColor} 62%, #02040a 98%)`,
                        boxShadow: isHovered 
                          ? `0 0 32px ${planet.color}, 0 0 65px ${planet.color}66, inset -4px -4px 10px rgba(0,0,0,0.9), inset 2px 2px 6px rgba(255,255,255,0.7)`
                          : `0 0 18px ${planet.glow}, 0 0 35px ${planet.glow}, inset -3px -3px 8px rgba(0,0,0,0.85), inset 2px 2px 4px rgba(255,255,255,0.45)`,
                      }}
                    >
                      {/* Icon inside planet */}
                      <IconComp 
                        className="w-4 h-4 sm:w-5 sm:h-5 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] transition-transform group-hover:scale-115" 
                      />

                      {/* Hover Targeting Reticle Ring */}
                      {isHovered && (
                        <div 
                          className="absolute inset-0 -m-2 sm:-m-2.5 rounded-full border border-dashed animate-[spin_8s_linear_infinite]"
                          style={{ borderColor: planet.color }}
                        />
                      )}
                    </div>

                    {/* Floating Frosted Glass Cyber Badge Label */}
                    <div className="mt-1.5 flex flex-col items-center pointer-events-none transition-all">
                      <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-dark-950/85 border border-white/15 backdrop-blur-md shadow-lg shadow-black/80 group-hover:border-white/40 group-hover:bg-dark-900/95 transition-all">
                        <span 
                          className="w-1.5 h-1.5 rounded-full shadow-sm shrink-0"
                          style={{ 
                            backgroundColor: planet.color,
                            boxShadow: `0 0 6px ${planet.color}`,
                          }}
                        />
                        <span className="text-[10px] sm:text-[11px] font-square font-semibold text-slate-100 tracking-tight whitespace-nowrap drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                          {planet.name}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* ==========================================================
              BOTTOM-LEFT CELESTIAL RADAR TELEMETRY CARD
              (Cleanly spotlights the hovered/tapped planet on both Desktop & Mobile)
              ========================================================== */}
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:bottom-4 sm:left-4 z-30 pointer-events-none">
            {focusedPlanet ? (
              <div className="p-3 sm:p-3.5 rounded-2xl bg-dark-900/90 border border-white/15 shadow-2xl backdrop-blur-xl flex items-center justify-between sm:justify-start gap-3 sm:gap-3.5 pointer-events-auto transition-all animate-in fade-in duration-200 max-w-sm">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div 
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white shrink-0 shadow-md"
                    style={{
                      background: `radial-gradient(circle at 35% 35%, ${focusedPlanet.color} 0%, ${focusedPlanet.secondaryColor} 70%, #020617 100%)`,
                    }}
                  >
                    {React.createElement(PLANET_ICONS[focusedPlanet.slug] || ICON_BY_NAME[focusedPlanet.iconName] || Code2, { className: 'w-4 h-4' })}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span 
                        className="text-[8px] sm:text-[9px] font-square font-bold tracking-wider px-1.5 py-0.2 rounded-full uppercase"
                        style={{ 
                          color: focusedPlanet.color,
                          backgroundColor: `${focusedPlanet.color}15`,
                          borderColor: `${focusedPlanet.color}40`,
                          borderWidth: '1px'
                        }}
                      >
                        {focusedPlanet.tag}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400">
                        ORBIT #{focusedPlanet.orbitRing.toUpperCase()}
                      </span>
                    </div>
                    <h4 className="text-xs font-square font-bold text-white truncate mt-0.5">
                      {focusedPlanet.name}
                    </h4>
                  </div>
                </div>

                <button
                  onClick={() => setActivePlanetId(focusedPlanet.id)}
                  className="px-3.5 py-1.5 rounded-full text-[11px] font-square font-semibold text-white bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 transition-all shrink-0 cursor-pointer"
                >
                  Study &rarr;
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-[9.5px] sm:text-[10px] font-mono text-slate-400 bg-dark-900/60 px-3 py-1.5 rounded-full border border-white/[0.06] backdrop-blur-md">
                <Target className="w-3 h-3 text-cyan-400" />
                <span>TAP ANY PLANET TO LOCK TELEMETRY</span>
              </div>
            )}
          </div>

          {/* Bottom-Right Coordinates */}
          <div className="absolute bottom-4 right-4 text-[10px] font-mono text-slate-400 hidden sm:block pointer-events-none">
            TOTAL_ORBITS: {filteredPlanets.length} &bull; TILT: 52&deg;
          </div>

        </div>

        {/* ==============================================================
            MOBILE VIEW: STREAMLINED ALTERNATIVE LAYOUT
            ============================================================== */}
        <div className="md:hidden mt-6">
          {mobileViewMode === 'grid' ? (
            /* Simpler Mobile Domain Cards Stack */
            <div className="space-y-6">
              {['software', 'design', 'innovation'].map((dom) => {
                const domPlanets = planets.filter(p => p.domain === dom);
                const domConfig = {
                  software: { label: 'SOFTWARE ENGINEERING', color: '#00f0ff', text: 'text-cyan-400' },
                  design: { label: 'DESIGN & EXPERIENCE', color: '#c084fc', text: 'text-purple-400' },
                  innovation: { label: 'DIGITAL INNOVATION', color: '#f59e0b', text: 'text-amber-400' },
                }[dom];

                return (
                  <div key={`mobile-dom-${dom}`} className="space-y-3">
                    <div className="flex items-center gap-2 px-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: domConfig.color }}></span>
                      <span className={`text-xs font-square font-bold tracking-wider uppercase ${domConfig.text}`}>
                        {domConfig.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-5">
                      {domPlanets.map((planet) => {
                        const cat = categoryMap[planet.slug];
                        const IconComp = PLANET_ICONS[planet.slug] || ICON_BY_NAME[planet.iconName] || Code2;

                        return (
                          <div 
                            key={`mobile-card-${planet.id}`}
                            className="group relative rounded-[26px] overflow-hidden bg-dark-900/95 border border-white/10 hover:border-cyan-400/50 shadow-xl flex flex-col justify-between"
                          >
                            {/* Top Bar: Title + Circular Arrow */}
                            <div className="p-4 pb-3 flex items-center justify-between gap-3 bg-dark-900/95 border-b border-white/[0.08] relative z-10">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: planet.color }}></span>
                                <h4 className="font-heading font-semibold text-sm text-white truncate">
                                  {planet.name}
                                </h4>
                              </div>

                              <button
                                onClick={() => setActivePlanetId(planet.id)}
                                className="w-7 h-7 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 flex items-center justify-center shrink-0 shadow-sm"
                              >
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Middle Showcase Photo with Floating Icon & White Curved Shoulder Box */}
                            <div className="relative h-48 w-full overflow-hidden bg-dark-950">
                              <div className="absolute top-3 left-3 z-20 w-10 h-10 rounded-full bg-dark-950/90 border border-cyan-400/50 text-cyan-400 shadow-lg flex items-center justify-center backdrop-blur-md">
                                <IconComp className="w-4 h-4" />
                              </div>

                              <img
                                src={cat?.imageUrl || `/services/${planet.slug}.jpg`}
                                alt={planet.name}
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = '/services/web-development.jpg';
                                }}
                                className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
                              />

                              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent pointer-events-none"></div>

                              {/* Signature White Curved Shoulder Box */}
                              <div className="absolute bottom-0 left-0 right-6 bg-white shadow-xl rounded-tr-[28px] p-3.5 z-20">
                                <p className="text-xs text-slate-900 font-medium leading-relaxed line-clamp-2">
                                  {cat?.shortDesc || 'Comprehensive enterprise solutions.'}
                                </p>
                              </div>
                            </div>

                            {/* Card Footer Actions */}
                            <div className="p-3.5 bg-dark-900/95 border-t border-white/[0.08] flex items-center justify-between gap-2">
                              <button
                                onClick={() => setActivePlanetId(planet.id)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                              >
                                <span>Inspect Study</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>

                              <Link
                                to={`/services/${planet.slug}`}
                                className="px-3 py-1 rounded-full text-[11px] font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15"
                              >
                                Catalogue &rarr;
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>

      </div>

      {/* ==============================================================
          SERVICE DESCRIPTION STUDY MODAL
          ============================================================== */}
      <ServiceStudyModal 
        planet={activePlanet}
        category={activeCategory}
        isOpen={Boolean(activePlanetId)}
        onClose={() => setActivePlanetId(null)}
        onPrevPlanet={handlePrevPlanet}
        onNextPlanet={handleNextPlanet}
      />
    </section>
  );
}
