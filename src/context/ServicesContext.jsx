import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { serviceCategories as defaultServiceCategories } from '../data/servicesData';

const STORAGE_KEY = 'shifit_services_v1';

const ServicesContext = createContext(null);

const COLOR_GRADIENTS = {
  blue: 'from-blue-600/15 via-blue-500/5 to-transparent',
  cyan: 'from-cyan-500/15 via-cyan-400/5 to-transparent',
  violet: 'from-violet-600/15 via-violet-500/5 to-transparent',
  emerald: 'from-emerald-600/15 via-emerald-500/5 to-transparent',
  amber: 'from-amber-600/15 via-amber-500/5 to-transparent',
  rose: 'from-rose-600/15 via-rose-500/5 to-transparent',
};

const DEFAULT_PROCESS = [
  { step: '01', title: 'Discover', desc: 'Requirements analysis, scoping, and strategic alignment.' },
  { step: '02', title: 'Plan', desc: 'Architecture blueprints, milestone planning, and technical roadmap.' },
  { step: '03', title: 'Design', desc: 'System modeling, user-focused design, and modular specifications.' },
  { step: '04', title: 'Develop', desc: 'Agile execution with continuous quality checks and refinement.' },
  { step: '05', title: 'Deliver', desc: 'Staging validation, production launch, and handover documentation.' },
  { step: '06', title: 'Support', desc: 'Ongoing maintenance, monitoring, and iterative scaling.' },
];

function slugify(text) {
  return (text || '')
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `service-${Date.now()}`;
}

export function ServicesProvider({ children }) {
  const [serviceCategories, setServiceCategories] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('Failed to load services from localStorage:', err);
    }
    return defaultServiceCategories;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serviceCategories));
    } catch (err) {
      console.error('Failed to save services to localStorage:', err);
    }
  }, [serviceCategories]);

  const getCategoryBySlug = useCallback(
    (slug) => serviceCategories.find((cat) => cat.slug === slug),
    [serviceCategories]
  );

  const getAllServicesFlat = useCallback(() => {
    return serviceCategories.flatMap((cat) =>
      (cat.services || []).map((service) => ({
        ...service,
        categoryName: cat.name,
        categorySlug: cat.slug,
      }))
    );
  }, [serviceCategories]);

  // --- Category CRUD ---
  const addCategory = (categoryData) => {
    const baseSlug = slugify(categoryData.name || 'new-service');
    const uniqueSlug = serviceCategories.some((c) => c.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const accent = categoryData.accentColor || 'blue';
    const newCat = {
      id: uniqueSlug,
      slug: uniqueSlug,
      name: categoryData.name?.trim() || 'New Service Category',
      eyebrow: categoryData.eyebrow?.trim() || 'SPECIALIZED CAPABILITIES',
      headline: categoryData.headline?.trim() || `${categoryData.name?.trim() || 'Custom'} Solutions Built for Scale`,
      shortDesc: categoryData.shortDesc?.trim() || 'Tailored digital solutions engineered for measurable impact.',
      iconName: categoryData.iconName || 'Code2',
      bentoSpan: 'md:col-span-1 md:row-span-1',
      accentColor: accent,
      domain: categoryData.domain || 'software',
      imageUrl: categoryData.imageUrl?.trim() || '',
      gradientBg: COLOR_GRADIENTS[accent] || COLOR_GRADIENTS.blue,
      featured: !!categoryData.featured,
      process: DEFAULT_PROCESS,
      faqs: [],
      services: [],
    };
    setServiceCategories((prev) => [...prev, newCat]);
    return newCat;
  };

  const updateCategory = (categoryId, updatedFields) => {
    setServiceCategories((prev) =>
      prev.map((cat) => {
        if (cat.id !== categoryId) return cat;
        const accent = updatedFields.accentColor || cat.accentColor;
        return {
          ...cat,
          ...updatedFields,
          gradientBg: updatedFields.accentColor
            ? COLOR_GRADIENTS[accent] || cat.gradientBg
            : cat.gradientBg,
        };
      })
    );
  };

  const deleteCategory = (categoryId) => {
    setServiceCategories((prev) => prev.filter((cat) => cat.id !== categoryId));
  };

  // --- Service Item CRUD (inside a category) ---
  const addService = (categoryId, serviceData) => {
    const baseId = slugify(serviceData.title || 'new-capability');
    const newService = {
      id: `${baseId}-${Date.now().toString().slice(-4)}`,
      title: serviceData.title?.trim() || 'New Capability',
      status: serviceData.status || 'Available',
      description: serviceData.description?.trim() || '',
      imageUrl: serviceData.imageUrl?.trim() || '',
      deliverables: Array.isArray(serviceData.deliverables)
        ? serviceData.deliverables
        : (serviceData.deliverables || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
      useCase: serviceData.useCase?.trim() || '',
      clientInputs: serviceData.clientInputs?.trim() || '',
    };

    setServiceCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? { ...cat, services: [...(cat.services || []), newService] }
          : cat
      )
    );
    return newService;
  };

  const updateService = (categoryId, serviceId, updatedFields) => {
    const parsedDeliverables = Array.isArray(updatedFields.deliverables)
      ? updatedFields.deliverables
      : typeof updatedFields.deliverables === 'string'
      ? updatedFields.deliverables
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : undefined;

    setServiceCategories((prev) =>
      prev.map((cat) => {
        if (cat.id !== categoryId) return cat;
        return {
          ...cat,
          services: (cat.services || []).map((svc) =>
            svc.id === serviceId
              ? {
                  ...svc,
                  ...updatedFields,
                  ...(parsedDeliverables !== undefined ? { deliverables: parsedDeliverables } : {}),
                }
              : svc
          ),
        };
      })
    );
  };

  const deleteService = (categoryId, serviceId) => {
    setServiceCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? { ...cat, services: (cat.services || []).filter((s) => s.id !== serviceId) }
          : cat
      )
    );
  };

  const resetToDefaultServices = () => {
    setServiceCategories(defaultServiceCategories);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultServiceCategories));
    } catch (err) {
      console.error('Error resetting services in localStorage:', err);
    }
  };

  return (
    <ServicesContext.Provider
      value={{
        serviceCategories,
        getCategoryBySlug,
        getAllServicesFlat,
        addCategory,
        updateCategory,
        deleteCategory,
        addService,
        updateService,
        deleteService,
        resetToDefaultServices,
      }}
    >
      {children}
    </ServicesContext.Provider>
  );
}

export function useServices() {
  const context = useContext(ServicesContext);
  if (!context) {
    throw new Error('useServices must be used within a ServicesProvider');
  }
  return context;
}
