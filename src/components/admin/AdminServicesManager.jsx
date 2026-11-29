import React, { useState, useEffect } from 'react';
import { useServices } from '../../context/ServicesContext';
import { getCategoryImage, getServiceImage } from '../../data/serviceImages';
import {
  Plus,
  Trash2,
  Edit3,
  X,
  RefreshCw,
  Search,
  Sparkles,
  CheckCircle2,
  Orbit,
  Layers,
  Upload,
  Image as ImageIcon,
} from 'lucide-react';

const DOMAIN_OPTIONS = [
  { value: 'software', label: 'Software Engineering (Cyan)', badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' },
  { value: 'design', label: 'Design & Experience (Violet)', badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30' },
  { value: 'innovation', label: 'Digital Innovation (Amber)', badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
];

const ACCENT_OPTIONS = [
  { value: 'blue', label: 'Blue', hex: '#38bdf8' },
  { value: 'cyan', label: 'Cyan', hex: '#00f0ff' },
  { value: 'violet', label: 'Violet', hex: '#c084fc' },
  { value: 'emerald', label: 'Emerald', hex: '#34d399' },
  { value: 'amber', label: 'Amber', hex: '#fbbf24' },
  { value: 'rose', label: 'Rose', hex: '#fb7185' },
];

const ICON_OPTIONS = [
  'Code2',
  'Globe',
  'Layout',
  'Palette',
  'Gem',
  'Megaphone',
  'PlaySquare',
  'Cpu',
  'Server',
];

export default function AdminServicesManager() {
  const {
    serviceCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    addService,
    updateService,
    deleteService,
    resetToDefaultServices,
  } = useServices();

  const [selectedCatId, setSelectedCatId] = useState(() => serviceCategories[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');

  // Ensure selected category stays valid if deleted or reset
  useEffect(() => {
    if (!serviceCategories.some((c) => c.id === selectedCatId)) {
      setSelectedCatId(serviceCategories[0]?.id || '');
    }
  }, [serviceCategories, selectedCatId]);

  const selectedCategory = serviceCategories.find((c) => c.id === selectedCatId) || serviceCategories[0];

  // Category Modal State
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [catForm, setCatForm] = useState({
    name: '',
    eyebrow: '',
    headline: '',
    shortDesc: '',
    domain: 'software',
    accentColor: 'blue',
    iconName: 'Code2',
    imageUrl: '',
  });

  // Service Item Modal State
  const [svcModalOpen, setSvcModalOpen] = useState(false);
  const [editingSvc, setEditingSvc] = useState(null);
  const [svcForm, setSvcForm] = useState({
    title: '',
    status: 'Available',
    description: '',
    deliverables: '',
    useCase: '',
    clientInputs: '',
    imageUrl: '',
  });

  const handleImageFileUpload = (e, onLoaded) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // --- Category Modal Handlers ---
  const openAddCategory = () => {
    setEditingCat(null);
    setCatForm({
      name: '',
      eyebrow: 'SPECIALIZED CAPABILITIES',
      headline: '',
      shortDesc: '',
      domain: 'software',
      accentColor: 'cyan',
      iconName: 'Code2',
      imageUrl: '',
    });
    setCatModalOpen(true);
  };

  const openEditCategory = (cat) => {
    setEditingCat(cat);
    setCatForm({
      name: cat.name || '',
      eyebrow: cat.eyebrow || '',
      headline: cat.headline || '',
      shortDesc: cat.shortDesc || '',
      domain: cat.domain || (
        ['ui-ux-design', 'graphic-design', 'branding'].includes(cat.slug)
          ? 'design'
          : ['ai-automation', 'digital-marketing', 'video-motion'].includes(cat.slug)
          ? 'innovation'
          : 'software'
      ),
      accentColor: cat.accentColor || 'blue',
      iconName: cat.iconName || 'Code2',
      imageUrl: cat.imageUrl || '',
    });
    setCatModalOpen(true);
  };

  const handleSaveCategory = (e) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    if (editingCat) {
      updateCategory(editingCat.id, catForm);
    } else {
      const created = addCategory(catForm);
      setSelectedCatId(created.id);
    }
    setCatModalOpen(false);
  };

  const handleDeleteCategory = (cat) => {
    if (serviceCategories.length <= 1) {
      alert('At least one service category must remain.');
      return;
    }
    if (window.confirm(`Delete "${cat.name}" and all its capabilities? This updates the Orbit and navigation immediately.`)) {
      deleteCategory(cat.id);
    }
  };

  // --- Service Item Modal Handlers ---
  const openAddService = () => {
    setEditingSvc(null);
    setSvcForm({
      title: '',
      status: 'Available',
      description: '',
      deliverables: '',
      useCase: '',
      clientInputs: '',
      imageUrl: '',
    });
    setSvcModalOpen(true);
  };

  const openEditService = (svc) => {
    setEditingSvc(svc);
    setSvcForm({
      title: svc.title || '',
      status: svc.status || 'Available',
      description: svc.description || '',
      deliverables: Array.isArray(svc.deliverables) ? svc.deliverables.join(', ') : '',
      useCase: svc.useCase || '',
      clientInputs: svc.clientInputs || '',
      imageUrl: svc.imageUrl || '',
    });
    setSvcModalOpen(true);
  };

  const handleSaveService = (e) => {
    e.preventDefault();
    if (!svcForm.title.trim() || !selectedCategory) return;
    if (editingSvc) {
      updateService(selectedCategory.id, editingSvc.id, svcForm);
    } else {
      addService(selectedCategory.id, svcForm);
    }
    setSvcModalOpen(false);
  };

  const handleDeleteService = (svc) => {
    if (!selectedCategory) return;
    if (window.confirm(`Delete capability "${svc.title}" from ${selectedCategory.name}?`)) {
      deleteService(selectedCategory.id, svc.id);
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all service categories, capabilities, and Orbit planets back to default?')) {
      resetToDefaultServices();
    }
  };

  const filteredServices = (selectedCategory?.services || []).filter((s) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      (s.description || '').toLowerCase().includes(q)
    );
  });

  return (
    <div>
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-orbitron font-bold text-white">
            Services &amp; Cosmic Orbit
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Edit categories, capabilities, and orbit domains. Updates reflect live across the Orbit, Navbar, Services pages, and Quote form.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-dark-900/80 border border-white/[0.1] hover:border-white/25 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={openAddCategory}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-wide text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-600/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Categories / Orbit Planets */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[11px] font-orbitron font-bold tracking-wider uppercase text-slate-400 flex items-center gap-1.5">
              <Orbit className="w-3.5 h-3.5 text-violet-400" />
              Orbit Categories ({serviceCategories.length})
            </span>
          </div>

          {serviceCategories.map((cat) => {
            const isSelected = cat.id === selectedCategory?.id;
            const domainKey =
              cat.domain ||
              (['ui-ux-design', 'graphic-design', 'branding'].includes(cat.slug)
                ? 'design'
                : ['ai-automation', 'digital-marketing', 'video-motion'].includes(cat.slug)
                ? 'innovation'
                : 'software');

            return (
              <div
                key={cat.id}
                onClick={() => setSelectedCatId(cat.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer group ${
                  isSelected
                    ? 'bg-violet-600/15 border-violet-400/50 shadow-lg shadow-violet-900/20'
                    : 'bg-dark-900/60 border-white/[0.06] hover:border-white/20 hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={getCategoryImage(cat)}
                      alt={cat.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/services/web-development.jpg';
                      }}
                      className="w-10 h-10 rounded-xl object-cover border border-white/10 shrink-0 bg-dark-950"
                    />
                    <div className="min-w-0">
                      <h3 className={`text-sm font-bold truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                        {cat.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/[0.06] text-slate-300">
                          {domainKey}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {(cat.services || []).length} capabilities
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => openEditCategory(cat)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                      title="Edit Category"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Delete Category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Capabilities Inside Selected Category */}
        <div className="lg:col-span-8">
          {selectedCategory && (
            <div className="rounded-3xl bg-dark-900/60 border border-white/[0.08] p-5 sm:p-7">
              {/* Selected Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-orbitron font-bold tracking-widest uppercase text-violet-400">
                    {selectedCategory.eyebrow}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-orbitron font-bold text-white">
                    {selectedCategory.name}
                  </h2>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                    {selectedCategory.shortDesc}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditCategory(selectedCategory)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Category</span>
                  </button>
                  <button
                    type="button"
                    onClick={openAddService}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-orbitron font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Capability</span>
                  </button>
                </div>
              </div>

              {/* Search Capabilities */}
              <div className="relative mb-5">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder={`Search capabilities in ${selectedCategory.name}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-dark-950/70 border border-white/[0.1] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                />
              </div>

              {/* Capabilities List */}
              {filteredServices.length === 0 ? (
                <div className="text-center py-12 rounded-2xl border border-dashed border-white/[0.1]">
                  <Layers className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-300">No capabilities found</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Click &ldquo;Add Capability&rdquo; to create a new service under {selectedCategory.name}.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {filteredServices.map((svc) => (
                    <div
                      key={svc.id}
                      className="p-4 sm:p-5 rounded-2xl bg-dark-950/60 border border-white/[0.07] hover:border-white/[0.18] transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <img
                          src={getServiceImage(svc, selectedCategory.slug, selectedCategory)}
                          alt={svc.title}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/services/web-development.jpg';
                          }}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-white/10 shrink-0 bg-dark-900"
                        />
                        <div className="space-y-2 flex-1 min-w-0">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h4 className="text-sm font-bold text-white">{svc.title}</h4>
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                                svc.status === 'Available'
                                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                  : svc.status === 'Planned'
                                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                                  : 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                              }`}
                            >
                              {svc.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {svc.description}
                          </p>

                          {svc.deliverables?.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {svc.deliverables.map((d, i) => (
                                <span
                                  key={i}
                                  className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300"
                                >
                                  {d}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditService(svc)}
                            className="p-2 rounded-lg text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.1] transition-colors cursor-pointer"
                            title="Edit Capability"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteService(svc)}
                            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 bg-white/[0.04] hover:bg-rose-500/15 transition-colors cursor-pointer"
                            title="Delete Capability"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ======================================================
          MODAL 1: ADD / EDIT CATEGORY
          ====================================================== */}
      {catModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl rounded-3xl bg-dark-900 border border-white/[0.12] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-orbitron font-bold text-white flex items-center gap-2">
                <Orbit className="w-5 h-5 text-violet-400" />
                <span>{editingCat ? 'Edit Service Category' : 'Add Service Category'}</span>
              </h2>
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Category Name (also shown in Orbit &amp; Navbar) *
                </label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="e.g. Cloud Engineering"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Eyebrow Tagline
                </label>
                <input
                  type="text"
                  value={catForm.eyebrow}
                  onChange={(e) => setCatForm({ ...catForm, eyebrow: e.target.value })}
                  placeholder="e.g. ENTERPRISE & PRODUCT ENGINEERING"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Page Headline
                </label>
                <input
                  type="text"
                  value={catForm.headline}
                  onChange={(e) => setCatForm({ ...catForm, headline: e.target.value })}
                  placeholder="e.g. High-Performance Systems Built for Scale"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Short Description
                </label>
                <textarea
                  rows={3}
                  value={catForm.shortDesc}
                  onChange={(e) => setCatForm({ ...catForm, shortDesc: e.target.value })}
                  placeholder="Brief overview displayed on Services Overview & Orbit modal..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Orbit Sector / Domain
                  </label>
                  <select
                    value={catForm.domain}
                    onChange={(e) => setCatForm({ ...catForm, domain: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-xs text-white focus:outline-none focus:border-violet-500"
                  >
                    {DOMAIN_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Icon Symbol
                  </label>
                  <select
                    value={catForm.iconName}
                    onChange={(e) => setCatForm({ ...catForm, iconName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-xs text-white focus:outline-none focus:border-violet-500"
                  >
                    {ICON_OPTIONS.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Category Cover Image (Orbit &amp; Fallback)
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start">
                  <img
                    src={catForm.imageUrl || (editingCat ? getCategoryImage(editingCat) : '/services/web-development.jpg')}
                    alt="Category preview"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/services/web-development.jpg';
                    }}
                    className="w-20 h-20 rounded-xl object-cover border border-white/15 bg-dark-950 shrink-0"
                  />
                  <div className="flex-1 w-full space-y-2">
                    <input
                      type="text"
                      value={catForm.imageUrl}
                      onChange={(e) => setCatForm({ ...catForm, imageUrl: e.target.value })}
                      placeholder="Paste image URL or upload file below (leave empty for default)"
                      className="w-full px-3.5 py-2 rounded-xl bg-dark-950/80 border border-white/[0.12] text-xs text-white focus:outline-none focus:border-violet-500"
                    />
                    <div className="flex items-center gap-2 flex-wrap">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-violet-300 bg-violet-500/15 border border-violet-500/30 hover:bg-violet-500/25 cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageFileUpload(e, (url) => setCatForm((prev) => ({ ...prev, imageUrl: url })))}
                        />
                      </label>
                      {catForm.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setCatForm((prev) => ({ ...prev, imageUrl: '' }))}
                          className="px-2.5 py-1.5 rounded-lg text-[11px] text-slate-400 hover:text-white bg-white/[0.05] cursor-pointer"
                        >
                          Reset to Default
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Orbit Glow &amp; Accent Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {ACCENT_OPTIONS.map((c) => {
                    const active = catForm.accentColor === c.value;
                    return (
                      <button
                        key={c.value}
                        type="button"
                        onClick={() => setCatForm({ ...catForm, accentColor: c.value })}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition-all cursor-pointer ${
                          active
                            ? 'bg-white/10 border-white/40 text-white font-semibold'
                            : 'bg-dark-950/60 border-white/[0.08] text-slate-400 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: c.hex, boxShadow: active ? `0 0 8px ${c.hex}` : 'none' }}
                        />
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-white/[0.05] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-orbitron font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-600/30 cursor-pointer"
                >
                  {editingCat ? 'Save Category' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================
          MODAL 2: ADD / EDIT CAPABILITY (SERVICE ITEM)
          ====================================================== */}
      {svcModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-xl rounded-3xl bg-dark-900 border border-white/[0.12] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-orbitron font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>{editingSvc ? 'Edit Capability' : 'Add Capability'}</span>
              </h2>
              <button
                type="button"
                onClick={() => setSvcModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Capability Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={svcForm.title}
                    onChange={(e) => setSvcForm({ ...svcForm, title: e.target.value })}
                    placeholder="e.g. Custom ERP Systems"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Status
                  </label>
                  <select
                    value={svcForm.status}
                    onChange={(e) => setSvcForm({ ...svcForm, status: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Available">Available</option>
                    <option value="Planned">Planned</option>
                    <option value="Beta">Beta</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={svcForm.description}
                  onChange={(e) => setSvcForm({ ...svcForm, description: e.target.value })}
                  placeholder="Describe what this service includes and what problem it solves..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Capability Card Image
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start">
                  <img
                    src={
                      svcForm.imageUrl ||
                      (editingSvc
                        ? getServiceImage(editingSvc, selectedCategory?.slug, selectedCategory)
                        : getCategoryImage(selectedCategory))
                    }
                    alt="Capability preview"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/services/web-development.jpg';
                    }}
                    className="w-20 h-20 rounded-xl object-cover border border-white/15 bg-dark-950 shrink-0"
                  />
                  <div className="flex-1 w-full space-y-2">
                    <input
                      type="text"
                      value={svcForm.imageUrl}
                      onChange={(e) => setSvcForm({ ...svcForm, imageUrl: e.target.value })}
                      placeholder="Paste image URL or upload file below (leave empty for default)"
                      className="w-full px-3.5 py-2 rounded-xl bg-dark-950/80 border border-white/[0.12] text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                    <div className="flex items-center gap-2 flex-wrap">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 hover:bg-cyan-500/25 cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageFileUpload(e, (url) => setSvcForm((prev) => ({ ...prev, imageUrl: url })))}
                        />
                      </label>
                      {svcForm.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setSvcForm((prev) => ({ ...prev, imageUrl: '' }))}
                          className="px-2.5 py-1.5 rounded-lg text-[11px] text-slate-400 hover:text-white bg-white/[0.05] cursor-pointer"
                        >
                          Reset to Default
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Deliverables (comma-separated)
                </label>
                <input
                  type="text"
                  value={svcForm.deliverables}
                  onChange={(e) => setSvcForm({ ...svcForm, deliverables: e.target.value })}
                  placeholder="e.g. Architecture Blueprint, Production Code, Deployment Docs"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Ideal Use Case
                </label>
                <input
                  type="text"
                  value={svcForm.useCase}
                  onChange={(e) => setSvcForm({ ...svcForm, useCase: e.target.value })}
                  placeholder="Who is this capability built for?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Required Client Inputs
                </label>
                <input
                  type="text"
                  value={svcForm.clientInputs}
                  onChange={(e) => setSvcForm({ ...svcForm, clientInputs: e.target.value })}
                  placeholder="What do you need from the client to start?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setSvcModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-white/[0.05] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-orbitron font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-600/30 cursor-pointer"
                >
                  {editingSvc ? 'Save Changes' : 'Add Capability'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
