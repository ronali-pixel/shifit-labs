import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqSection({ faqs, categoryName }) {
  const [openIndex, setOpenIndex] = useState(0);

  const defaultFaqs = [
    {
      q: 'How do you structure project scope and pricing?',
      a: 'We evaluate projects based on architectural complexity, deliverables, and required milestones. After an initial discovery session, we provide a detailed proposal outlining scope, phases, and transparent milestone costs.'
    },
    {
      q: 'How are revisions and design iterations handled?',
      a: 'We work iteratively with defined review milestones at the wireframe, visual design, and staging stages. This ensures feedback is incorporated early and systematically before final production.'
    },
    {
      q: 'What kind of support is available after project completion?',
      a: 'All deliveries include a dedicated post-launch stabilization warranty to address any unexpected issues, followed by flexible ongoing maintenance agreements for continuous improvements.'
    }
  ];

  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <section className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 font-heading">
            TRANSPARENCY &amp; CLARITY
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white mt-2">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2">
            Clear information about our deliverables, engagement models, timelines, and technical standards.
          </p>
        </div>

        <div className="space-y-3">
          {activeFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-dark-900/50 border border-white/[0.08] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-semibold text-sm sm:text-base text-white">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/[0.04] pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
