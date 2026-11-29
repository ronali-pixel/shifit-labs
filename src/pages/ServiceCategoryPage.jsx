import React, { useState, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Search, 
  Layers, 
  Sparkles,
  ChevronRight,
  Filter,
  Check,
  Code2,
  Globe,
  Layout,
  Palette,
  Gem,
  Megaphone,
  PlaySquare,
  Cpu,
  Server
} from 'lucide-react';
import { useServices } from '../context/ServicesContext';
import { getServiceImage } from '../data/serviceImages';
import Breadcrumbs from '../components/Breadcrumbs';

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
import ServiceDrawer from '../components/ServiceDrawer';
import ProcessSection from '../components/ProcessSection';
import FaqSection from '../components/FaqSection';
import FeaturedWorkSection from '../components/FeaturedWorkSection';
import CtaBanner from '../components/CtaBanner';

export default function ServiceCategoryPage() {
  const { slug } = useParams();
  const { getCategoryBySlug } = useServices();
  const category = getCategoryBySlug(slug);

  const [selectedService, setSelectedService] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'Available' | 'Planned'
  const [searchQuery, setSearchQuery] = useState('');

  const services = category?.services || [];

  const availableCount = useMemo(() => 
    services.filter(s => s.status === 'Available').length, 
    [services]
  );
  const plannedCount = useMemo(() => 
    services.filter(s => s.status === 'Planned').length, 
    [services]
  );

  const filteredServices = useMemo(() => {
    return services.filter(service => {
      const matchesStatus = 
        statusFilter === 'ALL' || service.status === statusFilter;
      const matchesSearch = 
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [services, statusFilter, searchQuery]);

  if (!category) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 font-heading">
            404 NOT FOUND
          </span>
          <h1 className="text-3xl font-bold font-heading text-white mt-3 mb-4">
            Category Not Found
          </h1>
          <p className="text-sm text-slate-400 mb-8">
            The service category you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
          >
            <span>Return to Services Overview</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const scrollToCatalogue = () => {
    const el = document.getElementById('service-catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative">
      {/* Background Ambient Lighting */}
      <div className="absolute top-20 left-1/3 -translate-x-1/2 w-[700px] h-[350px] ambient-glow-blue pointer-events-none opacity-25"></div>
      <div className="absolute top-48 right-10 w-[500px] h-[300px] ambient-glow-violet pointer-events-none opacity-20"></div>

      {/* ========================================================
          A. CATEGORY HERO SECTION
          ======================================================== */}
      <section className="pt-20 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Services', to: '/services' },
              { label: category.name }
            ]}
          />

          <div className="max-w-4xl">
            {/* Category Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-blue-400 font-heading">
                {category.eyebrow}
              </span>
            </div>

            {/* Large Creative Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white tracking-tight leading-[1.1] mb-6">
              {category.headline}
            </h1>

            {/* Category Introduction */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl mb-8">
              {category.shortDesc}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={scrollToCatalogue}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25 cursor-pointer"
              >
                <span>Explore {category.name} ({category.services.length})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to={`/quote?category=${category.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold text-slate-200 bg-dark-900/80 hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.25] transition-all"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          B. DETAILED SERVICE CATALOGUE
          ======================================================== */}
      <section id="service-catalogue" className="py-16 border-t border-white/[0.06] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header & Interactive Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 font-heading">
                SERVICE SPECIFICATIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white mt-1">
                Catalogue &amp; Deliverables
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-xl mt-1">
                Select any offering below to inspect architectural scope, technical deliverables, and prerequisite inputs.
              </p>
            </div>

            {/* Filter Tabs & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Bar */}
              <div className="relative min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Filter offerings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-dark-900/80 border border-white/[0.08] focus:border-blue-500/50 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all"
                />
              </div>

              {/* Status Filter Buttons */}
              <div className="inline-flex items-center p-1 rounded-xl bg-dark-900/80 border border-white/[0.08]">
                <button
                  onClick={() => setStatusFilter('ALL')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    statusFilter === 'ALL'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  All ({services.length})
                </button>
                <button
                  onClick={() => setStatusFilter('Available')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                    statusFilter === 'Available'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'text-slate-400 hover:text-emerald-300'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Available ({availableCount})
                </button>
                <button
                  onClick={() => setStatusFilter('Planned')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                    statusFilter === 'Planned'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'text-slate-400 hover:text-amber-300'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Planned ({plannedCount})
                </button>
              </div>
            </div>
          </div>

          {/* Service Cards Grid (Bento Style with Subtle Elevation) */}
          {filteredServices.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-dark-900/40 border border-white/[0.08]">
              <p className="text-sm text-slate-400">
                No services match your active filter "{searchQuery || statusFilter}".
              </p>
              <button
                onClick={() => { setStatusFilter('ALL'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-blue-400 hover:text-blue-300 underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredServices.map((service) => {
                const isAvailable = service.status === 'Available';
                const IconComponent = categoryIcons[category.slug] || Code2;
                const serviceImg = getServiceImage(service, category.slug, category);

                return (
                  <div
                    key={service.id}
                    className="group relative rounded-[28px] overflow-hidden bg-dark-900/90 border border-white/10 hover:border-cyan-400/50 shadow-xl hover:shadow-[0_20px_40px_rgba(0,210,255,0.18)] transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
                  >
                    {/* Top Bar: Title + Oval Status Badge + Circular Quick View Arrow Button */}
                    <div className="p-5 pb-4 flex items-center justify-between gap-3 bg-dark-900/95 backdrop-blur-md border-b border-white/[0.08] relative z-10">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {/* Oval / Pill Status Badge */}
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide shrink-0 ${
                          isAvailable
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                          {isAvailable ? 'Available' : 'Planned'}
                        </span>

                        <h3 className="font-heading font-semibold text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors tracking-tight truncate">
                          {service.title}
                        </h3>
                      </div>

                      {/* Oval / Circular Arrow Action Button */}
                      <button
                        onClick={() => setSelectedService(service)}
                        title={`View ${service.title} details`}
                        className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 group-hover:bg-cyan-400 group-hover:text-dark-950 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.35)] transition-all duration-300 group-hover:scale-110 cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>

                    {/* Middle Showcase Image with Floating Icon Badge & White Curved Bottom Box */}
                    <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-dark-950">
                      {/* Floating Circular Icon Badge Overlapping Top-Left of Image */}
                      <div className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full bg-dark-950/90 border border-cyan-400/50 text-cyan-400 shadow-xl flex items-center justify-center backdrop-blur-md group-hover:border-cyan-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>

                      {/* Category ID Chip */}
                      <div className="absolute top-4 right-4 z-20 px-2.5 py-0.5 rounded-full bg-dark-950/80 border border-white/10 backdrop-blur-md text-[10px] font-mono text-slate-300">
                        SHF-{category.slug.slice(0, 3).toUpperCase()}
                      </div>

                      {/* Background Showcase Photo for this exact service */}
                      <img
                        src={serviceImg}
                        alt={service.title}
                        onError={(e) => {
                          e.currentTarget.src = `/services/${category.slug}.jpg`;
                        }}
                        className="w-full h-full object-cover object-center filter brightness-90 contrast-105 group-hover:scale-108 transition-transform duration-700"
                      />

                      {/* Subtle Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent pointer-events-none"></div>

                      {/* Bottom Description Box with Curved Top-Right Shoulder (Matching User's Reference Exact Shape) */}
                      <div className="absolute bottom-0 left-0 right-7 sm:right-9 bg-white shadow-2xl rounded-tr-[32px] p-4 sm:p-5 z-20">
                        <p className="text-xs sm:text-[13px] text-slate-900 font-medium leading-relaxed line-clamp-2">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Card Actions & Deliverables Footer */}
                    <div className="p-5 pt-4 bg-dark-900/95 border-t border-white/[0.08] flex flex-col justify-between gap-3">
                      {/* Deliverables snippet (Top 3) */}
                      {service.deliverables && service.deliverables.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Key Deliverables:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {service.deliverables.slice(0, 3).map((item, idx) => (
                              <span 
                                key={idx} 
                                className="inline-flex items-center gap-1.5 text-[11px] font-mono bg-white/[0.05] text-slate-300 px-2.5 py-1 rounded-md border border-white/[0.05]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                                <span className="truncate max-w-[200px]">{item}</span>
                              </span>
                            ))}
                            {service.deliverables.length > 3 && (
                              <span className="text-[10px] text-slate-500 self-center italic">
                                +{service.deliverables.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Bottom Actions Bar */}
                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                        <button
                          onClick={() => setSelectedService(service)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors cursor-pointer"
                          aria-label={`View details for ${service.title}`}
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        {isAvailable ? (
                          <Link
                            to={`/quote?category=${category.slug}&service=${service.id}`}
                            className="px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-md shadow-cyan-500/20 transition-all transform hover:scale-105 active:scale-95"
                          >
                            Request
                          </Link>
                        ) : (
                          <span className="text-[10px] text-slate-500 italic">
                            Planned Roadmap
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          C. FEATURED WORK
          ======================================================== */}
      <FeaturedWorkSection categoryName={category.name} />

      {/* ========================================================
          D. OUR WORKING PROCESS
          ======================================================== */}
      <ProcessSection steps={category.process} categoryName={category.name} />

      {/* ========================================================
          E. FAQ ACCORDION
          ======================================================== */}
      <FaqSection faqs={category.faqs} categoryName={category.name} />

      {/* ========================================================
          F. FINAL CALL TO ACTION
          ======================================================== */}
      <CtaBanner />

      {/* ========================================================
          ACCESSIBLE SERVICE SPECIFICATION DRAWER
          ======================================================== */}
      <ServiceDrawer
        service={selectedService}
        category={category}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
