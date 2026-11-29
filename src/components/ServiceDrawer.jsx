import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, Clock, AlertCircle, ArrowRight, UserCheck, HelpCircle } from 'lucide-react';

export default function ServiceDrawer({ service, category, isOpen, onClose }) {
  const drawerRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !service) return null;

  const isAvailable = service.status === 'Available';

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-dark-950/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-Over Panel */}
      <div 
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="relative w-full max-w-xl bg-dark-900 border-l border-white/[0.1] shadow-2xl shadow-black z-10 overflow-y-auto flex flex-col h-full animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-white/[0.08] flex items-start justify-between gap-4 sticky top-0 bg-dark-900/95 backdrop-blur-md z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
                {category?.name || 'Service Specification'}
              </span>
              <span className="text-slate-600">&bull;</span>
              {/* Availability Badge */}
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${
                isAvailable 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              }`}>
                {isAvailable ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                {isAvailable ? 'Available Now' : 'In Development / Planned'}
              </span>
            </div>
            <h2 id="drawer-title" className="font-heading font-bold text-2xl text-white">
              {service.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
            aria-label="Close Specification Drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8 flex-grow">
          {/* Service Overview */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-heading mb-3">
              Service Overview
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Typical Deliverables */}
          {service.deliverables && service.deliverables.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-heading mb-3 flex items-center gap-2">
                <span>Typical Deliverables</span>
                <span className="text-[10px] text-blue-400 font-normal">({service.deliverables.length} Key Outputs)</span>
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {service.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ideal Customer / Use Case */}
          {service.useCase && (
            <div className="p-4 rounded-2xl bg-blue-950/20 border border-blue-500/20">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-2">
                <UserCheck className="w-4 h-4" />
                <span>Ideal Customer or Use Case</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {service.useCase}
              </p>
            </div>
          )}

          {/* Information Needed from Client */}
          {service.clientInputs && (
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 font-heading mb-3">
                <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
                <span>What We Need to Get Started</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/[0.05]">
                {service.clientInputs}
              </p>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="p-6 border-t border-white/[0.08] bg-dark-950/90 sticky bottom-0">
          {isAvailable ? (
            <div className="space-y-2">
              <Link
                to={`/quote?category=${encodeURIComponent(category?.name || '')}&service=${encodeURIComponent(service.title)}`}
                onClick={onClose}
                className="w-full py-3.5 px-6 rounded-full text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>Request This Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-[11px] text-center text-slate-500">
                Direct inquiry with tailored scope and delivery timeline.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>This service is currently in our roadmap. You can register your interest for upcoming availability.</span>
              </div>
              <Link
                to={`/quote?category=${encodeURIComponent(category?.name || '')}&service=${encodeURIComponent(service.title)}&planned=true`}
                onClick={onClose}
                className="w-full py-3 px-6 rounded-full text-xs font-semibold tracking-wide text-slate-200 bg-white/[0.08] hover:bg-white/[0.12] border border-white/[0.12] flex items-center justify-center gap-2 transition-colors"
              >
                <span>Inquire for Future Phase</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
