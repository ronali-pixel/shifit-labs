import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Copy,
  Info,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import { useServices } from '../context/ServicesContext';
import Breadcrumbs from '../components/Breadcrumbs';

const WHATSAPP_NUMBER = '94706157662'; // Target: +94 706157662

export default function QuotePage() {
  const { serviceCategories } = useServices();
  const [searchParams] = useSearchParams();
  const prefillCategorySlug = searchParams.get('category') || '';
  const prefillServiceId = searchParams.get('service') || '';

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    categorySlug: prefillCategorySlug,
    serviceId: prefillServiceId,
    description: '',
    budgetRange: '',
    preferredDeadline: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState(null);
  const [copied, setCopied] = useState(false);

  // Sync when searchParams change
  useEffect(() => {
    if (prefillCategorySlug) {
      setFormData(prev => ({
        ...prev,
        categorySlug: prefillCategorySlug,
        serviceId: prefillServiceId || prev.serviceId
      }));
    }
  }, [prefillCategorySlug, prefillServiceId]);

  // Selected Category Object
  const currentCategory = serviceCategories.find(c => c.slug === formData.categorySlug);
  const availableServices = currentCategory ? currentCategory.services : [];
  const currentService = availableServices.find(s => s.id === formData.serviceId);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      // Reset service if category changes
      if (name === 'categorySlug') {
        updated.serviceId = '';
      }
      return updated;
    });

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Valid business email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.categorySlug) {
      newErrors.categorySlug = 'Please select a primary service category';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Please provide brief details about your project needs';
    } else if (formData.description.trim().length < 20) {
      newErrors.description = 'Please provide at least 20 characters describing your project';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form Submission Handler -> Dispatches directly to WhatsApp +94 706157662
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const categoryName = currentCategory?.name || formData.categorySlug || 'General Inquiry';
    const serviceTitle = currentService?.title || formData.serviceId || 'Comprehensive Consultation';

    // Construct professional WhatsApp formatted message
    const message = 
      `*🚀 NEW CLIENT INQUIRY — SHIFIT LABS*\n\n` +
      `👤 *Client Name:* ${formData.fullName.trim()}\n` +
      `📧 *Email:* ${formData.email.trim()}\n` +
      `📱 *Phone:* ${formData.phone.trim() || 'Not provided'}\n\n` +
      `📂 *Category:* ${categoryName}\n` +
      `🛠️ *Service:* ${serviceTitle}\n` +
      `💰 *Budget Range:* ${formData.budgetRange || 'Flexible / Discussion'}\n` +
      `⏱️ *Target Timeline:* ${formData.preferredDeadline || 'Flexible'}\n\n` +
      `📝 *Project Overview:*\n${formData.description.trim()}\n\n` +
      `🌐 _Dispatched directly from SHIFIT LABS web portal_`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedWhatsAppUrl(waUrl);

      // Open WhatsApp directly in new window / tab
      try {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } catch (err) {
        console.warn('Popup blocked, client can use direct button:', err);
      }
    }, 300);
  };

  const copyPayload = () => {
    if (submittedWhatsAppUrl) {
      navigator.clipboard.writeText(decodeURIComponent(submittedWhatsAppUrl.split('text=')[1] || ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative pt-20 pb-24">
      {/* Ambient background glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] ambient-glow-blue pointer-events-none opacity-20"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: 'Services', to: '/services' },
            { label: 'Request a Quote' }
          ]}
        />

        {/* Page Header */}
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-blue-400 font-heading">
              PROJECT CONSULTATION
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
            Request a Service Quote
          </h1>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed">
            Tell us about your business goals, target timelines, and technical requirements. We will review your scope and provide a transparent, milestone-driven proposal.
          </p>
        </div>

        {/* ========================================================
            WHATSAPP DISPATCH SUCCESS CONFIRMATION
            ======================================================== */}
        {submittedWhatsAppUrl && (
          <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-md animate-in fade-in duration-300">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-heading font-semibold text-lg text-white">
                    Inquiry Dispatched to WhatsApp!
                  </h3>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold">
                    Target: +94 706157662
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-200/90 mt-2 leading-relaxed">
                  Your project specifications have been formatted and directed to our official WhatsApp line (+94 706157662). If WhatsApp did not open automatically, click the direct button below to send your message:
                </p>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={submittedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/30 transition-all transform hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open in WhatsApp Now</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={copyPayload}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium text-slate-300 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'Copied Message!' : 'Copy WhatsApp Message'}</span>
                  </button>

                  <button
                    onClick={() => setSubmittedWhatsAppUrl(null)}
                    className="inline-flex items-center text-xs text-slate-400 hover:text-white transition-colors ml-auto"
                  >
                    <span>Edit / Send Another</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            FORM CONTAINER (Bento Glass Card)
            ======================================================== */}
        <div className="rounded-3xl bg-dark-900/60 border border-white/[0.1] backdrop-blur-xl p-6 sm:p-10 shadow-2xl shadow-black/50">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">

            {/* Row 1: Contact Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-heading">
                  Full Name <span className="text-blue-400">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Alexander Vance"
                  className={`w-full px-4 py-3 rounded-xl bg-dark-950/70 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                    errors.fullName 
                      ? 'border-rose-500/80 focus:ring-1 focus:ring-rose-500' 
                      : 'border-white/[0.1] focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-heading">
                  Business Email <span className="text-blue-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alexander@company.com"
                  className={`w-full px-4 py-3 rounded-xl bg-dark-950/70 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                    errors.email 
                      ? 'border-rose-500/80 focus:ring-1 focus:ring-rose-500' 
                      : 'border-white/[0.1] focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Row 2: Phone / WhatsApp (Optional) */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-heading">
                Phone / WhatsApp <span className="text-slate-500 text-[10px] lowercase">(optional)</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-xl bg-dark-950/70 border border-white/[0.1] focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
              />
            </div>

            {/* Row 3: Service Category & Specific Service */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-heading">
                  Service Category <span className="text-blue-400">*</span>
                </label>
                <select
                  name="categorySlug"
                  value={formData.categorySlug}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-dark-950/90 border text-sm text-white focus:outline-none transition-all ${
                    errors.categorySlug 
                      ? 'border-rose-500/80 focus:ring-1 focus:ring-rose-500' 
                      : 'border-white/[0.1] focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60'
                  }`}
                >
                  <option value="" className="bg-dark-900 text-slate-400">Select a category...</option>
                  {serviceCategories.map(cat => (
                    <option key={cat.slug} value={cat.slug} className="bg-dark-900 text-white">
                      {cat.name}
                    </option>
                  ))}
                </select>
                {errors.categorySlug && (
                  <p className="mt-1 text-xs text-rose-400">{errors.categorySlug}</p>
                )}
              </div>

              {/* Specific Service Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-heading">
                  Specific Service <span className="text-slate-500 text-[10px] lowercase">(optional)</span>
                </label>
                <select
                  name="serviceId"
                  value={formData.serviceId}
                  onChange={handleChange}
                  disabled={!formData.categorySlug}
                  className="w-full px-4 py-3 rounded-xl bg-dark-950/90 border border-white/[0.1] focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 text-sm text-white focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="" className="bg-dark-900 text-slate-400">
                    {formData.categorySlug ? 'Select specific offering (or general inquiry)...' : 'Choose a category first...'}
                  </option>
                  {availableServices.map(srv => (
                    <option key={srv.id} value={srv.id} className="bg-dark-900 text-white">
                      {srv.title} {srv.status === 'Planned' ? '(Planned)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Planned Service Notice */}
            {currentService && currentService.status === 'Planned' && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <p className="text-xs text-amber-300">
                  <span className="font-semibold">{currentService.title}</span> is part of our upcoming expansion roadmap. Submitting an inquiry places your project in priority queuing for initial rollout.
                </p>
              </div>
            )}

            {/* Row 4: Project Description */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-heading">
                Project Scope &amp; Requirements <span className="text-blue-400">*</span>
              </label>
              <textarea
                name="description"
                rows={5}
                value={formData.description}
                onChange={handleChange}
                placeholder="Outline your project objectives, target deliverables, business context, and any specific technical or architectural considerations..."
                className={`w-full px-4 py-3 rounded-xl bg-dark-950/70 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all resize-y ${
                  errors.description 
                    ? 'border-rose-500/80 focus:ring-1 focus:ring-rose-500' 
                    : 'border-white/[0.1] focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60'
                }`}
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-400">{errors.description}</p>
              )}
            </div>

            {/* Row 5: Budget Range & Preferred Deadline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Budget Range */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-heading">
                  Estimated Budget Range <span className="text-slate-500 text-[10px] lowercase">(optional)</span>
                </label>
                <select
                  name="budgetRange"
                  value={formData.budgetRange}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-dark-950/90 border border-white/[0.1] focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 text-sm text-white focus:outline-none transition-all"
                >
                  <option value="" className="bg-dark-900 text-slate-400">Select budget allocation...</option>
                  <option value="under-5k" className="bg-dark-900 text-white">Under $5,000 (Sprint / Advisory)</option>
                  <option value="5k-15k" className="bg-dark-900 text-white">$5,000 - $15,000 (Targeted Solution)</option>
                  <option value="15k-50k" className="bg-dark-900 text-white">$15,000 - $50,000 (Comprehensive Project)</option>
                  <option value="50k-plus" className="bg-dark-900 text-white">$50,000+ (Enterprise Multi-Phase)</option>
                  <option value="flexible" className="bg-dark-900 text-white">Flexible / To Be Determined via Discovery</option>
                </select>
              </div>

              {/* Preferred Deadline */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 font-heading">
                  Target Launch / Deadline <span className="text-slate-500 text-[10px] lowercase">(optional)</span>
                </label>
                <select
                  name="preferredDeadline"
                  value={formData.preferredDeadline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-dark-950/90 border border-white/[0.1] focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 text-sm text-white focus:outline-none transition-all"
                >
                  <option value="" className="bg-dark-900 text-slate-400">Select timeframe...</option>
                  <option value="urgent" className="bg-dark-900 text-white">Immediate / 2–4 Weeks</option>
                  <option value="1-2-months" className="bg-dark-900 text-white">1–2 Months</option>
                  <option value="3-6-months" className="bg-dark-900 text-white">3–6 Months</option>
                  <option value="flexible" className="bg-dark-900 text-white">Flexible / Planning Stage</option>
                </select>
              </div>
            </div>

            {/* Confidentiality & Submission Note */}
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>All project details and technical documentation are handled under strict confidentiality.</span>
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                to={formData.categorySlug ? `/services/${formData.categorySlug}` : '/services'}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors order-2 sm:order-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Services</span>
              </Link>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 transition-all shadow-lg shadow-emerald-600/30 cursor-pointer order-1 sm:order-2"
              >
                {isSubmitting ? (
                  <span>Formatting Message...</span>
                ) : (
                  <>
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp (+94 706157662)</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
