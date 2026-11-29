import React from 'react';
import AboutInnovationLabSection from './about/AboutInnovationLabSection';

/**
 * AboutHeaderSection wrapper that embeds the full 3D Innovation Laboratory
 * Preserves component interface for both HomePage and AboutPage
 */
export default function AboutHeaderSection({ standalone = false }) {
  return (
    <section id="about" className="relative">
      <AboutInnovationLabSection />
    </section>
  );
}
