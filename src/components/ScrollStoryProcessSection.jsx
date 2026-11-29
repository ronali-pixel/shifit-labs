import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Compass, 
  Layers, 
  Code2, 
  Rocket, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  Cpu,
  Terminal,
  Activity,
  Globe,
  GitBranch,
  Check
} from 'lucide-react';

const stages = [
  {
    step: '01',
    name: 'Discover',
    tagline: 'Deep Technical Discovery & Requirements Analysis',
    eyebrow: 'STAGE 01 // EXPLORATION & SCOPE',
    desc: 'Understanding your business goals, target personas, legacy technical baselines, and feasibility constraints. We uncover blind spots early to ensure zero architectural ambiguity.',
    deliverables: ['Technical Feasibility Study', 'User Persona & Journey Maps', 'Architecture Scoping Matrix', 'Risk Mitigation Blueprint'],
    badge: 'STAGE VALIDATION // PASSED',
    accent: 'cyan',
    icon: Search
  },
  {
    step: '02',
    name: 'Plan',
    tagline: 'System Architecture & Contract Specifications',
    eyebrow: 'STAGE 02 // ARCHITECTURE & BLUEPRINTS',
    desc: 'Translating business requirements into hardened engineering blueprints. We define API contracts, database schemas, cloud infrastructure topology, and milestone sprint roadmaps.',
    deliverables: ['System Architecture Blueprint', 'Database Schema Models', 'REST / GraphQL API Contracts', 'Sprint Delivery Roadmap'],
    badge: 'BLUEPRINT SIGNED OFF',
    accent: 'blue',
    icon: Compass
  },
  {
    step: '03',
    name: 'Design',
    tagline: 'High-Fidelity Systems & Interactive Prototyping',
    eyebrow: 'STAGE 03 // ERGONOMIC DESIGN SYSTEMS',
    desc: 'Creating striking, high-contrast user interfaces with custom design systems, micro-interactions, and 120fps smooth animations that captivate users and elevate brand equity.',
    deliverables: ['Figma Design System & Tokens', 'High-Fidelity Wireframes', 'Clickable Interactive Prototype', 'Motion & Micro-Interaction Specs'],
    badge: 'DESIGN APPROVED',
    accent: 'fuchsia',
    icon: Layers
  },
  {
    step: '04',
    name: 'Develop / Produce',
    tagline: 'Test-Driven Modular Engineering & Strict Review',
    eyebrow: 'STAGE 04 // FULL-CYCLE ENGINEERING',
    desc: 'Writing clean, modular, production-ready code with automated test suites, strict peer code reviews, continuous CI/CD integration, and high-performance optimizations.',
    deliverables: ['Production Source Code', 'Automated Test Suites (Unit/E2E)', 'CI/CD Automated Deployment', 'Security Audit Report'],
    badge: 'TESTS: 100% PASSING',
    accent: 'cyan',
    icon: Code2
  },
  {
    step: '05',
    name: 'Deliver / Launch',
    tagline: 'Zero-Downtime Deployment & Production Release',
    eyebrow: 'STAGE 05 // INFRASTRUCTURE RELEASE',
    desc: 'Executing rigorous staging validation, security hardening, database migration, and zero-downtime global cloud deployment with telemetry monitors on standby.',
    deliverables: ['Zero-Downtime Live Release', 'Global CDN & DNS Routing', 'Database Migration Verification', 'Release Playbook & Runbooks'],
    badge: 'SYSTEM STATUS: 200 OK',
    accent: 'blue',
    icon: Rocket
  },
  {
    step: '06',
    name: 'Support',
    tagline: 'Telemetry Profiling, Warranty & Continuous Scaling',
    eyebrow: 'STAGE 06 // 24/7 SLA GOVERNANCE',
    desc: 'Post-launch 60-day stabilization warranty backed by real-time latency profiling, continuous error tracing, proactive security patching, and ongoing feature expansion.',
    deliverables: ['60-Day Stabilization Warranty', 'Real-Time Uptime Telemetry', 'Scheduled Security Updates', 'Iterative Feature Scaling'],
    badge: '99.99% UPTIME GUARANTEE',
    accent: 'purple',
    icon: ShieldCheck
  }
];

export default function ScrollStoryProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);

  // Scroll spy: updates active step based on viewport position
  useEffect(() => {
    const observers = [];
    stepRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(index);
          }
        },
        {
          rootMargin: '-20% 0px -40% 0px',
          threshold: 0.3
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const scrollToStep = (index) => {
    setActiveStep(index);
    if (stepRefs.current[index]) {
      stepRefs.current[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const currentStage = stages[activeStep] || stages[0];

  return (
    <section className="py-24 relative z-10 bg-dark-950 border-b border-white/[0.08] overflow-hidden">
      
      {/* Background Cybernetic Ambient Glows */}
      <div className="absolute top-1/4 -left-20 w-[600px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-[600px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================
            HEADER
            ======================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-xs font-square font-bold uppercase tracking-widest text-cyan-400">
              HOW WE WORK // METHODOLOGY
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Engineering Rigor from{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-fuchsia-400 bg-clip-text text-transparent">
              Concept to Launch
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed font-normal">
            Every project follows our structured 6-stage delivery framework, engineered to guarantee zero ambiguity and exceptional production quality.
          </p>
        </div>

        {/* Quick Stage Navigation Pills Bar */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-16">
          {stages.map((stage, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={stage.step}
                onClick={() => scrollToStep(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-square font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.5)] scale-105'
                    : 'bg-dark-900/80 text-slate-400 hover:text-white border border-white/10 hover:border-cyan-400/40'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-slate-500'}`}></span>
                <span>{stage.step}. {stage.name}</span>
              </button>
            );
          })}
        </div>

        {/* ========================================================
            SCROLL-BASED STORYTELLING LAYOUT
            Left Column: Sticky Interactive Visual Stage Console
            Right Column: Scrolling Chapters
            ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* ========================================================
              STICKY VISUAL ILLUSTRATION CONSOLE (LEFT)
              ======================================================== */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative rounded-3xl bg-dark-900/90 border border-cyan-400/30 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl shadow-black/80 overflow-hidden">
              
              {/* Corner Tech Brackets */}
              <div className="absolute top-3 left-4 text-[10px] font-mono text-cyan-400/40 select-none">
                SYS_CONSOLE // STAGE_{currentStage.step}
              </div>
              <div className="absolute top-3 right-4 text-[10px] font-mono text-cyan-400/40 select-none">
                [ 120FPS_READY ]
              </div>

              {/* Console Top Telemetry Bar */}
              <div className="flex items-center justify-between pt-4 pb-4 border-b border-white/[0.08] mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 flex items-center justify-center">
                    <currentStage.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-square font-bold text-cyan-400 uppercase tracking-widest">
                      {currentStage.eyebrow}
                    </div>
                    <div className="font-square font-extrabold text-lg text-white">
                      Stage {currentStage.step}: {currentStage.name}
                    </div>
                  </div>
                </div>

                <div className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-[10px] font-square font-bold text-cyan-300">
                  {currentStage.badge}
                </div>
              </div>

              {/* ========================================================
                  DYNAMIC STAGE ILLUSTRATION ARTWORK
                  ======================================================== */}
              <div className="relative h-64 sm:h-72 w-full rounded-2xl bg-[#030816] border border-white/10 overflow-hidden flex items-center justify-center p-6">
                
                {/* Stage 01: Discover (Radar & Telemetry Scan) */}
                {activeStep === 0 && (
                  <div className="relative w-full h-full flex items-center justify-center animate-in fade-in zoom-in duration-300">
                    {/* Concentric Radar Rings */}
                    <div className="absolute w-52 h-52 rounded-full border border-cyan-400/20"></div>
                    <div className="absolute w-36 h-36 rounded-full border border-cyan-400/30"></div>
                    <div className="absolute w-20 h-20 rounded-full border border-cyan-400/40"></div>
                    
                    {/* Rotating Radar Sweep */}
                    <div className="absolute w-52 h-52 rounded-full overflow-hidden animate-[spin_4s_linear_infinite] pointer-events-none">
                      <div className="w-1/2 h-1/2 bg-gradient-to-br from-cyan-400/40 to-transparent origin-bottom-right"></div>
                    </div>

                    {/* Central Target Orb */}
                    <div className="relative z-10 w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 flex items-center justify-center shadow-[0_0_20px_#00f0ff]">
                      <Search className="w-6 h-6 animate-pulse" />
                    </div>

                    {/* Floating Target Nodes */}
                    <div className="absolute top-4 left-6 px-2.5 py-1 rounded-md bg-dark-900/90 border border-cyan-400/40 text-[9px] font-square text-cyan-300 shadow-md">
                      ● PERSONA_SYNTHESIS
                    </div>
                    <div className="absolute bottom-4 right-6 px-2.5 py-1 rounded-md bg-dark-900/90 border border-cyan-400/40 text-[9px] font-square text-cyan-300 shadow-md">
                      ● SCOPE_FEASIBILITY: 99.8%
                    </div>
                  </div>
                )}

                {/* Stage 02: Plan (Architectural Blueprints & Contracts) */}
                {activeStep === 1 && (
                  <div className="relative w-full h-full flex flex-col justify-center gap-3 animate-in fade-in zoom-in duration-300">
                    <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-blue-500/10 border border-blue-400/30">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-blue-400" />
                        <span className="text-xs font-mono text-blue-200">API_CONTRACT_SCHEMA.ts</span>
                      </div>
                      <span className="text-[10px] font-square font-bold text-blue-400">REST &bull; GRAPHQL</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-3 rounded-xl bg-dark-900 border border-white/10">
                        <div className="text-[10px] font-mono text-slate-400">MICROSERVICES</div>
                        <div className="font-square font-bold text-white text-sm mt-0.5">Decoupled</div>
                      </div>
                      <div className="p-3 rounded-xl bg-blue-500/20 border border-blue-400/40">
                        <div className="text-[10px] font-mono text-blue-300">DATA_SCHEMAS</div>
                        <div className="font-square font-bold text-blue-200 text-sm mt-0.5">PostgreSQL</div>
                      </div>
                      <div className="p-3 rounded-xl bg-dark-900 border border-white/10">
                        <div className="text-[10px] font-mono text-slate-400">SPRINT_WEEKS</div>
                        <div className="font-square font-bold text-white text-sm mt-0.5">Agile 2-Wk</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-2">
                      <span>BLUEPRINT // v2.4</span>
                      <span className="text-blue-400 font-semibold">&bull; SIGNED OFF BY ARCHITECT</span>
                    </div>
                  </div>
                )}

                {/* Stage 03: Design (Ergonomic UI & Design Tokens) */}
                {activeStep === 2 && (
                  <div className="relative w-full h-full flex flex-col justify-center animate-in fade-in zoom-in duration-300">
                    {/* Simulated Figma / UI Canvas */}
                    <div className="p-4 rounded-2xl bg-dark-900/90 border border-fuchsia-500/30 shadow-xl shadow-fuchsia-500/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                          <span className="text-[10px] font-square font-bold text-fuchsia-300 ml-2">DESIGN_SYSTEM // 120FPS</span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-400">FIGMA_PROTOTYPE</span>
                      </div>

                      <div className="grid grid-cols-4 gap-2">
                        <div className="h-7 rounded-lg bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-[9px] font-mono text-cyan-300">#00F0FF</div>
                        <div className="h-7 rounded-lg bg-fuchsia-400/20 border border-fuchsia-400/40 flex items-center justify-center text-[9px] font-mono text-fuchsia-300">#D946EF</div>
                        <div className="h-7 rounded-lg bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-[9px] font-mono text-blue-300">#3B82F6</div>
                        <div className="h-7 rounded-lg bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-[9px] font-mono text-purple-300">#8B5CF6</div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between text-xs">
                        <span className="text-white font-square font-semibold">Interactive Clickable Prototype</span>
                        <span className="px-2 py-0.5 rounded-md bg-fuchsia-500/20 text-fuchsia-300 text-[10px] font-bold">READY</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage 04: Develop (Code Terminal & Test Suites) */}
                {activeStep === 3 && (
                  <div className="relative w-full h-full flex flex-col justify-center animate-in fade-in zoom-in duration-300">
                    <div className="p-4 rounded-2xl bg-dark-900 border border-cyan-400/40 font-mono text-xs space-y-2">
                      <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-2 text-[10px]">
                        <span className="flex items-center gap-1.5 text-cyan-400">
                          <GitBranch className="w-3.5 h-3.5" />
                          <span>main &bull; commit: c7e81a</span>
                        </span>
                        <span>NODE v22 / TS 5.4</span>
                      </div>

                      <div className="text-cyan-300 leading-tight">
                        <span className="text-fuchsia-400">const</span> service = <span className="text-blue-400">await</span> ShifitEngine.<span className="text-yellow-300">buildModule</span>();
                      </div>
                      <div className="text-slate-400 leading-tight">
                        &gt; Running automated test suites...
                      </div>
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-[11px] pt-1">
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>TESTS: 48/48 PASSED (100% CODE COVERAGE)</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage 05: Deliver (Cloud Global Launch) */}
                {activeStep === 4 && (
                  <div className="relative w-full h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border-2 border-blue-400 text-blue-300 flex items-center justify-center shadow-[0_0_30px_#3b82f6] mb-3">
                      <Rocket className="w-8 h-8 animate-bounce-slow" />
                    </div>

                    <div className="font-square font-extrabold text-white text-base">
                      ZERO-DOWNTIME LIVE DEPLOYMENT
                    </div>
                    <div className="text-[11px] font-mono text-cyan-300 mt-1">
                      GLOBAL CDN &bull; MULTI-REGION &bull; STATUS 200 OK
                    </div>

                    <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400 mt-3">
                      <span className="text-emerald-400">&bull; US-EAST: 8ms</span>
                      <span className="text-emerald-400">&bull; EU-CENTRAL: 12ms</span>
                      <span className="text-emerald-400">&bull; AP-SOUTH: 14ms</span>
                    </div>
                  </div>
                )}

                {/* Stage 06: Support (Telemetry Profiling & 99.99% Uptime) */}
                {activeStep === 5 && (
                  <div className="relative w-full h-full flex flex-col justify-center gap-3 animate-in fade-in zoom-in duration-300">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-purple-500/10 border border-purple-400/30">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-purple-400 animate-pulse" />
                        <span className="text-xs font-mono text-purple-200">REAL-TIME TELEMETRY</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">HEALTHY</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="p-3 rounded-xl bg-dark-900 border border-white/10">
                        <div className="text-[10px] font-mono text-slate-400">UPTIME SLA</div>
                        <div className="font-square font-extrabold text-white text-lg text-emerald-400 mt-0.5">99.99%</div>
                      </div>
                      <div className="p-3 rounded-xl bg-dark-900 border border-white/10">
                        <div className="text-[10px] font-mono text-slate-400">WARRANTY</div>
                        <div className="font-square font-extrabold text-white text-lg text-cyan-400 mt-0.5">60 Days</div>
                      </div>
                    </div>

                    <div className="text-center text-[10px] font-mono text-slate-400">
                      24/7 PROACTIVE MONITORING &bull; SECURE BACKUPS ACTIVE
                    </div>
                  </div>
                )}

              </div>

              {/* Console Footnote */}
              <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-300 font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Interactive Delivery Pipeline</span>
                </span>
                <span className="font-mono text-slate-500">
                  STEP {activeStep + 1} OF 6
                </span>
              </div>

            </div>
          </div>

          {/* ========================================================
              SCROLLING CHAPTERS LIST (RIGHT)
              ======================================================== */}
          <div className="lg:col-span-6 space-y-8">
            {stages.map((stage, idx) => {
              const isActive = activeStep === idx;

              return (
                <div
                  key={stage.step}
                  ref={(el) => (stepRefs.current[idx] = el)}
                  onClick={() => scrollToStep(idx)}
                  className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-br from-[#07132e] to-[#040a1b] border-2 border-cyan-400 shadow-[0_0_35px_rgba(0,210,255,0.22)] scale-[1.02]'
                      : 'bg-dark-900/60 hover:bg-dark-900/90 border border-white/10 hover:border-cyan-400/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  {/* Step Eyebrow & Number */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-square font-bold tracking-wider uppercase ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                          : 'bg-white/[0.04] text-slate-400 border border-white/[0.06]'
                      }`}>
                        STAGE {stage.step}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {stage.tagline}
                      </span>
                    </div>

                    <span className={`font-square font-extrabold text-3xl transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-700'
                    }`}>
                      {stage.step}
                    </span>
                  </div>

                  {/* Stage Headline */}
                  <h3 className="font-square font-bold text-xl sm:text-2xl text-white mb-3">
                    {stage.name}
                  </h3>

                  {/* Stage Description Narrative */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {stage.desc}
                  </p>

                  {/* Key Deliverables Matrix */}
                  <div className="space-y-2 pt-4 border-t border-white/[0.08]">
                    <div className="text-[11px] font-square font-bold uppercase tracking-wider text-cyan-400 mb-2">
                      Key Stage Deliverables:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {stage.deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>

    </section>
  );
}
