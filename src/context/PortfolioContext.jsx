import React, { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'shifit_portfolio_projects_v1';

// Initial seed projects across categories
const defaultProjects = [
  {
    id: 'proj-1',
    title: 'Nova Fintech Platform',
    category: 'software-development',
    categoryName: 'Software Development',
    description: 'Cloud-native multi-currency settlement gateway engineered with Go microservices, low-latency transaction routing, and enterprise ledger synchronization.',
    imageUrl: '/dashboard_mockup.png',
    videoUrl: '/hero.mp4',
    liveUrl: 'https://shifitlabs.com/demo/nova',
    tags: ['Go', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS'],
    client: 'Global FinCorp',
    featured: true,
    createdAt: '2026-01-15'
  },
  {
    id: 'proj-2',
    title: 'Aura Luxury Hotel & Travel Portal',
    category: 'web-development',
    categoryName: 'Website Development',
    description: 'High-performance interactive booking engine and headless eCommerce ecosystem featuring 3D room walkthroughs and sub-second global page loads.',
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '',
    liveUrl: 'https://shifitlabs.com/demo/aura',
    tags: ['Next.js', 'Tailwind CSS', 'Stripe', 'Headless CMS'],
    client: 'Aura Hospitality',
    featured: true,
    createdAt: '2026-02-10'
  },
  {
    id: 'proj-3',
    title: 'Orbit AI Workflow Intelligence',
    category: 'ai-automation',
    categoryName: 'AI & Automation',
    description: 'Autonomous document extraction and intelligent workflow engine integrating multi-model LLMs to automate invoice reconciliations and business reporting.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '/hero.mp4',
    liveUrl: 'https://shifitlabs.com/demo/orbit-ai',
    tags: ['Python', 'FastAPI', 'OpenAI API', 'LangChain', 'Redis'],
    client: 'Logistics Core Inc.',
    featured: true,
    createdAt: '2026-03-01'
  },
  {
    id: 'proj-4',
    title: 'Pulse Health OS & Patient Dashboard',
    category: 'ui-ux-design',
    categoryName: 'UI/UX & Product Design',
    description: 'Unified medical telemetry design system crafted for iPad and desktop with zero-cognitive-overload navigation and WCAG 2.1 AAA accessibility baselines.',
    imageUrl: '/dashboard_mockup.png',
    videoUrl: '',
    liveUrl: 'https://shifitlabs.com/demo/pulse-ux',
    tags: ['Figma', 'Design Systems', 'UX Research', 'Prototyping'],
    client: 'Pulse MedTech',
    featured: false,
    createdAt: '2026-03-20'
  },
  {
    id: 'proj-5',
    title: 'Verve Studio Complete Brand Identity',
    category: 'branding',
    categoryName: 'Branding & Visual Identity',
    description: 'Comprehensive global brand system, generative visual language, typography guidelines, and digital brand collateral for a venture-backed design studio.',
    imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '',
    liveUrl: 'https://shifitlabs.com/demo/verve-brand',
    tags: ['Brand Strategy', 'Visual Identity', 'Typography', 'Styleguide'],
    client: 'Verve Ventures',
    featured: false,
    createdAt: '2026-04-05'
  },
  {
    id: 'proj-6',
    title: 'Quantum Motion Launch Showreel',
    category: 'video-motion',
    categoryName: 'Video & Motion Graphics',
    description: 'High-energy 3D product demonstration video with cinematic sound design, procedural particle simulations, and logo animation for international launch.',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '/hero.mp4',
    liveUrl: '',
    tags: ['After Effects', 'Cinema 4D', 'Octane', 'Sound FX'],
    client: 'Quantum Dynamics',
    featured: true,
    createdAt: '2026-04-18'
  }
];

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [projects, setProjects] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load portfolio projects from localStorage:', e);
    }
    return defaultProjects;
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (e) {
      console.error('Failed to persist portfolio projects:', e);
    }
  }, [projects]);

  // Actions
  const addProject = (projectData) => {
    const newProject = {
      ...projectData,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProjects(prev => [newProject, ...prev]);
    return newProject;
  };

  const updateProject = (id, updatedData) => {
    setProjects(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updatedData } : item))
    );
  };

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(item => item.id !== id));
  };

  const resetToDefault = () => {
    setProjects(defaultProjects);
  };

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        deleteProject,
        resetToDefault,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
