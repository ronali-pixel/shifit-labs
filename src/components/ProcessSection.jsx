import React from 'react';

export default function ProcessSection({ steps, categoryName }) {
  const defaultSteps = [
    { step: '01', title: 'Discover', desc: 'Understanding your vision, business model, user requirements, and technical constraints.' },
    { step: '02', title: 'Plan', desc: 'Structuring architectural blueprints, feature milestones, and risk mitigation strategies.' },
    { step: '03', title: 'Design', desc: 'Crafting user-centric interfaces, design systems, and validating interaction ergonomics.' },
    { step: '04', title: 'Develop / Produce', desc: 'Clean, modular engineering and high-fidelity production with strict quality gates.' },
    { step: '05', title: 'Deliver / Launch', desc: 'Staged deployment, performance benchmarking, security hardening, and public release.' },
    { step: '06', title: 'Support', desc: 'Continuous telemetry monitoring, proactive optimization, and ongoing technical advisory.' }
  ];

  const activeSteps = steps && steps.length > 0 ? steps : defaultSteps;

  return (
    <section className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 font-heading">
            OUR METHODOLOGY
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white mt-2">
            The {categoryName || 'SHIFIT'} Delivery Lifecycle
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mt-2">
            A disciplined, transparent six-stage workflow engineered to eliminate ambiguity and guarantee exceptional project execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeSteps.map((s, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-dark-900/60 border border-white/[0.08] hover:border-blue-500/30 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-extrabold text-2xl text-slate-600 group-hover:text-blue-400 transition-colors">
                  {s.step}
                </span>
                <span className="w-2 h-2 rounded-full bg-blue-500/40 group-hover:bg-blue-400 group-hover:scale-125 transition-all"></span>
              </div>
              <h3 className="font-heading font-semibold text-lg text-white mb-2">
                {s.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
