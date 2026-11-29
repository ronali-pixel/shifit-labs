import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Sparkles, Terminal, ShieldCheck, Zap } from 'lucide-react';

const faqItems = [
  {
    id: 1,
    tag: '01 // IDENTITY & MISSION',
    activeLabel: 'ACTIVE TRANSMISSION',
    question: 'WHAT MAKES SHIFIT LABS DIFFERENT FROM TRADITIONAL DIGITAL AGENCIES?',
    answer: 'Unlike traditional agencies that merely churn out generic templates, SHIFIT LABS operates as a high-end technology and creative innovation studio. We engineer custom production software, build proprietary AI systems, and craft immersive brand identities designed specifically to solve complex human challenges and scale businesses forward.'
  },
  {
    id: 2,
    tag: '02 // INTELLECTUAL PROPERTY',
    activeLabel: 'IP VERIFIED',
    question: 'DO CLIENTS RETAIN 100% OWNERSHIP OF SOURCE CODE & ASSETS?',
    answer: 'Yes, absolutely. Upon final milestone completion and sign-off, full intellectual property, production source repositories, Figma design systems, database schemas, and deployment pipelines are transferred 100% to your organization with zero vendor lock-in.'
  },
  {
    id: 3,
    tag: '03 // AI & AUTOMATION',
    activeLabel: 'NEURAL PIPELINE',
    question: 'HOW DOES SHIFIT LABS INTEGRATE AI INTO REAL-WORLD SYSTEMS?',
    answer: 'We architect production-grade AI solutions—including autonomous agentic workflows, fine-tuned domain LLMs, conversational assistants, and predictive intelligence engines. Our solutions integrate directly into your existing infrastructure to streamline operations and deliver measurable ROI.'
  },
  {
    id: 4,
    tag: '04 // TIMELINES & PRICING',
    activeLabel: 'TRANSPARENT CONTRACT',
    question: 'HOW ARE PROJECT TIMELINES AND BUDGETS STRUCTURED?',
    answer: 'Every engagement begins with an architectural discovery sprint where we establish requirements, technical specifications, and milestones. We deliver on fixed, transparent milestone-based budgets with guaranteed delivery schedules—no hidden hourly retainers or surprises.'
  },
  {
    id: 5,
    tag: '05 // POST-LAUNCH WARRANTY',
    activeLabel: 'SLA COVERED',
    question: 'WHAT SUPPORT AND MAINTENANCE IS PROVIDED POST-LAUNCH?',
    answer: 'All production software deliveries include our 60-day stabilization warranty period with telemetry profiling and rapid bug fixes. Following warranty, we offer comprehensive SLA maintenance plans covering zero-downtime security patches, database optimizations, and iterative feature scaling.'
  }
];

export default function CyberFaqSection() {
  const [activeId, setActiveId] = useState(1);
  const containerRef = useRef(null);
  const emitterRef = useRef(null);
  const robotImgRef = useRef(null);
  const cardRefs = useRef({});
  const [beamData, setBeamData] = useState({
    startX: 0,
    startY: 0,
    targetX: 0,
    targetY: 0,
    path: '',
  });

  // Dynamically calculate the laser connector beam from the robot cyber conduit to the active card
  useEffect(() => {
    const updateBeam = () => {
      if (!containerRef.current || !emitterRef.current) return;
      const activeCard = cardRefs.current[activeId];
      if (!activeCard) {
        setBeamData((prev) => ({ ...prev, path: '' }));
        return;
      }

      const containerRect = containerRef.current.getBoundingClientRect();
      const emitterRect = emitterRef.current.getBoundingClientRect();
      const cardRect = activeCard.getBoundingClientRect();

      // Exact center of the emitter node on the robot's arm conduit
      const startX = emitterRect.left - containerRect.left + emitterRect.width / 2;
      const startY = emitterRect.top - containerRect.top + emitterRect.height / 2;

      // Exact dock port on the left edge of the active card
      const targetX = cardRect.left - containerRect.left + 2;
      const targetY = cardRect.top - containerRect.top + 32;

      // Smooth, natural holographic S-curve with no downward loops
      const dx = targetX - startX;
      const dy = targetY - startY;
      const cp1X = startX + dx * 0.42;
      const cp1Y = startY + dy * 0.12;
      const cp2X = targetX - dx * 0.28;
      const cp2Y = targetY;

      const path = `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${targetX} ${targetY}`;
      setBeamData({ startX, startY, targetX, targetY, path });
    };

    updateBeam();

    // Recalculate after image/font layout stabilizes
    const timer1 = setTimeout(updateBeam, 80);
    const timer2 = setTimeout(updateBeam, 300);

    window.addEventListener('resize', updateBeam);
    window.addEventListener('scroll', updateBeam, { passive: true });

    let ro;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      ro = new ResizeObserver(updateBeam);
      ro.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener('resize', updateBeam);
      window.removeEventListener('scroll', updateBeam);
      if (ro) ro.disconnect();
    };
  }, [activeId]);

  return (
    <section className="pt-20 pb-12 sm:pb-16 relative z-10 bg-[#030614] border-b border-white/[0.08] overflow-hidden">
      
      {/* Background Cybernetic Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-[600px] h-[400px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[600px] h-[400px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-xs font-square font-bold uppercase tracking-widest text-cyan-400">
              KNOWLEDGE BASE // FAQ
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Answers Engineered for{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-fuchsia-400 bg-clip-text text-transparent">
              Total Clarity
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed font-normal">
            Everything you need to know about collaborating with SHIFIT LABS, our technical governance, and delivery guarantees.
          </p>
        </div>

        {/* ========================================================
            MAIN LAYOUT: 3D ROBOT ON LEFT + CYBER FAQ ON RIGHT
            ======================================================== */}
        <div ref={containerRef} className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Dynamic Laser Connector Beam (Visible on LG screens) */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-30 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="laser-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
                <stop offset="25%" stopColor="#00f0ff" stopOpacity="0.95" />
                <stop offset="75%" stopColor="#38bdf8" stopOpacity="1" />
                <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.9" />
              </linearGradient>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {beamData.path && (
              <>
                {/* Wide soft beam blur */}
                <path
                  d={beamData.path}
                  fill="none"
                  stroke="#00f0ff"
                  strokeWidth="6"
                  opacity="0.3"
                  filter="url(#glow)"
                />
                {/* Crisp luminous core laser beam */}
                <path
                  d={beamData.path}
                  fill="none"
                  stroke="url(#laser-glow)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Animated Photon Pulse Traveling along the Beam */}
                <circle r="3.5" fill="#ffffff" filter="url(#glow)">
                  <animateMotion path={beamData.path} dur="2s" repeatCount="indefinite" />
                </circle>

                {/* Glowing terminal node on the active card */}
                <circle
                  cx={beamData.targetX}
                  cy={beamData.targetY}
                  r="5"
                  fill="#00f0ff"
                  filter="url(#glow)"
                />
              </>
            )}
          </svg>

          {/* ========================================================
              LEFT COLUMN: FULL-BODY STANDING CYBER ANDROID WITH AURA
              ======================================================== */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center lg:sticky lg:top-28">
            <div className="relative w-64 sm:w-72 lg:w-80 flex flex-col items-center">
              
              {/* Radial Cyber Aura Behind Android */}
              <div 
                className="absolute inset-0 w-full h-full pointer-events-none animate-cyborg-aura"
                style={{
                  background: 'radial-gradient(circle, rgba(0, 240, 255, 0.45) 0%, rgba(139, 92, 246, 0.25) 50%, transparent 75%)',
                  filter: 'blur(45px)',
                }}
              ></div>

              {/* Full-Body Cybernetic Android */}
              <div className="relative z-10 transition-transform duration-500 hover:scale-105">
                <img
                  ref={robotImgRef}
                  onLoad={() => {
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new Event('resize'));
                    }
                  }}
                  src="/faq_robot.webp"
                  alt="SHIFIT LABS Autonomous Cyber Android"
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="700"
                  className="w-full h-auto object-contain block filter drop-shadow-[0_25px_45px_rgba(0,0,0,0.95)] drop-shadow-[0_0_35px_rgba(0,210,255,0.45)]"
                />

                {/* Laser Emitter Target Dot precisely centered on Android Cyber Arm Conduit */}
                <div 
                  ref={emitterRef}
                  className="absolute top-[39.7%] left-[69.2%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none z-30 flex items-center justify-center"
                >
                  <span className="w-4 h-4 rounded-full bg-cyan-400 animate-ping absolute opacity-60"></span>
                  <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#00f0ff] absolute"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff] relative z-10"></span>
                </div>
              </div>

              {/* Neon Ground Pedestal Glow beneath Android feet */}
              <div 
                className="w-48 sm:w-56 h-8 -mt-4 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse, rgba(0, 240, 255, 0.6) 0%, rgba(139, 92, 246, 0.3) 50%, transparent 80%)',
                  filter: 'blur(12px)',
                }}
              ></div>

              {/* High-Tech Telemetry Pill Under Android */}
              <div className="mt-3 px-4 py-1.5 rounded-full bg-dark-900/90 border border-cyan-400/40 backdrop-blur-xl shadow-xl shadow-black/80 flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-[11px] font-square font-semibold text-cyan-300 tracking-wider">
                  SYNAPSE_CORE // ACTIVE_TRANSMISSION
                </span>
                <span className="text-[10px] font-mono text-slate-500">v9.4</span>
              </div>

            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN: CYBER FAQ ACCORDION CARDS
              ======================================================== */}
          <div className="lg:col-span-7 space-y-4 relative">
            {faqItems.map((item) => {
              const isActive = activeId === item.id;

              return (
                <div
                  key={item.id}
                  ref={(el) => (cardRefs.current[item.id] = el)}
                  onClick={() => setActiveId(isActive ? null : item.id)}
                  className={`group relative rounded-2xl sm:rounded-3xl p-5 sm:p-6 transition-all duration-300 cursor-pointer overflow-hidden ${
                    isActive
                      ? 'bg-gradient-to-br from-[#06122c] to-[#040a1b] border-2 border-cyan-400 shadow-[0_0_35px_rgba(0,210,255,0.25)]'
                      : 'bg-dark-900/80 hover:bg-dark-900 border border-white/10 hover:border-cyan-400/40'
                  }`}
                >
                  {/* High-Tech Corner Bracket Accents (Matching Reference) */}
                  <div className="absolute top-3 right-3 text-[10px] font-mono text-cyan-400/50 pointer-events-none select-none">
                    :: ⌝
                  </div>
                  <div className="absolute bottom-2.5 left-3 text-[10px] font-mono text-cyan-400/30 pointer-events-none select-none">
                    ⌞
                  </div>

                  {/* Top Bar: Tag Pill + Accordion Toggle Icon */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`px-2.5 py-0.5 rounded-full text-[10px] font-square font-bold tracking-wider uppercase transition-colors ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                          : 'bg-white/[0.04] text-slate-400 border border-white/[0.06] group-hover:text-slate-200'
                      }`}>
                        {item.tag}
                      </div>

                      {isActive && (
                        <span className="text-[10px] font-square font-semibold text-cyan-400/80 tracking-widest hidden sm:inline">
                          [ {item.activeLabel} ]
                        </span>
                      )}
                    </div>

                    {/* Circular Action Toggle Button */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'bg-cyan-400 text-dark-950 shadow-[0_0_15px_#22d3ee] scale-105'
                        : 'bg-white/[0.06] text-slate-400 border border-white/10 group-hover:border-cyan-400/50 group-hover:text-white'
                    }`}>
                      {isActive ? (
                        <ChevronUp className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </div>
                  </div>

                  {/* Question Heading */}
                  <h3 className={`font-square font-bold text-base sm:text-lg tracking-tight leading-snug transition-colors ${
                    isActive ? 'text-white' : 'text-slate-200 group-hover:text-cyan-300'
                  }`}>
                    {item.question}
                  </h3>

                  {/* Expandable Answer Content */}
                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-cyan-400/20 animate-in fade-in slide-in-from-top-1 duration-200">
                      
                      {/* Diamond Accent Line (Matching User's Reference Exact Graphic) */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rotate-45 bg-cyan-400 shadow-[0_0_6px_#00f0ff]"></span>
                        <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/40 via-cyan-400/10 to-transparent"></div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        {item.answer}
                      </p>
                    </div>
                  )}

                </div>
              );
            })}

            {/* Small Floating Companion Robot Overlapping the Right Side of FAQ Cards */}
            <div className="hidden sm:block absolute -right-6 lg:-right-10 bottom-0 z-30 pointer-events-none">
              <div className="relative group pointer-events-auto">
                {/* Floating 3D Robot Overlapping Side */}
                <div className="relative w-28 sm:w-32 lg:w-36 animate-cyborg-float transition-all duration-300 hover:scale-110">
                  {/* Ambient Energy Glow */}
                  <div 
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle, rgba(0, 240, 255, 0.45) 0%, rgba(139, 92, 246, 0.25) 50%, transparent 80%)',
                      filter: 'blur(20px)',
                    }}
                  ></div>

                  <img
                    src="/story_robot.png"
                    alt="SHIFIT AI Assistant Robot"
                    className="w-full h-auto object-contain block filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.9)] drop-shadow-[0_0_20px_rgba(0,210,255,0.45)]"
                  />

                  {/* Little Telemetry Pill */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-dark-950/95 border border-cyan-400/40 text-[9px] font-square font-bold text-cyan-300 shadow-md">
                    AI_BOT // ONLINE
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
