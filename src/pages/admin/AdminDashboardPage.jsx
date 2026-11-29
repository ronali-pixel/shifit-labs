import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortfolio } from '../../context/PortfolioContext';
import { usePartners } from '../../context/PartnerContext';
import { useServices } from '../../context/ServicesContext';
import AdminServicesManager from '../../components/admin/AdminServicesManager';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  ExternalLink, 
  Video, 
  Image as ImageIcon, 
  FolderPlus, 
  Check, 
  X, 
  LogOut, 
  Layers, 
  Eye, 
  Star, 
  Tag, 
  Upload, 
  Sparkles,
  RefreshCw,
  Search,
  Building2,
  CheckCircle2,
  Power,
  Orbit
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { adminUser, logout, isAuthenticated } = useAuth();
  const { projects, addProject, updateProject, deleteProject, resetToDefault } = usePortfolio();
  const { partners, addPartner, updatePartner, deletePartner, togglePartnerActive, resetToDefaultPartners } = usePartners();
  const { serviceCategories } = useServices();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if not logged in
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Main Dashboard Tab: 'projects' | 'partners' | 'services'
  const [dashboardTab, setDashboardTab] = useState(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'partners') return 'partners';
    if (tab === 'services') return 'services';
    return 'projects';
  });

  // ==========================================
  // PROJECTS STATE & HANDLERS
  // ==========================================
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [form, setForm] = useState({
    title: '',
    category: 'software-development',
    description: '',
    imageUrl: '',
    videoUrl: '',
    liveUrl: '',
    tagsString: '',
    client: '',
    featured: false,
  });

  const [imagePreview, setImagePreview] = useState('');

  const categoryMap = serviceCategories.reduce((acc, cat) => {
    acc[cat.slug] = cat.name;
    return acc;
  }, {});

  const handleOpenAdd = () => {
    setEditingProject(null);
    setForm({
      title: '',
      category: activeCategory !== 'ALL' ? activeCategory : 'software-development',
      description: '',
      imageUrl: '',
      videoUrl: '',
      liveUrl: '',
      tagsString: '',
      client: '',
      featured: false,
    });
    setImagePreview('');
    setModalOpen(true);
  };

  const handleOpenEdit = (proj) => {
    setEditingProject(proj);
    setForm({
      title: proj.title || '',
      category: proj.category || 'software-development',
      description: proj.description || '',
      imageUrl: proj.imageUrl || '',
      videoUrl: proj.videoUrl || '',
      liveUrl: proj.liveUrl || '',
      tagsString: (proj.tags || []).join(', '),
      client: proj.client || '',
      featured: !!proj.featured,
    });
    setImagePreview(proj.imageUrl || '');
    setModalOpen(true);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setForm(prev => ({ ...prev, imageUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const tagsArray = form.tagsString
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const projectPayload = {
      title: form.title.trim(),
      category: form.category,
      categoryName: categoryMap[form.category] || form.category,
      description: form.description.trim(),
      imageUrl: form.imageUrl.trim() || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      videoUrl: form.videoUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      tags: tagsArray.length > 0 ? tagsArray : ['SHIFIT Labs'],
      client: form.client.trim() || 'Enterprise Client',
      featured: form.featured,
    };

    if (editingProject) {
      updateProject(editingProject.id, projectPayload);
    } else {
      addProject(projectPayload);
    }

    setModalOpen(false);
  };

  const filteredProjects = projects.filter(p => {
    const matchCat = activeCategory === 'ALL' || p.category === activeCategory;
    const matchSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.tags && p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchCat && matchSearch;
  });

  // ==========================================
  // PARTNERS STATE & HANDLERS
  // ==========================================
  const [partnerSearch, setPartnerSearch] = useState('');
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState(null);

  const [partnerForm, setPartnerForm] = useState({
    name: '',
    category: '',
    websiteUrl: '',
    logoUrl: '',
    accentColor: '#00F0FF',
    active: true,
  });

  const [partnerLogoPreview, setPartnerLogoPreview] = useState('');

  const colorPresets = [
    { label: 'Cyber Cyan', value: '#00F0FF' },
    { label: 'Electric Blue', value: '#3B82F6' },
    { label: 'Violet Pulse', value: '#8B5CF6' },
    { label: 'Stripe Indigo', value: '#635BFF' },
    { label: 'Emerald Mint', value: '#10A37F' },
    { label: 'Solar Amber', value: '#FF9900' },
    { label: 'Hot Crimson', value: '#F43F5E' },
  ];

  const handleOpenAddPartner = () => {
    setEditingPartner(null);
    setPartnerForm({
      name: '',
      category: 'Enterprise Client',
      websiteUrl: '',
      logoUrl: '',
      accentColor: '#00F0FF',
      active: true,
    });
    setPartnerLogoPreview('');
    setPartnerModalOpen(true);
  };

  const handleOpenEditPartner = (p) => {
    setEditingPartner(p);
    setPartnerForm({
      name: p.name || '',
      category: p.category || '',
      websiteUrl: p.websiteUrl || '',
      logoUrl: p.logoUrl || '',
      accentColor: p.accentColor || '#00F0FF',
      active: p.active !== false,
    });
    setPartnerLogoPreview(p.logoUrl || '');
    setPartnerModalOpen(true);
  };

  const handlePartnerFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPartnerLogoPreview(reader.result);
        setPartnerForm(prev => ({ ...prev, logoUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePartner = (e) => {
    e.preventDefault();
    if (!partnerForm.name.trim()) return;

    const partnerPayload = {
      name: partnerForm.name.trim(),
      category: partnerForm.category.trim() || 'Technology Partner',
      websiteUrl: partnerForm.websiteUrl.trim(),
      logoUrl: partnerForm.logoUrl.trim(),
      accentColor: partnerForm.accentColor || '#00F0FF',
      active: partnerForm.active !== false,
    };

    if (editingPartner) {
      updatePartner(editingPartner.id, partnerPayload);
    } else {
      addPartner(partnerPayload);
    }

    setPartnerModalOpen(false);
  };

  const filteredPartners = partners.filter(p => {
    return (
      p.name.toLowerCase().includes(partnerSearch.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(partnerSearch.toLowerCase()))
    );
  });

  const activePartnersCount = partners.filter(p => p.active !== false).length;

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 pb-24">
      
      {/* Top Admin Navigation Header */}
      <header className="sticky top-0 z-40 bg-dark-900/90 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Brand & Status */}
          <div className="flex items-center gap-3">
            <Link to="/" className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Layers className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-orbitron font-bold text-white text-base">
                  SHIFIT LABS
                </span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  ADMIN CONSOLE
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                Studio Content Management Engine
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-all"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-400" />
              <span>View Live Website</span>
            </Link>

            <button
              onClick={() => {
                logout();
                navigate('/admin/login');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Dashboard Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* ========================================================
            TOP LEVEL WORKSPACE TABS: PROJECTS vs PARTNER LOGOS
            ======================================================== */}
        <div className="flex items-center gap-3 mb-8 border-b border-white/[0.08] pb-4 overflow-x-auto">
          <button
            onClick={() => setDashboardTab('projects')}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
              dashboardTab === 'projects'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40'
                : 'text-slate-400 hover:text-white bg-dark-900/60 border border-white/[0.06] hover:bg-white/[0.05]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Portfolio Projects ({projects.length})</span>
          </button>

          <button
            onClick={() => setDashboardTab('partners')}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
              dashboardTab === 'partners'
                ? 'bg-gradient-to-r from-cyan-600 to-sky-600 text-white shadow-lg shadow-cyan-600/30 border border-cyan-400/40'
                : 'text-slate-400 hover:text-white bg-dark-900/60 border border-white/[0.06] hover:bg-white/[0.05]'
            }`}
          >
            <Building2 className="w-4 h-4 text-cyan-400" />
            <span>Partner Companies &amp; Logos ({partners.length})</span>
          </button>

          <button
            onClick={() => setDashboardTab('services')}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
              dashboardTab === 'services'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30 border border-violet-400/40'
                : 'text-slate-400 hover:text-white bg-dark-900/60 border border-white/[0.06] hover:bg-white/[0.05]'
            }`}
          >
            <Orbit className="w-4 h-4 text-violet-400" />
            <span>Services &amp; Orbit ({serviceCategories.length})</span>
          </button>
        </div>

        {/* ========================================================
            TAB 1: PORTFOLIO PROJECTS MANAGEMENT
            ======================================================== */}
        {dashboardTab === 'projects' && (
          <div>
            {/* Top Control Bar: Add Project + Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-orbitron font-bold text-white">
                  Project Management
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Add and manage category-wise client work, screenshots, live links, and showreel videos.
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative min-w-[200px] sm:min-w-[240px]">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-dark-900/80 border border-white/[0.1] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Add Project Button */}
                <button
                  onClick={handleOpenAdd}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-600/30 transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Project</span>
                </button>
              </div>
            </div>

            {/* Category-wise Filter Tabs (All 9 Categories) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none border-b border-white/[0.06]">
              <button
                onClick={() => setActiveCategory('ALL')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === 'ALL'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white bg-dark-900/60 border border-white/[0.06]'
                }`}
              >
                All Categories ({projects.length})
              </button>

              {serviceCategories.map((cat) => {
                const count = projects.filter(p => p.category === cat.slug).length;
                const isActive = activeCategory === cat.slug;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                        : 'text-slate-400 hover:text-white bg-dark-900/60 border border-white/[0.06]'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white/20' : 'bg-white/[0.06] text-slate-500'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Project Cards Grid */}
            {filteredProjects.length === 0 ? (
              <div className="p-16 text-center rounded-3xl bg-dark-900/40 border border-white/[0.08]">
                <FolderPlus className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                <h3 className="font-orbitron font-semibold text-lg text-white">
                  No Projects Found in this Category
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Click the "Add New Project" button above to publish images, video embeds, and live links to this category.
                </p>
                <button
                  onClick={handleOpenAdd}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create Project</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="group rounded-3xl bg-dark-900/60 border border-white/[0.08] hover:border-white/[0.2] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl hover:shadow-2xl"
                  >
                    <div>
                      {/* Thumbnail / Video Banner */}
                      <div className="relative aspect-video bg-dark-950 overflow-hidden border-b border-white/[0.08]">
                        <img
                          src={proj.imageUrl}
                          alt={proj.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Category Pill */}
                        <div className="absolute top-3 left-3 z-10">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-square font-semibold uppercase tracking-wider bg-dark-950/80 backdrop-blur-md text-blue-300 border border-blue-500/30">
                            {categoryMap[proj.category] || proj.category}
                          </span>
                        </div>

                        {/* Video Indicator */}
                        {proj.videoUrl && (
                          <div className="absolute top-3 right-3 z-10">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-violet-600/90 text-white flex items-center gap-1 backdrop-blur-md shadow-md">
                              <Video className="w-3 h-3" />
                              <span>Video</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Card Content */}
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h3 className="font-orbitron font-bold text-lg text-white group-hover:text-blue-300 transition-colors">
                            {proj.title}
                          </h3>
                          {proj.featured && (
                            <span className="text-amber-400" title="Featured Work">
                              <Star className="w-4 h-4 fill-current" />
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4">
                          {proj.description}
                        </p>

                        {/* Tags */}
                        {proj.tags && proj.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {proj.tags.slice(0, 4).map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded-lg text-[10px] font-medium text-slate-300 bg-white/[0.04] border border-white/[0.06]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Action Controls */}
                    <div className="px-6 py-4 border-t border-white/[0.06] bg-dark-950/50 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.08] transition-colors"
                            title="Open Live Project"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        {proj.videoUrl && (
                          <span className="text-violet-400 text-xs flex items-center gap-1 font-medium" title="Video Attached">
                            <Video className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenEdit(proj)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete "${proj.title}"?`)) {
                              deleteProject(proj.id);
                            }
                          }}
                          className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                          title="Delete Project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            TAB 2: PARTNER COMPANIES & LOGOS MANAGEMENT
            ======================================================== */}
        {dashboardTab === 'partners' && (
          <div>
            {/* Header + Add Partner + Reset */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-orbitron font-bold text-white flex items-center gap-3">
                  <span>Partner Companies &amp; Alliances</span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-400/30">
                    FLOATING CONVEYOR
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Manage company logos, industry categories, and website links displayed in the floating ribbon on the Home Page.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative min-w-[180px] sm:min-w-[220px]">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search companies..."
                    value={partnerSearch}
                    onChange={(e) => setPartnerSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-dark-900/80 border border-white/[0.1] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                {/* Reset Defaults Button */}
                <button
                  onClick={() => {
                    if (confirm('Reset partner companies back to defaults (Stripe, NVIDIA, AWS, Vercel, OpenAI, Supabase, etc.)?')) {
                      resetToDefaultPartners();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-dark-900 border border-white/[0.08] hover:border-white/[0.2] transition-colors cursor-pointer"
                  title="Restore default tech logos"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Reset Defaults</span>
                </button>

                {/* Add Partner Button */}
                <button
                  onClick={handleOpenAddPartner}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-wide text-white bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-600/30 transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Company Logo</span>
                </button>
              </div>
            </div>

            {/* Quick Status Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-dark-900/60 border border-white/[0.08]">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Total Companies</div>
                <div className="text-2xl font-orbitron font-bold text-white mt-1">{partners.length}</div>
              </div>
              <div className="p-4 rounded-2xl bg-dark-900/60 border border-cyan-400/20">
                <div className="text-[11px] font-mono text-cyan-400 uppercase">Active on Ribbon</div>
                <div className="text-2xl font-orbitron font-bold text-cyan-300 mt-1">{activePartnersCount}</div>
              </div>
              <div className="p-4 rounded-2xl bg-dark-900/60 border border-white/[0.08]">
                <div className="text-[11px] font-mono text-slate-400 uppercase">Hidden / Inactive</div>
                <div className="text-2xl font-orbitron font-bold text-slate-400 mt-1">
                  {partners.length - activePartnersCount}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-dark-900/60 border border-white/[0.08] flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase">Live Conveyor</div>
                  <div className="text-xs font-semibold text-emerald-400 mt-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Streaming 32s loop</span>
                  </div>
                </div>
                <Link
                  to="/#how-we-work"
                  target="_blank"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-400 transition-colors"
                  title="Preview on Home Page"
                >
                  <Eye className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Partner Cards Grid */}
            {filteredPartners.length === 0 ? (
              <div className="p-16 text-center rounded-3xl bg-dark-900/40 border border-white/[0.08]">
                <Building2 className="w-10 h-10 text-slate-500 mx-auto mb-3" />
                <h3 className="font-orbitron font-semibold text-lg text-white">
                  No Partner Companies Found
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Click the "Add Company Logo" button to add partner brands, upload logos, and set categories.
                </p>
                <button
                  onClick={handleOpenAddPartner}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Company Logo</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredPartners.map((p) => {
                  const accentColor = p.accentColor || '#00F0FF';
                  const isActive = p.active !== false;

                  return (
                    <div
                      key={p.id}
                      className="p-5 rounded-3xl bg-dark-900/70 border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4 shadow-lg"
                      style={{
                        borderColor: isActive ? 'rgba(255, 255, 255, 0.12)' : 'rgba(239, 68, 68, 0.25)',
                        opacity: isActive ? 1 : 0.65
                      }}
                    >
                      <div className="flex items-start gap-4">
                        {/* Logo Box (Large Circular Pod matching live site) */}
                        <div
                          className="w-16 h-16 rounded-full flex items-center justify-center p-3 shrink-0 border-2 shadow-md transition-transform"
                          style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderColor: isActive ? accentColor : 'rgba(255, 255, 255, 0.4)'
                          }}
                        >
                          {p.logoUrl ? (
                            <img
                              src={p.logoUrl}
                              alt={p.name}
                              className="w-full h-full object-contain filter contrast-110"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = `<span class="font-square font-black text-slate-900 text-lg">${p.name.slice(0, 2).toUpperCase()}</span>`;
                              }}
                            />
                          ) : (
                            <span className="font-square font-black text-slate-900 text-lg">
                              {p.name.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                        </div>

                        {/* Company Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-orbitron font-bold text-base text-white truncate">
                              {p.name}
                            </h3>
                            <button
                              onClick={() => togglePartnerActive(p.id)}
                              className={`p-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                                isActive 
                                  ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' 
                                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                              }`}
                              title={isActive ? 'Click to hide from website' : 'Click to show on website'}
                            >
                              <Power className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span 
                            className="text-xs font-mono tracking-wide uppercase block truncate mt-0.5"
                            style={{ color: accentColor }}
                          >
                            {p.category || 'Technology Partner'}
                          </span>

                          {p.websiteUrl ? (
                            <a
                              href={p.websiteUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-cyan-400 transition-colors mt-2 truncate max-w-full"
                            >
                              <ExternalLink className="w-3 h-3 shrink-0" />
                              <span className="truncate">{p.websiteUrl.replace(/^https?:\/\//, '')}</span>
                            </a>
                          ) : (
                            <span className="text-[11px] font-mono text-slate-600 block mt-2">
                              No website URL
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Bottom Card Controls */}
                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2 text-xs">
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase ${isActive ? 'text-emerald-400' : 'text-slate-500'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`}></span>
                          <span>{isActive ? 'Active on Ribbon' : 'Hidden'}</span>
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenEditPartner(p)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Remove "${p.name}" from partner logos?`)) {
                                deletePartner(p.id);
                              }
                            }}
                            className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                            title="Delete Company"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            TAB 3: SERVICES & COSMIC ORBIT MANAGEMENT
            ======================================================== */}
        {dashboardTab === 'services' && <AdminServicesManager />}

      </main>

      {/* ========================================================
          MODAL 1: ADD / EDIT PORTFOLIO PROJECT
          ======================================================== */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/85 backdrop-blur-xl overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-dark-900 border border-white/[0.15] rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black my-8 animate-in fade-in duration-200">
            
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
              <div>
                <h2 className="text-xl font-orbitron font-bold text-white">
                  {editingProject ? 'Edit Project' : 'Add New Portfolio Project'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Publish project details, images, live demo links, and video walkthroughs.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Apex AI Workflow Assistant"
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500 text-sm text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                    Service Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950/90 border border-white/[0.1] focus:border-blue-500 text-sm text-white focus:outline-none"
                  >
                    {serviceCategories.map((cat) => (
                      <option key={cat.slug} value={cat.slug} className="bg-dark-900 text-white">
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                  Short Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Outline key architectural milestones, design challenges solved, and core deliverables..."
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500 text-sm text-white placeholder-slate-500 focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                  Project Image (URL or Upload)
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={form.imageUrl}
                    onChange={(e) => {
                      setForm({ ...form, imageUrl: e.target.value });
                      setImagePreview(e.target.value);
                    }}
                    placeholder="Enter image URL (https://... or /dashboard_mockup.png)"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500 text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                  
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] transition-colors cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5 text-blue-400" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {imagePreview && (
                  <div className="mt-3 relative aspect-video max-h-36 rounded-xl overflow-hidden border border-white/[0.1] bg-dark-950">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                    Live Demo / Project Link
                  </label>
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500 text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                    Video Walkthrough URL
                  </label>
                  <input
                    type="text"
                    value={form.videoUrl}
                    onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                    placeholder="/hero.mp4 or YouTube / Vimeo URL"
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500 text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                    Tech Stack / Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={form.tagsString}
                    onChange={(e) => setForm({ ...form, tagsString: e.target.value })}
                    placeholder="React, Go, Docker, Tailwind, AWS"
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500 text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                    Client Name or Industry
                  </label>
                  <input
                    type="text"
                    value={form.client}
                    onChange={(e) => setForm({ ...form, client: e.target.value })}
                    placeholder="e.g. Apex Global Corp"
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-blue-500 text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featuredProject"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-dark-950 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="featuredProject" className="text-xs text-slate-300 font-medium cursor-pointer">
                  Feature this project prominently on the Portfolio Overview
                </label>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-wider text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                >
                  {editingProject ? 'Save Changes' : 'Publish Project'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL 2: ADD / EDIT PARTNER COMPANY LOGO
          ======================================================== */}
      {partnerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/85 backdrop-blur-xl overflow-y-auto">
          <div className="relative w-full max-w-xl bg-dark-900 border border-cyan-400/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/50 my-8 animate-in fade-in duration-200">
            
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
              <div>
                <h2 className="text-xl font-orbitron font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-cyan-400" />
                  <span>{editingPartner ? 'Edit Partner Company' : 'Add Partner Company Logo'}</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Set company name, logo image (upload or URL), category, and website link.
                </p>
              </div>
              <button
                onClick={() => setPartnerModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePartner} className="space-y-4">
              
              {/* Row 1: Company Name & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={partnerForm.name}
                    onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
                    placeholder="e.g. Stripe, AWS, NextGen Robotics"
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-cyan-400 text-sm text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                    Industry / Relationship
                  </label>
                  <input
                    type="text"
                    value={partnerForm.category}
                    onChange={(e) => setPartnerForm({ ...partnerForm, category: e.target.value })}
                    placeholder="e.g. Fintech Ecosystem, Cloud Partner"
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-cyan-400 text-sm text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Row 2: Website URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                  Company Website URL (optional)
                </label>
                <input
                  type="url"
                  value={partnerForm.websiteUrl}
                  onChange={(e) => setPartnerForm({ ...partnerForm, websiteUrl: e.target.value })}
                  placeholder="https://company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>

              {/* Row 3: Logo Image Upload or URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                  Company Logo (Upload File or Enter URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={partnerForm.logoUrl}
                    onChange={(e) => {
                      setPartnerForm({ ...partnerForm, logoUrl: e.target.value });
                      setPartnerLogoPreview(e.target.value);
                    }}
                    placeholder="Paste image/SVG URL or upload below"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/[0.1] focus:border-cyan-400 text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                  
                  {/* File Upload Button */}
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-cyan-300 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 transition-colors cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Upload Logo File</span>
                    <input
                      type="file"
                      accept="image/*,.svg"
                      onChange={handlePartnerFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Live Logo Preview Box */}
                {partnerLogoPreview && (
                  <div className="mt-3 p-4 rounded-xl border border-white/[0.1] bg-dark-950 flex items-center justify-center gap-4">
                    <div 
                      className="w-16 h-16 rounded-full border-2 flex items-center justify-center p-2.5 shadow-md"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        borderColor: partnerForm.accentColor || '#00F0FF'
                      }}
                    >
                      <img
                        src={partnerLogoPreview}
                        alt="Logo Preview"
                        className="w-full h-full object-contain filter contrast-110"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-orbitron font-bold text-white">
                        {partnerForm.name || 'Company Name'}
                      </div>
                      <div className="text-[11px] font-mono text-cyan-400 mt-0.5">
                        {partnerForm.category || 'Category'}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1">
                        Rendered on ribbon background
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Row 4: Accent Color Presets */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-square">
                  Accent Color Theme
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  {colorPresets.map((preset) => {
                    const isSelected = partnerForm.accentColor === preset.value;
                    return (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => setPartnerForm({ ...partnerForm, accentColor: preset.value })}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono transition-all cursor-pointer border ${
                          isSelected 
                            ? 'bg-white/10 text-white border-white' 
                            : 'bg-dark-950 text-slate-400 border-white/[0.08] hover:border-white/20'
                        }`}
                      >
                        <span 
                          className="w-2.5 h-2.5 rounded-full" 
                          style={{ backgroundColor: preset.value, boxShadow: isSelected ? `0 0 8px ${preset.value}` : 'none' }}
                        ></span>
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 5: Active on Website Checkbox */}
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="activePartner"
                  checked={partnerForm.active}
                  onChange={(e) => setPartnerForm({ ...partnerForm, active: e.target.checked })}
                  className="w-4 h-4 rounded border-white/20 bg-dark-950 text-cyan-500 focus:ring-cyan-400 cursor-pointer"
                />
                <label htmlFor="activePartner" className="text-xs text-slate-300 font-medium cursor-pointer">
                  Display this company logo in the floating line on the Home Page
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setPartnerModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-xl text-xs font-orbitron font-bold tracking-wider text-white bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-600/30 transition-all cursor-pointer"
                >
                  {editingPartner ? 'Save Changes' : 'Add Company'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
