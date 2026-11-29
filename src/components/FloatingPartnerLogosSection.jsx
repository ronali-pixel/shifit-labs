import React, { useState } from 'react';
import { usePartners } from '../context/PartnerContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { ExternalLink, Sparkles, Settings, Handshake } from 'lucide-react';

export default function FloatingPartnerLogosSection() {
  const { partners } = usePartners();
  const { isAuthenticated } = useAuth();
  const [hoveredId, setHoveredId] = useState(null);

  // Filter active partners only
  const activePartners = partners.filter(p => p.active !== false);

  // Duplicate for seamless infinite marquee loop
  const marqueeItems = activePartners.length > 0 
    ? [...activePartners, ...activePartners, ...activePartners, ...activePartners] 
    : [];

  return (
    <section className="relative py-14 lg:py-20 bg-[#020512] overflow-hidden select-none">
      
      {/* ========================================================
          BACKGROUND AMBIENT ATMOSPHERE & NEON GLOWS
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Radial glows */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[650px] h-[320px] bg-cyan-600/10 rounded-full blur-[140px]"></div>
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[650px] h-[320px] bg-violet-600/10 rounded-full blur-[140px]"></div>

        {/* Faint Cyber Perspective Grid */}
        <div 
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, transparent 80%)'
          }}
        ></div>
      </div>

      {/* ========================================================
          HEADER / SECTION TOPIC (Matching User's Reference)
          [ 🤝 CLIENT PARTNERSHIPS ]
          TRUSTED BY EMERGING & ESTABLISHED BRANDS
          ======================================================== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8 lg:mb-12">
        
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-md mb-3 shadow-[0_0_20px_rgba(0,240,255,0.15)]">
          <span className="text-sm">🤝</span>
          <span className="text-[11px] font-square font-bold tracking-widest uppercase text-cyan-300">
            CLIENT PARTNERSHIPS
          </span>
        </div>

        {/* Headline matching user's image */}
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-black text-white tracking-wider uppercase">
          TRUSTED BY EMERGING &amp; ESTABLISHED BRANDS
        </h2>

        {/* Admin Quick Action Button (Visible if logged in) */}
        {isAuthenticated && (
          <div className="mt-3">
            <Link
              to="/admin/dashboard?tab=partners"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-[11px] font-mono font-bold text-cyan-300 transition-all shadow-md"
            >
              <Settings className="w-3.5 h-3.5 animate-spin" />
              <span>Admin: Manage Partner Logos</span>
            </Link>
          </div>
        )}
      </div>

      {/* ========================================================
          THE FLOATING HORIZON LINE & LARGE CIRCULAR LOGO CONVEYOR
          ======================================================== */}
      <div className="relative w-full py-6 overflow-hidden group">
        
        {/* 1. Master Glowing Centerline Running Directly Behind the Floating Logos */}
        <div className="absolute top-[42%] left-0 right-0 -translate-y-1/2 pointer-events-none z-0">
          {/* Broad Neon Glow Aura */}
          <div className="w-full h-10 bg-gradient-to-r from-transparent via-cyan-500/15 via-sky-400/20 to-transparent blur-md"></div>
          {/* Crisp Laser Wire */}
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 via-sky-300 via-violet-400 to-transparent shadow-[0_0_18px_#00f0ff]"></div>
          {/* Animated Travelling Spark */}
          <div className="absolute top-1/2 left-0 w-36 h-1 -translate-y-1/2 bg-gradient-to-r from-transparent via-white to-transparent blur-[1px] animate-[marquee_8s_linear_infinite]"></div>
        </div>

        {/* 2. Side Vignettes for Smooth Infinite Fade Effect */}
        <div className="absolute inset-y-0 left-0 w-24 sm:w-44 bg-gradient-to-r from-[#020512] via-[#020512]/90 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 sm:w-44 bg-gradient-to-l from-[#020512] via-[#020512]/90 to-transparent z-20 pointer-events-none"></div>

        {/* 3. Infinite Floating Marquee Stream with Large Circular Pods */}
        {activePartners.length === 0 ? (
          <div className="text-center py-6 text-xs font-mono text-slate-500">
            No partner companies active. Add them in the Admin Dashboard.
          </div>
        ) : (
          <div className="flex w-max items-center gap-8 sm:gap-12 animate-floating-marquee group-hover:[animation-play-state:paused] py-4 px-6">
            {marqueeItems.map((partner, index) => {
              const isHovered = hoveredId === `${partner.id}-${index}`;
              const accentColor = partner.accentColor || '#00F0FF';

              const CardContent = (
                <div
                  onMouseEnter={() => setHoveredId(`${partner.id}-${index}`)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="flex flex-col items-center justify-center cursor-pointer group/pod"
                  style={{
                    transform: isHovered ? 'translateY(-8px) scale(1.08)' : 'translateY(0) scale(1)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {/* Large Circular Floating Logo Pod */}
                  <div
                    className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full p-4 sm:p-5 flex items-center justify-center transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.96)',
                      border: `2px solid ${isHovered ? accentColor : 'rgba(255, 255, 255, 0.4)'}`,
                      boxShadow: isHovered
                        ? `0 15px 35px rgba(0, 0, 0, 0.85), 0 0 35px ${accentColor}70`
                        : '0 10px 25px rgba(0, 0, 0, 0.5), 0 0 15px rgba(0, 240, 255, 0.15)',
                    }}
                  >
                    {/* Floating Levitation Shadow Underneath */}
                    <div 
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4/5 h-3 rounded-full opacity-0 transition-opacity duration-300 pointer-events-none"
                      style={{
                        opacity: isHovered ? 0.8 : 0,
                        background: `radial-gradient(ellipse, ${accentColor}90 0%, transparent 75%)`,
                        filter: 'blur(8px)'
                      }}
                    ></div>

                    {/* Prominent Large Logo Image */}
                    {partner.logoUrl ? (
                      <img
                        src={partner.logoUrl}
                        alt={`${partner.name} logo`}
                        className="w-full h-full object-contain filter contrast-110 transition-transform duration-300 group-hover/pod:scale-110"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = `<span class="font-square font-black text-slate-900 text-xl sm:text-2xl">${partner.name.slice(0, 2).toUpperCase()}</span>`;
                        }}
                      />
                    ) : (
                      <span className="font-square font-black text-slate-900 text-xl sm:text-2xl">
                        {partner.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}

                    {/* Subtle External Link Pin Indicator (on hover) */}
                    {partner.websiteUrl && (
                      <div 
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center opacity-0 group-hover/pod:opacity-100 transition-opacity shadow-md"
                        title="Visit company website"
                      >
                        <ExternalLink className="w-2.5 h-2.5 text-cyan-400" />
                      </div>
                    )}
                  </div>

                  {/* Clean, Subtle Single-Line Brand Name Underneath */}
                  <span 
                    className="text-[10px] sm:text-[11px] font-square font-bold uppercase tracking-wider text-center mt-3 block truncate max-w-[120px] transition-colors duration-200"
                    style={{
                      color: isHovered ? '#ffffff' : '#94a3b8'
                    }}
                  >
                    {partner.name}
                  </span>
                </div>
              );

              return partner.websiteUrl ? (
                <a
                  key={`${partner.id}-${index}`}
                  href={partner.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block no-underline shrink-0"
                >
                  {CardContent}
                </a>
              ) : (
                <div key={`${partner.id}-${index}`} className="shrink-0">
                  {CardContent}
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ========================================================
          BOTTOM TELEMETRY STATUS BAR
          ======================================================== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 flex items-center justify-center text-[10px] sm:text-[11px] font-mono text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>HOVER ANY LOGO TO PAUSE STREAM &bull; CLICK TO VISIT WEBSITE</span>
        </div>
      </div>

    </section>
  );
}
