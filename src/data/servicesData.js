export const serviceCategories = [
  {
    id: 'software-development',
    slug: 'software-development',
    name: 'Software Development',
    eyebrow: 'ENTERPRISE & PRODUCT ENGINEERING',
    headline: 'High-Performance Custom Software Built for Scale',
    shortDesc: 'Custom applications, robust business systems, database architecture, and mission-critical enterprise solutions engineered for reliability.',
    iconName: 'Code2',
    bentoSpan: 'md:col-span-2 md:row-span-1',
    accentColor: 'blue',
    gradientBg: 'from-blue-600/15 via-blue-500/5 to-transparent',
    featured: true,
    process: [
      { step: '01', title: 'Discover', desc: 'Requirements analysis, architectural scoping, security baselines, and feasibility validation.' },
      { step: '02', title: 'Plan', desc: 'System architecture blueprints, API contract specifications, data schemas, and sprint roadmap.' },
      { step: '03', title: 'Design', desc: 'Data modeling, state machine workflows, service boundary mapping, and modular architecture.' },
      { step: '04', title: 'Develop', desc: 'Agile development cycles with continuous automated testing, code reviews, and containerization.' },
      { step: '05', title: 'Deliver', desc: 'Staging validation, zero-downtime deployment, data migrations, and production launch.' },
      { step: '06', title: 'Support', desc: 'SLA-backed maintenance, telemetry monitoring, performance profiling, and iterative feature scaling.' }
    ],
    faqs: [
      {
        q: 'How do you determine software project timelines and costs?',
        a: 'Every software engagement begins with an architectural discovery phase. We break down business requirements into functional modules, estimate engineering hours based on complexity, and provide transparent milestone-based proposals.'
      },
      {
        q: 'Do we own the full source code and intellectual property?',
        a: 'Yes. Upon full project completion and milestone sign-off, all custom-engineered source code, infrastructure scripts, and documentation are transferred entirely to your organization.'
      },
      {
        q: 'What technology stacks does SHIFIT LABS specialize in?',
        a: 'Our engineering stack spans modern scalable backends (Go, Node.js, Python, Rust, PostgreSQL), cross-platform and mobile frameworks (React Native, Flutter, Swift, Kotlin), and cloud-native infrastructure (AWS, Docker, Kubernetes).'
      },
      {
        q: 'How are post-launch bug fixes and maintenance managed?',
        a: 'All our custom software deliveries include a standard stabilization warranty period, followed by optional structured SLA maintenance plans covering security patches, updates, and ongoing enhancements.'
      }
    ],
    services: [
      {
        id: 'custom-software-development',
        title: 'Custom Software Development',
        status: 'Available',
        description: 'End-to-end custom software applications architected to solve specialized business challenges that off-the-shelf software cannot address.',
        deliverables: ['System Architecture Blueprint', 'Production Source Code', 'Automated Test Suites', 'Deployment Documentation'],
        useCase: 'Growing businesses and mid-market organizations replacing fragmented tools with unified proprietary systems.',
        clientInputs: 'Business workflow specifications, existing tool limitations, required integrations, and target user roles.'
      },
      {
        id: 'web-applications',
        title: 'Web Applications',
        status: 'Available',
        description: 'High-throughput, responsive cloud web applications offering real-time collaboration, role-based access, and sub-second load times.',
        deliverables: ['Full-stack Application', 'REST/GraphQL APIs', 'Authentication & RBAC', 'Cloud Hosting Scripts'],
        useCase: 'SaaS startups and enterprises delivering browser-based software to thousands of active daily users.',
        clientInputs: 'Feature scope, target browser environments, user volume projections, and compliance criteria.'
      },
      {
        id: 'mobile-applications',
        title: 'Android & iOS Mobile Applications',
        status: 'Available',
        description: 'Native and cross-platform mobile apps engineered for 120fps fluid interaction, offline data synchronization, and store compliance.',
        deliverables: ['iOS & Android Builds', 'Store Submission Support', 'Backend Sync API', 'Analytics Instrumentation'],
        useCase: 'Consumer-facing brands, on-demand services, and workforce field applications requiring mobile accessibility.',
        clientInputs: 'Target OS versions, mobile-specific hardware needs (camera, GPS, biometrics), and App Store account credentials.'
      },
      {
        id: 'desktop-applications',
        title: 'Desktop Applications',
        status: 'Planned',
        description: 'High-performance cross-platform desktop software designed for hardware integration, deep local processing, and offline resilience.',
        deliverables: ['Installers for Windows/macOS/Linux', 'Auto-update Pipeline', 'Local SQLite/Storage Layer'],
        useCase: 'Heavy data crunching, peripheral hardware communication, or restricted intranet work environments.',
        clientInputs: 'Target operating system specifications, local hardware drivers, and peripheral interfaces.'
      },
      {
        id: 'business-management-systems',
        title: 'Business Management Systems',
        status: 'Available',
        description: 'Centralized operational software unifying department workflows, approvals, employee management, and organizational intelligence.',
        deliverables: ['Centralized Admin Portal', 'Approval Hierarchy Engine', 'Audit Logs', 'Executive KPI Dashboards'],
        useCase: 'Enterprises managing complex internal operations across multiple branches, departments, or regions.',
        clientInputs: 'Organizational chart, current manual bottlenecks, reporting requirements, and compliance guidelines.'
      },
      {
        id: 'inventory-systems',
        title: 'Inventory Systems',
        status: 'Available',
        description: 'Real-time stock tracking, multi-warehouse allocation, low-stock threshold triggers, and barcode/QR scanning integration.',
        deliverables: ['Stock Tracking Engine', 'Barcode/QR Scanning Modules', 'Supplier Reorder Workflows', 'Audit History Logs'],
        useCase: 'Retailers, wholesalers, and e-commerce companies struggling with stock discrepancies or multi-location inventory.',
        clientInputs: 'SKU structure, warehouse locations, stock movement rules, and current hardware scanners.'
      },
      {
        id: 'pos-billing-systems',
        title: 'POS and Billing Systems',
        status: 'Available',
        description: 'Point-of-Sale checkout terminals supporting split payments, digital receipts, fiscal compliance, and offline sales buffering.',
        deliverables: ['POS Cashier Interface', 'Thermal Receipt Printing Integration', 'Payment Terminal Drivers', 'Daily End-of-Day Balancing'],
        useCase: 'Brick-and-mortar stores, boutique retailers, and hospitality counters needing fast and crash-proof checkout.',
        clientInputs: 'Payment gateways used, fiscal tax rules, receipt printer models, and till hardware specs.'
      },
      {
        id: 'booking-systems',
        title: 'Booking Systems',
        status: 'Available',
        description: 'Interactive appointment scheduling, real-time seat/room availability calendars, calendar sync, and automated SMS/email reminders.',
        deliverables: ['Customer Booking Widget', 'Staff Management Calendar', 'Automated Reminder Engine', 'Payment Gateways'],
        useCase: 'Medical clinics, professional service consultancies, rental agencies, and appointment-based businesses.',
        clientInputs: 'Service duration rules, staff availability schedules, cancellation policies, and preferred calendar platforms.'
      },
      {
        id: 'school-management-systems',
        title: 'School Management Systems',
        status: 'Planned',
        description: 'Comprehensive academic software coordinating student enrollments, attendance, gradebooks, parent communications, and fees.',
        deliverables: ['Student & Teacher Portals', 'Attendance Tracking', 'Gradebook Engine', 'Fee Invoicing Modules'],
        useCase: 'Private schools, training academies, and educational institutions upgrading administrative administration.',
        clientInputs: 'Academic term structure, fee collection schedule, grading rubric criteria, and parent notification preferences.'
      },
      {
        id: 'crm',
        title: 'Customer Relationship Management (CRM)',
        status: 'Available',
        description: 'Tailored lead tracking pipelines, automated follow-up sequences, deal stage forecasting, and unified customer communication histories.',
        deliverables: ['Pipeline Kanban Boards', 'Contact & Deal Databases', 'Email Sync Engine', 'Sales Velocity Reports'],
        useCase: 'B2B sales teams, high-ticket service firms, and agencies scaling inbound and outbound revenue operations.',
        clientInputs: 'Sales funnel stages, communication channels to log, custom field requirements, and lead assignment rules.'
      },
      {
        id: 'erp',
        title: 'Enterprise Resource Planning (ERP)',
        status: 'Planned',
        description: 'Modular enterprise resource platforms connecting procurement, HR, manufacturing, finance, and logistics into a single source of truth.',
        deliverables: ['Cross-Department Core Modules', 'Financial Ledger Integration', 'Role-Based Security Matrix', 'API Connectors'],
        useCase: 'Medium to large enterprises outgrowing piecemeal SaaS subscriptions and seeking unified data governance.',
        clientInputs: 'Current software ecosystem audit, data migration schemas, compliance standards, and phased rollout timeline.'
      },
      {
        id: 'database-design',
        title: 'Database Design & Optimization',
        status: 'Available',
        description: 'Normalized relational and NoSQL database modeling, query index optimization, sharding strategies, and zero-loss backup architecture.',
        deliverables: ['Entity Relationship Diagrams (ERD)', 'Optimized SQL Schemas', 'Query Indexing Plan', 'Automated Replication Scripts'],
        useCase: 'Platforms experiencing slow queries, database locks, or preparing for 10x data volume scale.',
        clientInputs: 'Current database schema, query execution logs, peak load concurrency stats, and storage growth projections.'
      },
      {
        id: 'software-testing',
        title: 'Software Testing & Quality Assurance',
        status: 'Available',
        description: 'Automated end-to-end integration tests, regression test suites, manual exploratory QA, and security vulnerability scanning.',
        deliverables: ['Automated Cypress/Playwright Suites', 'Defect Audit Reports', 'Load Testing Benchmarks', 'QA Sign-off Certification'],
        useCase: 'Companies deploying mission-critical releases that cannot afford downtime, functional bugs, or security leaks.',
        clientInputs: 'Application access, user journey flows, target load metrics, and critical business paths.'
      },
      {
        id: 'software-maintenance',
        title: 'Software Maintenance & Support',
        status: 'Available',
        description: 'Continuous server monitoring, third-party dependency updates, security vulnerability patching, and performance tuning.',
        deliverables: ['Monthly Uptime Reports', 'Security Patch Releases', 'Incident Response Runbooks', 'Dedicated Support Slack Channel'],
        useCase: 'Businesses running custom software without a full-time in-house devops or maintenance engineering team.',
        clientInputs: 'Repository access, server credentials, current error logs, and priority SLA expectations.'
      }
    ]
  },

  {
    id: 'web-development',
    slug: 'web-development',
    name: 'Website Development',
    eyebrow: 'DIGITAL ARCHITECTURE & WEB ENGINEERING',
    headline: 'Modern, Responsive & SEO-Optimized Websites',
    shortDesc: 'Fast, secure, responsive websites tailored for business growth, corporate authority, e-commerce conversion, and seamless content management.',
    iconName: 'Globe',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    accentColor: 'indigo',
    gradientBg: 'from-indigo-600/15 via-blue-500/5 to-transparent',
    featured: true,
    process: [
      { step: '01', title: 'Discover', desc: 'Brand audit, audience personas, content structure analysis, and conversion target definitions.' },
      { step: '02', title: 'Plan', desc: 'Sitemap structuring, technical stack selection, URL hierarchies, and SEO baseline mapping.' },
      { step: '03', title: 'Design', desc: 'Wireframing key templates, visual UI design, responsive breakpoints, and interaction choreography.' },
      { step: '04', title: 'Develop', desc: 'Clean semantic coding, CMS integration, speed optimization, and cross-browser QA testing.' },
      { step: '05', title: 'Launch', desc: 'Domain configuration, SSL setup, structured data verification, and Google Search Console indexing.' },
      { step: '06', title: 'Support', desc: 'Content updates, core security patches, automated backups, and monthly performance audits.' }
    ],
    faqs: [
      {
        q: 'Do you build on custom code or CMS platforms like WordPress?',
        a: 'We evaluate your team’s editing needs. We engineer custom high-performance React/Next.js platforms for fast, modern web applications, and headless or customized WordPress setups when intuitive non-technical blogging and editing are prioritized.'
      },
      {
        q: 'Will our website be fully mobile responsive and optimized for speed?',
        a: 'Every website we deliver is engineered mobile-first with adaptive layouts, compressed modern image formats (WebP/AVIF), clean asset bundles, and targets 90+ Google PageSpeed Core Web Vitals.'
      },
      {
        q: 'How does SEO factor into your development process?',
        a: 'Technical SEO is baked into every build: semantic HTML5 markup, canonical URLs, dynamic OpenGraph social meta tags, automated XML sitemaps, structured Schema.org markup, and clean URL routing.'
      },
      {
        q: 'Can we easily update text and images ourselves after launch?',
        a: 'Yes. We provide an intuitive content management interface with tailored editing fields, accompanied by brief recorded video walkthroughs demonstrating how to add pages, blog posts, and media.'
      }
    ],
    services: [
      {
        id: 'business-websites',
        title: 'Business Websites',
        status: 'Available',
        description: 'Clean, professional corporate web presences engineered to establish authority, articulate service value, and generate qualified inbound leads.',
        deliverables: ['Custom Responsive Templates', 'Lead Capture Inquiries', 'Google Business Integration', 'Analytics Tracking'],
        useCase: 'Service providers, consultancies, legal firms, and commercial businesses seeking a modern digital presence.',
        clientInputs: 'Company overview, key service descriptions, brand collateral, and primary conversion objectives.'
      },
      {
        id: 'corporate-websites',
        title: 'Corporate Websites',
        status: 'Available',
        description: 'Scalable multi-page corporate web architectures with investor relations, career portals, executive bios, and governance transparency.',
        deliverables: ['Multi-Department Pages', 'Investor/News Hub', 'Careers Application Form', 'Multi-Language Architecture'],
        useCase: 'Mid-to-large enterprises, public companies, and multinational organizations requiring corporate authority.',
        clientInputs: 'Corporate brand guidelines, governance documents, department stakeholder sign-offs, and hosting requirements.'
      },
      {
        id: 'e-commerce-websites',
        title: 'E-commerce Websites',
        status: 'Available',
        description: 'High-conversion online storefronts with frictionless checkout flows, automated inventory syncing, tax calculation, and payment gateways.',
        deliverables: ['Catalog & Product Detail Pages', 'Secure Checkout Engine', 'Cart Abandonment Automations', 'Order Management Portal'],
        useCase: 'Direct-to-consumer brands and wholesalers selling products online at scale.',
        clientInputs: 'Product catalog details, shipping tier policies, payment merchant accounts, and tax requirements.'
      },
      {
        id: 'landing-pages',
        title: 'High-Conversion Landing Pages',
        status: 'Available',
        description: 'Laser-focused single-page conversion funnels crafted for specific advertising campaigns, product launches, or event registrations.',
        deliverables: ['Conversion-Tuned Layout', 'A/B Testing Readiness', 'CRM Lead Webhook Hookup', 'Instant Page Speed Optimization'],
        useCase: 'Marketing teams running Google Ads, Meta Ads, or launching a new product initiative.',
        clientInputs: 'Ad campaign messaging, target customer pain points, offer details, and analytics pixel IDs.'
      },
      {
        id: 'portfolio-websites',
        title: 'Portfolio Websites',
        status: 'Available',
        description: 'Visual-first showcases with masonry layouts, subtle image zoom animations, and case study storytelling for creators and agencies.',
        deliverables: ['Interactive Project Gallery', 'Case Study Deep-Dives', 'Contact & Booking Modal', 'Custom Typography Pairing'],
        useCase: 'Architects, photographers, interior designers, creative directors, and boutique design studios.',
        clientInputs: 'High-resolution project imagery, project descriptions, awards, and personal brand story.'
      },
      {
        id: 'tourism-websites',
        title: 'Tourism & Travel Websites',
        status: 'Planned',
        description: 'Immersive destination showcases featuring interactive tour itineraries, seasonal package bookings, and multi-currency pricing.',
        deliverables: ['Tour Package Builder', 'Itinerary Visual Maps', 'Inquiry Booking Form', 'Currency Switcher'],
        useCase: 'Tour operators, regional tourism boards, and destination management agencies.',
        clientInputs: 'Tour itineraries, destination photography, pricing schedules, and transport logistics.'
      },
      {
        id: 'hotel-restaurant-websites',
        title: 'Hotel & Restaurant Websites',
        status: 'Available',
        description: 'Atmospheric hospitality web experiences featuring digital dining menus, virtual room previews, and table reservation hooks.',
        deliverables: ['Responsive Menu System', 'Room/Table Reservation Links', 'Location & Hours Widget', 'Instagram Feed Sync'],
        useCase: 'Boutique hotels, resorts, fine dining restaurants, and hospitality groups.',
        clientInputs: 'Food & beverage menus, interior photography, reservation engine links (OpenTable/Resy/direct), and room pricing.'
      },
      {
        id: 'educational-websites',
        title: 'Educational & Course Websites',
        status: 'Planned',
        description: 'Structured course directories, academic program outlines, admission portals, and faculty directories for educational institutions.',
        deliverables: ['Program & Course Filter', 'Application Form Pipeline', 'Faculty Directory', 'Academic Calendar'],
        useCase: 'Universities, colleges, private institutes, and specialized vocational bootcamps.',
        clientInputs: 'Curriculum catalogs, admissions timeline, fee schedules, and accreditation badges.'
      },
      {
        id: 'blogs',
        title: 'Blogs & Editorial Publications',
        status: 'Available',
        description: 'Clean reading typography, category tagging, estimated read times, author profiles, and newsletter subscription capture.',
        deliverables: ['Editorial Grid Layout', 'Rich-Text Formatting', 'Author Box & Social Share', 'Newsletter Capture Form'],
        useCase: 'Thought leaders, industry media publications, and companies prioritizing content marketing.',
        clientInputs: 'Publication topic categories, editorial guidelines, newsletter provider, and author bios.'
      },
      {
        id: 'website-redesign',
        title: 'Website Redesign',
        status: 'Available',
        description: 'Comprehensive digital overhaul of outdated, slow, or low-converting websites, preserving SEO rank while modernizing branding.',
        deliverables: ['UI/UX Complete Redesign', '301 Redirect Mapping Plan', 'Performance Modernization', 'Brand Elevation'],
        useCase: 'Companies with websites older than 3 years whose visuals no longer reflect their current organizational stature.',
        clientInputs: 'Existing website URL, analytics traffic data, list of core pain points, and aspirational benchmark sites.'
      },
      {
        id: 'responsive-development',
        title: 'Responsive Cross-Device Development',
        status: 'Available',
        description: 'Retrofitting non-responsive sites or building pixel-accurate fluid interfaces that render flawlessly from small phones to ultrawide displays.',
        deliverables: ['Fluid Breakpoint Testing', 'Mobile Navigation Refactor', 'Touch Gesture Optimizations', 'Device Lab Verification'],
        useCase: 'Websites with high mobile traffic suffering from high mobile bounce rates and clumsy navigation.',
        clientInputs: 'Current codebase or design files, mobile bounce analytics, and target handheld device profiles.'
      },
      {
        id: 'wordpress',
        title: 'WordPress Development',
        status: 'Available',
        description: 'Custom Gutenberg block themes, tailored custom post types, secure plugin architecture, and lightweight code without bloated builders.',
        deliverables: ['Custom Block Theme', 'Custom Post Types & Fields', 'Security Hardening', 'Editor Training Video'],
        useCase: 'Marketing teams wanting full internal control over publishing without depending on engineers for every copy edit.',
        clientInputs: 'Content wireframes, required custom fields, third-party plugin requirements, and hosting access.'
      },
      {
        id: 'maintenance',
        title: 'Website Maintenance & Security',
        status: 'Available',
        description: 'Regular core updates, off-site encrypted backups, malware scanning, uptime alerting, and ongoing copy/image modifications.',
        deliverables: ['Weekly Automated Backups', 'Security Vulnerability Monitoring', 'Core & Plugin Updates', 'Monthly Hours for Content Edits'],
        useCase: 'Busy business owners who want reliable website uptime without managing server maintenance themselves.',
        clientInputs: 'CMS admin credentials, hosting provider dashboard, and primary incident contact.'
      },
      {
        id: 'domain-hosting',
        title: 'Domain, DNS & Cloud Hosting Setup',
        status: 'Available',
        description: 'Enterprise DNS configuration, SSL/TLS certificate installation, CDN edge caching setup, and reliable high-speed cloud hosting deployment.',
        deliverables: ['DNS Record Configuration (Cloudflare/Route53)', 'SSL/TLS Certificate Installation', 'CDN Global Cache Setup', 'DMARC/DKIM Email Records'],
        useCase: 'Companies purchasing a new domain or migrating away from slow, unmanaged shared hosting.',
        clientInputs: 'Domain registrar account, hosting preferences, and business email provider.'
      },
      {
        id: 'website-seo',
        title: 'Website On-Page & Technical SEO',
        status: 'Available',
        description: 'Search engine foundational setup: Meta title & description optimization, H1-H6 semantic structure, image alt text, and sitemap indexing.',
        deliverables: ['Keyword Mapping Plan', 'Meta Title & Description Overhaul', 'Schema.org JSON-LD Structured Data', 'Google Search Console Verification'],
        useCase: 'New websites seeking organic Google visibility and clear keyword indexing from launch.',
        clientInputs: 'Target geographic market, core target search terms, and Google account for Search Console.'
      },
      {
        id: 'speed-optimization',
        title: 'Speed & Core Web Vitals Optimization',
        status: 'Available',
        description: 'Auditing and eliminating page bloat, deferring non-critical scripts, compressing assets, and boosting Google PageSpeed scores to 90+.',
        deliverables: ['Core Web Vitals Audit', 'Asset Minification & Deferral', 'Next-Gen Image Format Conversion', 'Before & After Lighthouse Benchmark'],
        useCase: 'E-commerce and lead-gen sites where slow load times are damaging Google rankings and conversion rates.',
        clientInputs: 'Website URL, hosting server access, and list of third-party tracking scripts in use.'
      }
    ]
  },

  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    name: 'UI/UX & Product Design',
    eyebrow: 'HUMAN-CENTERED DIGITAL INTERFACES',
    headline: 'User-Centered, Intuitive & Aesthetic Digital Experiences',
    shortDesc: 'Product design that bridges business objectives with effortless human interaction through rigorous research, design systems, and rapid prototyping.',
    iconName: 'Layout',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    accentColor: 'cyan',
    gradientBg: 'from-cyan-500/15 via-blue-500/5 to-transparent',
    featured: false,
    process: [
      { step: '01', title: 'Discover', desc: 'Stakeholder interviews, user persona identification, competitive benchmarking, and UX heuristic audits.' },
      { step: '02', title: 'Plan', desc: 'Information architecture, user journey maps, user stories, and conversion hierarchy definition.' },
      { step: '03', title: 'Design', desc: 'Low-fidelity wireframing followed by high-fidelity design systems, tokens, and dark/light components.' },
      { step: '04', title: 'Prototype', desc: 'Clickable Figma prototypes with micro-interactions, transition timing, and responsive state flows.' },
      { step: '05', title: 'Test', desc: 'Usability testing, task completion validation, accessibility contrast verification, and iteration.' },
      { step: '06', title: 'Handoff', desc: 'Pixel-perfect developer handoff specs, design token documentation, and asset exports.' }
    ],
    faqs: [
      {
        q: 'What deliverables do you provide at the end of a UI/UX project?',
        a: 'You receive an organized, production-ready Figma project file containing design tokens (typography, color, spacing), responsive desktop/tablet/mobile artboards, reusable component variants, and interactive clickable prototypes.'
      },
      {
        q: 'Do you design with engineering feasibility in mind?',
        a: 'Always. Because SHIFIT LABS is also an engineering company, our designers work hand-in-hand with frontend developers to ensure every component, animation, and responsive behavior can be cleanly implemented in code.'
      },
      {
        q: 'Can you help redesign an existing product that feels dated or confusing?',
        a: 'Yes. We conduct a heuristic evaluation of your existing application, identify drop-off points in user journeys, and propose a modernized interface that improves clarity and task completion rates.'
      }
    ],
    services: [
      {
        id: 'website-ui',
        title: 'Website UI Design',
        status: 'Available',
        description: 'Modern, high-conversion visual design for marketing websites, SaaS landing pages, and institutional web presences.',
        deliverables: ['Desktop & Mobile Figma Artboards', 'Typography & Color Hierarchy', 'Visual Assets & Iconography', 'Developer Handoff Specs'],
        useCase: 'Brands wanting a distinctive, premium visual presence that elevates their market positioning.',
        clientInputs: 'Brand guidelines, content copy, inspirational references, and conversion goals.'
      },
      {
        id: 'mobile-app-ui',
        title: 'Mobile App UI Design',
        status: 'Available',
        description: 'Ergonomic iOS and Android interface layouts designed around native navigation conventions, thumbs-reach patterns, and tactile micro-states.',
        deliverables: ['iOS & Android Screen Flows', 'Component States (Empty, Error, Loading)', 'Interactive Prototype', 'Exported SVG/Vector Assets'],
        useCase: 'Startups and product teams building or overhauling a smartphone application.',
        clientInputs: 'App concept brief, target operating system guidelines, and user persona descriptions.'
      },
      {
        id: 'dashboard-design',
        title: 'Dashboard & Web App Design',
        status: 'Available',
        description: 'Information-dense, clean dashboard interfaces that turn complex data, analytics, and administrative controls into digestible views.',
        deliverables: ['Data Visualization Components', 'Filter & Table UX Patterns', 'Dark/Light Theme Foundations', 'Sidebar & Navigation Matrix'],
        useCase: 'B2B SaaS platforms, analytics tools, internal enterprise tools, and financial software.',
        clientInputs: 'Key data metrics to display, primary user actions, user permission levels, and data density requirements.'
      },
      {
        id: 'wireframing',
        title: 'Wireframing & Information Architecture',
        status: 'Available',
        description: 'Structural low-fidelity blueprints establishing visual hierarchy, page layouts, and content prioritization before visual styling begins.',
        deliverables: ['Low-Fidelity Screen Schematics', 'Content Block Mapping', 'Navigation Tree Diagram', 'User Flow Blueprint'],
        useCase: 'Complex products that need functional alignment between founders, product managers, and developers first.',
        clientInputs: 'Feature wishlist, prioritized user tasks, and existing content documents.'
      },
      {
        id: 'prototyping',
        title: 'Interactive Clickable Prototyping',
        status: 'Available',
        description: 'Realistic, high-fidelity clickable Figma prototypes simulating transitions, modal overlays, dropdowns, and form inputs for validation.',
        deliverables: ['Shareable Interactive Prototype Link', 'User Testing Scenarios', 'Micro-Interaction Specifications'],
        useCase: 'Founders pitching to investors, validating concepts with real users, or aligning development teams.',
        clientInputs: 'Approved wireframes or UI mockups and desired interactive user flows.'
      },
      {
        id: 'ux-research',
        title: 'UX Research & Competitive Audits',
        status: 'Available',
        description: 'In-depth qualitative research, competitor teardowns, user problem interviews, and heuristic analysis identifying product gaps.',
        deliverables: ['Competitive Benchmark Deck', 'Heuristic Evaluation Report', 'User Persona Profiles', 'Actionable UX Recommendations'],
        useCase: 'Teams seeking objective clarity on why users struggle or drop out of their current product funnel.',
        clientInputs: 'Access to current product, user analytics data, and target competitor list.'
      },
      {
        id: 'user-journey-mapping',
        title: 'User Journey Mapping',
        status: 'Available',
        description: 'Visual end-to-end mapping of customer touchpoints from initial awareness to onboarding, daily usage, and account retention.',
        deliverables: ['Touchpoint Journey Maps', 'Friction Point Heatmaps', 'Opportunity Matrix', 'Service Blueprint Diagram'],
        useCase: 'Products looking to reduce onboarding drop-off and streamline customer progression.',
        clientInputs: 'Customer lifecycle stages, known drop-off areas, and customer support tickets.'
      },
      {
        id: 'design-systems',
        title: 'Design Systems & Component Libraries',
        status: 'Available',
        description: 'Comprehensive, tokenized Figma component libraries with auto-layout, atomic variants, typography scales, and accessibility tokens.',
        deliverables: ['Tokenized Component Library', 'Usage Documentation & Guidelines', 'Interactive Variants & States', 'Design Token JSON (Optional)'],
        useCase: 'Scaling product teams needing visual consistency and faster engineering velocity across multiple squads.',
        clientInputs: 'Existing UI files, brand guidelines, and target frontend framework (React, Vue, Tailwind).'
      },
      {
        id: 'interactive-prototypes',
        title: 'Advanced Micro-Interaction Design',
        status: 'Planned',
        description: 'Fine-tuned motion design for complex state transitions, celebratory success states, gestures, and tactile UI feedback.',
        deliverables: ['Principle/Lottie Motion Assets', 'Easing Curves & Duration Specs', 'Developer Implementation Guides'],
        useCase: 'Consumer-grade products aiming for premium, delightful polish that separates them from commoditized competitors.',
        clientInputs: 'Approved static UI artboards and key interactive moments to elevate.'
      },
      {
        id: 'usability-testing',
        title: 'Usability Testing & Evaluation',
        status: 'Available',
        description: 'Moderated and unmoderated user testing sessions evaluating task success rates, time-to-complete, and user confusion points.',
        deliverables: ['Test Protocol & Script', 'Session Video Highlights & Notes', 'SUS (System Usability Scale) Score', 'Actionable Fix Roadmap'],
        useCase: 'Validating new feature concepts or major redesigns with real prospective customers before costly development.',
        clientInputs: 'Target user demographic criteria and functional prototype or staging link.'
      },
      {
        id: 'ui-ux-redesign',
        title: 'Product UI/UX Redesign',
        status: 'Available',
        description: 'Holistic modernization of aging digital interfaces, improving visual sophistication, contrast ratios, and modern UX conventions.',
        deliverables: ['Before/After Comparative Audit', 'Refactored Component System', 'Updated Core Screen Flows', 'Implementation Roadmap'],
        useCase: 'Legacy software systems seeking to win against modern venture-backed competitors.',
        clientInputs: 'Access to current product, user feedback complaints, and strategic business pivots.'
      },
      {
        id: 'saas-interface-design',
        title: 'SaaS Interface Design',
        status: 'Available',
        description: 'Specialized interface architecture for multi-tenant software, covering onboarding checklists, billing tiers, account settings, and tables.',
        deliverables: ['Full SaaS User Flow (Auth to Settings)', 'Billing & Upgrade UI Patterns', 'Empty States & Guidance Tooltips', 'Exported Handoff Package'],
        useCase: 'Bootstrapped and funded SaaS founders launching or leveling up their subscription software.',
        clientInputs: 'SaaS business model, user permission roles, onboarding requirements, and feature list.'
      }
    ]
  },

  {
    id: 'graphic-design',
    slug: 'graphic-design',
    name: 'Graphic Design',
    eyebrow: 'VISUAL COMMUNICATION & MARKETING CREATIVES',
    headline: 'Creative Visual Designs for Digital, Print & Marketing Needs',
    shortDesc: 'Compelling visual creative assets tailored for social campaigns, corporate collateral, event branding, marketing literature, and print production.',
    iconName: 'Palette',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    accentColor: 'violet',
    gradientBg: 'from-violet-600/15 via-purple-500/5 to-transparent',
    featured: false,
    process: [
      { step: '01', title: 'Discover', desc: 'Creative briefing, brand asset review, format requirements, and target audience alignment.' },
      { step: '02', title: 'Plan', desc: 'Concept moodboarding, visual hierarchy structuring, copy placement, and print dimension checks.' },
      { step: '03', title: 'Design', desc: 'Crafting multiple creative concept variations exploring color, typography, and visual focal points.' },
      { step: '04', title: 'Refine', desc: 'Collaborative feedback round, typography micro-adjustments, and color profile calibration.' },
      { step: '05', title: 'Deliver', desc: 'Production-ready file preparation: high-res vector formats, bleed margins for print, and web-ready exports.' },
      { step: '06', title: 'Support', desc: 'Assisting with print vendor inquiries and seasonal asset dimension extensions.' }
    ],
    faqs: [
      {
        q: 'What file formats do you deliver for graphic design projects?',
        a: 'We deliver industry-standard formats according to project needs: print-ready CMYK PDFs with 300 DPI and bleed marks, editable source files (Adobe Illustrator / Photoshop / InDesign / Figma), and web-optimized RGB PNGs, JPEGs, and SVGs.'
      },
      {
        q: 'Can you work within our established company brand guidelines?',
        a: 'Yes. If you have an established brand guide, we adhere strictly to your specified color palettes, font pairings, logo clear spaces, and photography art direction.'
      },
      {
        q: 'Do you offer rush or expedited turnarounds for urgent events?',
        a: 'We accommodate expedited timelines depending on studio schedule and project scope. Contact us through our project form with your exact deadline.'
      }
    ],
    services: [
      {
        id: 'social-media-posts',
        title: 'Social Media Posts & Banners',
        status: 'Available',
        description: 'Scroll-stopping graphics optimized for Instagram, LinkedIn, Facebook, and X feeds, carousels, and story formats.',
        deliverables: ['Custom Grid & Story Graphics', 'Editable Canva/Figma Templates', 'High-Res Web Exports (PNG/JPEG)'],
        useCase: 'Brands maintaining active marketing channels requiring consistent visual authority.',
        clientInputs: 'Copy/captions, brand logos, primary color codes, and target platform formats.'
      },
      {
        id: 'advertising-posters',
        title: 'Advertising Posters & Billboards',
        status: 'Available',
        description: 'High-impact large-format poster and billboard creatives engineered for instant distance readability and strong recall.',
        deliverables: ['Vector Print-Ready CMYK Files', 'Bleed & Crop Margin Verification', 'Digital Display Adaptation'],
        useCase: 'Product launches, conference venues, retail campaigns, and outdoor transit marketing.',
        clientInputs: 'Exact print dimensions, printing vendor technical specs, headline copy, and call-to-action.'
      },
      {
        id: 'flyers',
        title: 'Flyers & Leaflets',
        status: 'Available',
        description: 'Single and double-sided promotional flyers designed to convey offers, event details, and product value clearly.',
        deliverables: ['Print-Ready PDF with Bleeds', 'Digital Web/PDF Version', 'Source Files'],
        useCase: 'Local business promotions, sales drives, trade show handouts, and community campaigns.',
        clientInputs: 'Flyer dimensions (A5, A4, DL), promotional copy, contact info, and imagery.'
      },
      {
        id: 'brochures',
        title: 'Corporate Brochures & Booklets',
        status: 'Available',
        description: 'Multi-page folded brochures (tri-fold, bi-fold, z-fold) and bound booklets presenting services with structured elegance.',
        deliverables: ['Folded Layout Press Files', 'Interactive Digital Flipping PDF', 'Typography Hierarchy Setup'],
        useCase: 'Corporate capabilities decks, real estate showcases, institutional presentations, and sales kits.',
        clientInputs: 'Page count estimate, folding preference, high-resolution photos, and finalized copy.'
      },
      {
        id: 'business-cards',
        title: 'Business Cards',
        status: 'Available',
        description: 'Sophisticated executive business card designs incorporating premium print techniques (embossing, foil stamp, spot UV).',
        deliverables: ['Standard & Custom Dimension Files', 'Foil/UV Mask Layers (if applicable)', 'Staff Name Master Template'],
        useCase: 'Founders, executives, and enterprise teams representing their organization in face-to-face engagements.',
        clientInputs: 'Team member names, titles, direct contact details, and printing paper preferences.'
      },
      {
        id: 'invitation-cards',
        title: 'Invitation Cards',
        status: 'Planned',
        description: 'Refined bespoke invitation cards and digital RSVP creatives for corporate galas, product reveals, and VIP occasions.',
        deliverables: ['Print-Ready Card Artwork', 'Matching Envelope Layout', 'Digital Mobile RSVP Image'],
        useCase: 'Corporate celebrations, annual conferences, gallery openings, and milestone events.',
        clientInputs: 'Event date, venue, dress code, guest of honor details, and preferred visual tone.'
      },
      {
        id: 'birthday-greeting-cards',
        title: 'Birthday & Greeting Cards',
        status: 'Planned',
        description: 'Custom illustrated and typographic greeting cards for seasonal corporate well-wishes and personalized milestones.',
        deliverables: ['Folded Greeting Card Artwork', 'Digital Email Card Version'],
        useCase: 'Client appreciation campaigns, holiday corporate mailers, and commemorative celebrations.',
        clientInputs: 'Greeting message, theme preferences, and envelope sizing.'
      },
      {
        id: 'certificates',
        title: 'Certificates of Completion & Achievement',
        status: 'Available',
        description: 'Prestigious official certificates featuring security guilloche patterns, formal typography, and seal placements.',
        deliverables: ['Print-Ready Master PDF', 'Fillable PDF Template for Names', 'Digital Vector Badge Asset'],
        useCase: 'Training academies, educational courses, industry certifications, and corporate awards.',
        clientInputs: 'Institutional logo, signature lines, verification text, and paper dimension (A4/Letter).'
      },
      {
        id: 'banners',
        title: 'Roll-up & Exhibition Banners',
        status: 'Available',
        description: 'Eye-level roll-up retractable banners and backdrop displays designed for clarity in busy exhibition halls.',
        deliverables: ['Exact Stand Specification File', 'High-Resolution 150-300 DPI Export', 'Color Proof Preview'],
        useCase: 'Trade show booths, conference foyers, retail window displays, and press backdrops.',
        clientInputs: 'Stand hardware dimensions, headline message, brand logo, and exhibition lighting details.'
      },
      {
        id: 'event-artwork',
        title: 'Event Artwork & Stage Graphics',
        status: 'Planned',
        description: 'Unified visual suites for conferences: stage LED screen backdrops, lanyard badges, directional signage, and schedule booklets.',
        deliverables: ['Stage LED Display Assets (16:9, 32:9)', 'Attendee Badge Layouts', 'Signage Production Files'],
        useCase: 'Conference producers, industry summits, and corporate annual meetings.',
        clientInputs: 'Stage screen pixel dimensions, venue signage map, sponsor logos, and event schedule.'
      },
      {
        id: 'book-covers',
        title: 'Book & E-book Covers',
        status: 'Planned',
        description: 'Genre-accurate front, spine, and back book cover layouts engineered for Amazon KDP, Apple Books, and physical offset printing.',
        deliverables: ['Print-Ready Wrap (Front, Spine, Back)', 'Kindle/E-book High-Res JPEG', '3D Book Mockups for Promo'],
        useCase: 'Authors, executive thought leaders, corporate whitepaper publishers, and independent presses.',
        clientInputs: 'Page count (for spine calculation), paper stock type, book dimensions, blurb, and ISBN barcode.'
      },
      {
        id: 'menu-cards',
        title: 'Restaurant & Bar Menu Cards',
        status: 'Available',
        description: 'Well-spaced, appetite-stimulating dining and drink menus designed for low-light legibility and seamless seasonal edits.',
        deliverables: ['Multi-Page Dining Menu Print File', 'Cocktail & Beverage Insert Card', 'Mobile QR Menu Web Version'],
        useCase: 'Restaurants, craft cocktail bars, cafes, and hospitality venues.',
        clientInputs: 'Menu items, prices, dietary symbols, and physical menu holder dimensions.'
      },
      {
        id: 'cv-design',
        title: 'Professional CV & Resume Design',
        status: 'Available',
        description: 'Clean, modern executive CV layouts formatted for ATS readability, visual clarity, and commanding presentation.',
        deliverables: ['Print/PDF Executive Resume', 'Cover Letter Companion Template', 'Editable Word/Figma Source'],
        useCase: 'Senior leaders, executives, and specialists aiming to stand out in competitive career transitions.',
        clientInputs: 'Current resume text, career trajectory, target roles, and preferred layout density.'
      },
      {
        id: 'company-profiles',
        title: 'Company Profiles',
        status: 'Available',
        description: 'Authoritative multi-page company capability documents articulating mission, leadership, infrastructure, and case studies.',
        deliverables: ['Interactive Digital PDF with Links', 'High-Res Print-Ready CMYK PDF', 'Editable Slide Deck Version'],
        useCase: 'Enterprises bidding for government contracts, tender proposals, and corporate partnerships.',
        clientInputs: 'Company background, leadership bios, core services, case studies, and compliance certifications.'
      },
      {
        id: 'product-catalogues',
        title: 'Product Catalogues',
        status: 'Available',
        description: 'Structured, SKU-indexed product catalogs with clear specification tables, high-resolution imagery, and order codes.',
        deliverables: ['Paginated Catalog Layout', 'Clickable Table of Contents PDF', 'Print-Ready Separation Files'],
        useCase: 'Manufacturers, industrial distributors, and retail brands presenting comprehensive inventory ranges.',
        clientInputs: 'Product SKU database, product photography, pricing structure, and technical spec sheets.'
      },
      {
        id: 'pitch-decks',
        title: 'Investor Pitch Decks',
        status: 'Available',
        description: 'Narrative-driven, visually compelling slide presentations designed to help founders communicate TAM, unit economics, and vision.',
        deliverables: ['Editable PowerPoint / Keynote / Figma Deck', 'Exported Presentation PDF', 'Chart & Diagram Visual Assets'],
        useCase: 'Startups raising Seed, Series A/B rounds, or corporations pitching strategic joint ventures.',
        clientInputs: 'Rough pitch outline, financial model highlights, competitor landscape, and brand guidelines.'
      },
      {
        id: 'infographics',
        title: 'Infographics & Data Visualizations',
        status: 'Available',
        description: 'Transforming statistical data, survey findings, and technical workflows into engaging visual diagrams for blogs and PR.',
        deliverables: ['Vertical Long-Form Infographic', 'Social Media Carousel Cuts', 'Vector Graphic Elements'],
        useCase: 'Marketing teams publishing research reports, SaaS content marketing, and annual impact reports.',
        clientInputs: 'Data points, research report text, target audience, and key takeaway messaging.'
      },
      {
        id: 'youtube-thumbnails',
        title: 'YouTube Thumbnails',
        status: 'Available',
        description: 'High-CTR YouTube thumbnail designs leveraging expressive typography, high-contrast framing, and focused emotional focal points.',
        deliverables: ['1280x720 Optimized Thumbnails', 'Layered PSD/Figma Templates', 'A/B Testing Variants'],
        useCase: 'Content creators, media brands, and corporate YouTube channels looking to boost click-through rates.',
        clientInputs: 'Video topic, video title, creator photos, and target style benchmarks.'
      },
      {
        id: 'packaging-labels',
        title: 'Product Packaging & Label Design',
        status: 'Available',
        description: 'Retail shelf packaging, bottle labels, box dielines, and pouch packaging designed to command attention in retail aisles.',
        deliverables: ['Precision Dieline Production Files', '3D Photorealistic Packaging Renders', 'Regulatory Barcode & Nutrition Placement'],
        useCase: 'Consumer packaged goods (CPG), cosmetics, food & beverage, and pharmaceutical products.',
        clientInputs: 'Box/bottle dieline template from manufacturer, barcode, ingredients/compliance text, and brand style.'
      },
      {
        id: 'merchandise-artwork',
        title: 'Merchandise & Apparel Artwork',
        status: 'Available',
        description: 'Custom illustrations and typography adapted for screen printing, embroidery, vinyl heat-press, and corporate swag.',
        deliverables: ['Vector Color-Separated Print Files', 'Pantone Color Callouts', 'Realistic Apparel Mockup Previews'],
        useCase: 'Brand apparel lines, internal employee gift kits, event swag, and commemorative merchandise.',
        clientInputs: 'Apparel type (t-shirt, hoodie, tote), print technique, and design theme.'
      },
      {
        id: 'photo-retouching',
        title: 'Photo Retouching & Compositing',
        status: 'Available',
        description: 'High-end color grading, background replacement, skin smoothing, dust removal, and composite visual creation.',
        deliverables: ['Color-Calibrated High-Res TIF/JPEG', 'Transparent Product Cutouts (PNG)', 'Layered Master PSD'],
        useCase: 'E-commerce product listings, corporate headshots, fashion lookbooks, and advertising imagery.',
        clientInputs: 'Raw or high-res source photographs and specific editing guidance.'
      },
      {
        id: 'print-ready-artwork',
        title: 'Print-Ready Artwork Preparation',
        status: 'Available',
        description: 'Pre-flight checks, color space conversion (RGB to CMYK), font outlining, bleed addition, and resolution upscaling for flawless printing.',
        deliverables: ['Certified PDF/X-1a or PDF/X-4 Files', 'Pre-Flight Diagnostic Summary', 'Printer Communication Support'],
        useCase: 'Companies with existing designs that failed commercial printer pre-flight requirements.',
        clientInputs: 'Existing artwork files and printer specification sheet.'
      }
    ]
  },

  {
    id: 'branding',
    slug: 'branding',
    name: 'Branding & Visual Identity',
    eyebrow: 'BRAND STRATEGY & IDENTITY SYSTEMS',
    headline: 'Memorable Brand Identities That Build Trust & Recognition',
    shortDesc: 'Strategic brand identity design that establishes enduring market recognition, deep customer trust, and distinctive visual presence across all touchpoints.',
    iconName: 'Gem',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    accentColor: 'blue',
    gradientBg: 'from-blue-600/15 via-indigo-500/5 to-transparent',
    featured: false,
    process: [
      { step: '01', title: 'Discover', desc: 'Brand archetype workshops, market positioning analysis, customer perception audits, and competitive white-space.' },
      { step: '02', title: 'Strategize', desc: 'Defining brand positioning, value proposition, core pillars, mission statements, and tone of voice.' },
      { step: '03', title: 'Design', desc: 'Iterative exploration of logo marks, typography pairings, color systems, and graphic patterns.' },
      { step: '04', title: 'Systemize', desc: 'Stress-testing the brand across physical and digital touchpoints (apps, signage, stationery, merchandise).' },
      { step: '05', title: 'Codify', desc: 'Assembling a comprehensive Brand Guidelines handbook with clear usage rules, clear spaces, and assets.' },
      { step: '06', title: 'Empower', desc: 'Providing packaged master vector files, typography licenses, and team asset toolkits for smooth rollout.' }
    ],
    faqs: [
      {
        q: 'What is the difference between just a logo and a complete brand identity?',
        a: 'A logo is only one mark. A complete brand identity is the cohesive visual system: intentional color palettes, carefully paired typography, grid rules, photography styling, icon sets, voice and tone, and guidelines on how they all work harmoniously together.'
      },
      {
        q: 'How many logo concepts do you present during the branding process?',
        a: 'We typically explore dozens of concepts internally, then present 2 to 3 distinct, strategic, fully realized identity directions demonstrated across realistic real-world mockups.'
      },
      {
        q: 'Do you help existing companies with rebranding without losing established equity?',
        a: 'Yes. Our rebranding methodology carefully audits what brand equity and recognition your existing identity holds, modernizing the execution while preserving the recognizable core.'
      }
    ],
    services: [
      {
        id: 'logo-design',
        title: 'Logo Design',
        status: 'Available',
        description: 'Original, memorable logo marks crafted to embody your company’s core essence with longevity, versatility, and visual impact.',
        deliverables: ['Primary, Secondary & Icon Marks', 'Full Color, Monochrome & Inverted Variations', 'Scalable Vector Files (AI, EPS, SVG, PNG)'],
        useCase: 'New startups and emerging companies establishing their primary visual hallmark.',
        clientInputs: 'Company name, target market, competitive landscape, and aesthetic preferences.'
      },
      {
        id: 'logo-redesign',
        title: 'Logo Modernization & Redesign',
        status: 'Available',
        description: 'Evolving outdated logos into modern, scalable marks that render crisply on mobile screens while preserving existing brand equity.',
        deliverables: ['Modernized Vector Logo Suite', 'Before/After Visual Rationale', 'Geometry & Construction Grid Documentation'],
        useCase: 'Established businesses whose current logo feels dated or fails on digital app icons.',
        clientInputs: 'Current logo source files, history of the brand mark, and elements that must be preserved.'
      },
      {
        id: 'complete-brand-identity',
        title: 'Complete Brand Identity System',
        status: 'Available',
        description: 'The holistic visual identity ecosystem: logo suite, secondary brand marks, color hierarchy, typography rules, and pattern systems.',
        deliverables: ['Comprehensive Identity System', 'Typography Selection & Hierarchy', 'Curated Color Palette (HEX, RGB, CMYK, Pantone)', 'Iconography Style'],
        useCase: 'Companies ready for a world-class, professional market presence across digital and physical touchpoints.',
        clientInputs: 'Strategic vision, brand values, target audience, and primary touchpoint formats.'
      },
      {
        id: 'brand-guidelines',
        title: 'Brand Guidelines & Style Guides',
        status: 'Available',
        description: 'The definitive rulebook documenting how your brand must be expressed, protecting consistency across external agencies and internal teams.',
        deliverables: ['Digital Brand Guidelines PDF (30-60 Pages)', 'Logo Clear Space & Minimum Sizing Rules', 'Do’s and Don’ts Guidelines', 'Typography Usage Matrix'],
        useCase: 'Organizations scaling internal teams, onboarding external agencies, or preparing for franchise expansion.',
        clientInputs: 'Approved brand identity assets and internal departmental use cases.'
      },
      {
        id: 'color-palettes',
        title: 'Color Palettes & Typography Systems',
        status: 'Available',
        description: 'Psychologically tested color palettes with WCAG accessibility contrast ratings and expressive typography pairings for digital and print.',
        deliverables: ['Primary, Secondary & Accent Palette Specs', 'Web-Safe Font Pairings & License Guidance', 'Accessibility Contrast Report'],
        useCase: 'Brands needing a rigorous color and font overhaul for digital product interfaces and collateral.',
        clientInputs: 'Current brand colors, target emotional response, and digital accessibility targets.'
      },
      {
        id: 'stationery',
        title: 'Corporate Stationery Suite',
        status: 'Available',
        description: 'Letterheads, formal envelopes, email signatures, presentation templates, and corporate folders reflecting your identity.',
        deliverables: ['Print-Ready Letterhead & Envelopes', 'HTML Clickable Email Signature', 'Presentation Slide Template (16:9)'],
        useCase: 'Law firms, financial groups, consultancies, and corporate teams conducting high-stakes correspondence.',
        clientInputs: 'Company legal registration details, executive contact info, and paper preferences.'
      },
      {
        id: 'brand-mockups',
        title: 'Brand Mockups & 3D Previews',
        status: 'Available',
        description: 'Photorealistic contextual mockups demonstrating your brand on architectural signage, modern mobile devices, packaging, and apparel.',
        deliverables: ['High-Resolution 3D Mockup Renders', 'Contextual Pitch Deck Slides', 'Social Media Launch Teasers'],
        useCase: 'Presenting new identities to boards, investors, and stakeholders before manufacturing or launch.',
        clientInputs: 'Key physical or digital touchpoints where the brand will live.'
      },
      {
        id: 'brand-strategy',
        title: 'Brand Strategy & Positioning',
        status: 'Available',
        description: 'Strategic research uncovering your unique value proposition, brand archetype, competitive positioning, and customer emotional drivers.',
        deliverables: ['Brand Strategy Blueprint Document', 'Target Persona Archetypes', 'Positioning Statement & Tagline Options', 'Tone of Voice Guide'],
        useCase: 'Companies entering crowded markets needing to articulate why they are meaningfully different.',
        clientInputs: 'Founder vision, business model, customer interview access, and competitor links.'
      },
      {
        id: 'startup-branding',
        title: 'Startup Launch Branding Package',
        status: 'Available',
        description: 'A focused, fast-turnaround branding foundation tailored for early-stage companies needing to raise capital and launch fast.',
        deliverables: ['Logo Mark & Wordmark', 'Core Color & Font Palette', 'Social Media Profile Kit', 'Pitch Deck Style System'],
        useCase: 'Early-stage founders needing credibility for accelerator applications, fundraising, and landing page launches.',
        clientInputs: 'One-pager concept summary, target launch date, and aesthetic preferences.'
      },
      {
        id: 'product-branding',
        title: 'Product & Sub-Brand Identity',
        status: 'Planned',
        description: 'Naming, positioning, and visual design for individual products or software tools living under a parent corporate umbrella.',
        deliverables: ['Product Logo & Wordmark', 'Brand Architecture Relationship Guide', 'Packaging or UI Badge Assets'],
        useCase: 'Companies launching a distinct new software product, physical product line, or service vertical.',
        clientInputs: 'Parent brand guidelines, product differentiator, and target customer overlap.'
      },
      {
        id: 'rebranding',
        title: 'Full Corporate Rebranding',
        status: 'Available',
        description: 'End-to-end strategic and visual transition managing the complete migration of an established company into a new market era.',
        deliverables: ['Strategic Transition Plan', 'Full Visual Identity Overhaul', 'Asset Migration Checklist', 'Internal Launch Announcement Kit'],
        useCase: 'Companies undergoing mergers, acquisitions, leadership changes, or escaping an outdated market reputation.',
        clientInputs: 'Reason for rebrand, historical brand equity assessment, and rollout deadline.'
      },
      {
        id: 'typography',
        title: 'Custom Typography & Font Pairing',
        status: 'Available',
        description: 'Selecting, licensing, and pairing distinctive display and body typefaces that give your brand an unmistakable editorial voice.',
        deliverables: ['Font Pairing Matrix', 'Hierarchy & Spacing Guidelines', 'Web Font Implementation Kit'],
        useCase: 'Brands wanting typography to be their primary visual differentiator across web, product, and print.',
        clientInputs: 'Content tone, language support requirements, and reading environments.'
      }
    ]
  },

  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    name: 'Digital Marketing & SEO',
    eyebrow: 'ORGANIC VISIBILITY & PAID ACQUISITION',
    headline: 'Grow Your Online Presence & Reach the Right Audience',
    shortDesc: 'Data-driven growth strategies combining search engine optimization, targeted performance advertising, and strategic social campaigns to drive revenue.',
    iconName: 'Megaphone',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    accentColor: 'indigo',
    gradientBg: 'from-indigo-500/15 via-purple-500/5 to-transparent',
    featured: false,
    process: [
      { step: '01', title: 'Audit', desc: 'Comprehensive technical SEO audit, tracking verification, keyword ranking review, and competitor backlink analysis.' },
      { step: '02', title: 'Strategize', desc: 'Developing tailored keyword targets, audience segmentation, content calendar architecture, and channel budget plans.' },
      { step: '03', title: 'Optimize', desc: 'Executing on-page meta optimizations, site architecture fixes, Google Business profiles, and conversion tracking setup.' },
      { step: '04', title: 'Campaign', desc: 'Deploying targeted paid ad campaigns (Google Search, Meta Ads) and publishing search-optimized articles.' },
      { step: '05', title: 'Measure', desc: 'Tracking conversion goals, ROAS, keyword rank movements, organic traffic growth, and cost per lead.' },
      { step: '06', title: 'Scale', desc: 'Iterative budget scaling into winning keywords, ad creatives, and high-converting landing page variants.' }
    ],
    faqs: [
      {
        q: 'How long does search engine optimization (SEO) take to yield results?',
        a: 'SEO is a compounding organic strategy. Technical fixes and local optimizations often reflect in indexation within weeks, while competitive organic keyword ranking improvements typically build strong momentum over 3 to 6 months.'
      },
      {
        q: 'Do you manage paid ad spend directly or do we pay platforms ourselves?',
        a: 'You maintain direct ownership and billing with ad platforms (Google Ads, Meta Ads). Our team charges a management and creative optimization fee, ensuring complete billing transparency.'
      },
      {
        q: 'How do you measure marketing return on investment (ROI)?',
        a: 'We configure verified server-side conversion tracking and Google Analytics 4 goals. You receive transparent monthly reports measuring real business metrics: qualified leads, phone calls, form submissions, and cost-per-acquisition.'
      }
    ],
    services: [
      {
        id: 'seo-strategy',
        title: 'Search Engine Optimization (SEO) Strategy',
        status: 'Available',
        description: 'Comprehensive organic growth roadmaps targeting high-intent search terms that drive qualified commercial traffic to your website.',
        deliverables: ['Keyword Opportunity Research', 'Competitor White-Space Analysis', '6-Month SEO Execution Plan', 'Rank Tracking Dashboard'],
        useCase: 'Businesses seeking sustainable inbound leads without relying exclusively on paid advertising.',
        clientInputs: 'Primary service offerings, geographic markets served, and primary business competitors.'
      },
      {
        id: 'local-seo',
        title: 'Local SEO & Regional Search',
        status: 'Available',
        description: 'Dominating "near me" and regional search queries for businesses with physical locations or defined local service territories.',
        deliverables: ['Local Citation Audit & Cleanup', 'Geotagged Content Optimization', 'NAP (Name, Address, Phone) Synchronization', 'Local Rank Ticker'],
        useCase: 'Clinics, legal firms, contractors, restaurants, and regional retail businesses.',
        clientInputs: 'Physical addresses, business license details, service territory radius, and phone numbers.'
      },
      {
        id: 'google-business-profile',
        title: 'Google Business Profile Optimization',
        status: 'Available',
        description: 'Optimizing and managing your Google Maps presence to rank in the coveted local 3-pack map results for high-intent searches.',
        deliverables: ['Profile Category & Attribute Tuning', 'Photo & Product Showcase Setup', 'Review Generation Strategy', 'Weekly Google Updates Posting'],
        useCase: 'Brick-and-mortar storefronts and local service providers dependent on telephone calls and map directions.',
        clientInputs: 'Google Business Profile manager access, storefront photography, and core business hours.'
      },
      {
        id: 'on-page-seo',
        title: 'On-Page Content SEO',
        status: 'Available',
        description: 'Optimizing title tags, meta descriptions, header structures, internal link flows, and semantic content on key landing pages.',
        deliverables: ['Meta Tag Optimization Spreadsheet', 'Header Hierarchy Restructuring', 'Internal Linking Plan', 'Image Alt Text Audit'],
        useCase: 'Websites with good traffic that struggle to convert search queries on specific service pages.',
        clientInputs: 'CMS editing access and target page priority ranking.'
      },
      {
        id: 'technical-seo',
        title: 'Technical SEO Audits & Remediation',
        status: 'Available',
        description: 'Resolving crawl errors, indexing blocks, duplicate content issues, XML sitemap faults, and canonical URL misconfigurations.',
        deliverables: ['Technical SEO Audit Report', 'Robots.txt & Sitemap Optimization', 'Canonical Tag Cleanups', '404 & Redirect Matrix'],
        useCase: 'Large websites experiencing unexplained drops in search traffic or indexation issues.',
        clientInputs: 'Google Search Console access and website developer or hosting access.'
      },
      {
        id: 'google-ads',
        title: 'Google Search & Performance Max Ads',
        status: 'Available',
        description: 'Precision search advertising targeting prospects searching for your exact solutions right now with high commercial intent.',
        deliverables: ['Keyword Negative Scrubbing', 'Compelling Ad Copy Variants', 'Bid Strategy Management', 'Conversion Tracking Verification'],
        useCase: 'Companies needing immediate qualified lead generation while organic SEO strategies compound.',
        clientInputs: 'Monthly ad budget allocation, target cost-per-lead goal, and Google Ads account ID.'
      },
      {
        id: 'meta-ads',
        title: 'Meta (Facebook & Instagram) Ads',
        status: 'Available',
        description: 'Eye-catching visual ad creatives and audience retargeting funnels driving brand awareness, leads, and e-commerce purchases.',
        deliverables: ['Custom Graphic Ad Creatives', 'Audience Segmentation & Lookalikes', 'Pixel Event Configuration', 'ROAS Campaign Optimization'],
        useCase: 'B2C brands, events, digital products, and high-visual service offerings.',
        clientInputs: 'Meta Business Manager access, visual brand assets, and target customer demographics.'
      },
      {
        id: 'social-media-management',
        title: 'Social Media Management & Strategy',
        status: 'Available',
        description: 'Curating, designing, scheduling, and community-managing an authoritative corporate presence across LinkedIn and Instagram.',
        deliverables: ['Monthly Content Calendar (12-16 Posts)', 'Custom Branded Visuals', 'Hashtag & Caption Copywriting', 'Monthly Performance Report'],
        useCase: 'Founders and brands wanting an active, polished social presence without devoting hours each week.',
        clientInputs: 'Social account logins, brand tone guidelines, and company announcements.'
      },
      {
        id: 'post-creation',
        title: 'Social Media Post Creation',
        status: 'Available',
        description: 'Bespoke individual post graphics, educational carousels, and thought-leadership visual quote cards ready for publishing.',
        deliverables: ['High-Resolution Carousel Slides', 'Platform-Specific Formats', 'Accompanying Caption Copy'],
        useCase: 'Teams with an internal social media manager who need high-caliber design support for content creation.',
        clientInputs: 'Post topics, raw text points, and brand color palette.'
      },
      {
        id: 'social-media-setup',
        title: 'Social Media Channel Setup & Branding',
        status: 'Available',
        description: 'Professional setup and graphic branding for LinkedIn, X, Instagram, and YouTube company pages.',
        deliverables: ['Custom Header Banners', 'Profile Avatar Optimization', 'Bio Copywriting with Links', 'Verification Guidance'],
        useCase: 'New companies or businesses establishing official company channels for the first time.',
        clientInputs: 'Company bio, website link, preferred social handles, and high-res logo.'
      },
      {
        id: 'content-calendars',
        title: 'Content Calendars & Strategy',
        status: 'Available',
        description: 'Structured editorial scheduling planning content themes, seasonal opportunities, product launches, and educational pillars.',
        deliverables: ['Quarterly Content Roadmap', 'Topic Pillar Framework', 'Publishing Schedule Template'],
        useCase: 'Marketing teams feeling disorganized or reactive with their digital content output.',
        clientInputs: 'Upcoming company milestones, seasonal sales cycles, and core audience interests.'
      },
      {
        id: 'website-copywriting',
        title: 'Website Copywriting & Brand Messaging',
        status: 'Available',
        description: 'Clear, compelling, jargon-free website copy that articulates value propositions and compels visitors to take action.',
        deliverables: ['Headline & Hero Copy', 'Value Proposition Sections', 'Call-to-Action Sequences', 'Proofreading & Editing'],
        useCase: 'Websites with great visual design that fail to convert due to vague, technical, or boring text.',
        clientInputs: 'Target customer pain points, product differentiators, and founder interview.'
      },
      {
        id: 'email-marketing',
        title: 'Email Marketing & Drip Automations',
        status: 'Available',
        description: 'Automated welcome sequences, nurture drips, newsletter templates, and cart abandonment emails driving recurring revenue.',
        deliverables: ['Welcome Drip Flow (3-5 Emails)', 'Responsive Email Template', 'Audience Tagging & Segmentation', 'Subject Line A/B Testing'],
        useCase: 'Businesses sitting on lead lists that aren’t actively being nurtured into paying clients.',
        clientInputs: 'Email platform access (Klaviyo, Mailchimp, HubSpot), customer lifecycle stages, and offer copy.'
      },
      {
        id: 'marketing-analytics',
        title: 'Marketing Analytics & Reporting',
        status: 'Available',
        description: 'Setting up Google Analytics 4, Google Tag Manager, custom event triggers, and executive Looker Studio dashboards.',
        deliverables: ['GA4 & GTM Clean Configuration', 'Conversion Goal Event Tracking', 'Custom Looker Studio Executive Dashboard'],
        useCase: 'Companies spending money on marketing without knowing which channels actually generate paying customers.',
        clientInputs: 'Website access, current ad accounts, and definition of a successful conversion.'
      }
    ]
  },

  {
    id: 'video-motion',
    slug: 'video-motion',
    name: 'Video & Motion Graphics',
    eyebrow: 'DYNAMIC VISUALS & VIDEO STORYTELLING',
    headline: 'Engaging Videos & Animations That Tell Your Story',
    shortDesc: 'Compelling promotional videos, 2D/3D motion graphics, brand launch teasers, and high-retention short-form video content.',
    iconName: 'PlaySquare',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    accentColor: 'blue',
    gradientBg: 'from-blue-500/15 via-violet-500/5 to-transparent',
    featured: false,
    process: [
      { step: '01', title: 'Script', desc: 'Creative concept, visual narrative treatment, audio-visual scriptwriting, and timing breakdown.' },
      { step: '02', title: 'Storyboard', desc: 'Scene-by-scene visual storyboards, art direction style frames, and motion references.' },
      { step: '03', title: 'Animate', desc: '2D/3D motion design, keyframe animation, typography kinetic effects, and visual transitions.' },
      { step: '04', title: 'Sound Design', desc: 'Professional voiceover integration, custom sound effects (SFX), and licensed musical score.' },
      { step: '05', title: 'Review', desc: 'Collaborative video review round with time-coded feedback integration.' },
      { step: '06', title: 'Deliver', desc: 'Master 4K/1080p exports optimized for web, broadcast, YouTube, and vertical social feeds.' }
    ],
    faqs: [
      {
        q: 'Do you provide professional voiceover and licensed music?',
        a: 'Yes. All our video and motion graphics productions include royalty-free commercial music licensing and access to professional human voiceover artists across multiple languages and accents.'
      },
      {
        q: 'What resolutions and formats do you deliver?',
        a: 'We deliver master high-bitrate ProRes/H.264 video files in 16:9 widescreen (for web and YouTube), 9:16 vertical (for Instagram Reels/TikTok), and 1:1 square (for LinkedIn feeds).'
      },
      {
        q: 'How long does a typical 60-second explainer video take?',
        a: 'A high-end 60-second animated explainer video typically takes 2 to 4 weeks from script approval to final sound design and mastering.'
      }
    ],
    services: [
      {
        id: 'promotional-videos',
        title: 'Brand Promotional Videos',
        status: 'Available',
        description: 'Cinematic corporate and promotional video edits that capture your brand ethos and elevate market perception.',
        deliverables: ['Master 4K/1080p Video', 'Color Grading & Audio Mastering', 'Platform Aspect Ratio Cuts'],
        useCase: 'Brand launches, company milestone celebrations, and homepage hero video backgrounds.',
        clientInputs: 'Brand guidelines, raw video footage or shot list, and core emotional takeaway.'
      },
      {
        id: 'launch-videos',
        title: 'Product Launch Videos',
        status: 'Available',
        description: 'High-energy product reveal videos showcasing software interface features, hardware beauty shots, and core value propositions.',
        deliverables: ['30-60 Second Product Reveal Video', 'Dynamic Screen Capture Choreography', 'Social Media Cutdowns'],
        useCase: 'SaaS companies, consumer tech brands, and hardware startups launching on Product Hunt or Kickstarter.',
        clientInputs: 'Product staging access, feature priorities, and launch deadline.'
      },
      {
        id: 'logo-animation',
        title: 'Logo Animation & Motion Stings',
        status: 'Available',
        description: 'Memorable 3-5 second animated logo stings for YouTube intros, digital presentations, and app splash screens.',
        deliverables: ['Transparent Background Animation (WebM/ProRes)', 'High-Res MP4', 'Sound Design SFX'],
        useCase: 'Elevating digital presence at the beginning and end of company video content.',
        clientInputs: 'Vector logo file (AI/SVG) and brand motion aesthetic preference (sleek, energetic, minimal).'
      },
      {
        id: 'social-media-reels',
        title: 'Social Media Reels & Shorts',
        status: 'Available',
        description: 'Fast-paced, hook-driven vertical video editing with dynamic subtitles, sound effects, and high retention pacing.',
        deliverables: ['9:16 Vertical Video Formats', 'Engaging Animated Captions', 'Sound Design & Royalty-Free Music'],
        useCase: 'Founders, thought leaders, and brands building organic audiences on Instagram, TikTok, and YouTube Shorts.',
        clientInputs: 'Raw video recordings, target topic, and preferred subtitle visual style.'
      },
      {
        id: 'motion-graphics',
        title: 'Motion Graphics & Infographic Videos',
        status: 'Available',
        description: 'Visualizing complex technical data, workflows, and abstract ideas through smooth kinetic typography and 2D/3D motion.',
        deliverables: ['Animated Video Asset', 'Custom Illustration Design', 'Professional Sound Design'],
        useCase: 'Fintech, cybersecurity, and deep-tech companies explaining complex systems simply.',
        clientInputs: 'Technical documentation, script outline, and brand color palette.'
      },
      {
        id: 'animated-advertisements',
        title: 'Animated Commercial Advertisements',
        status: 'Available',
        description: 'High-converting 15 and 30-second animated video ads crafted specifically for social media paid advertising.',
        deliverables: ['15s & 30s Ad Creative Variations', 'Strong Hook Opening (First 3s)', 'Call-to-Action End Cards'],
        useCase: 'Marketing teams running paid campaigns on Meta, YouTube, and LinkedIn.',
        clientInputs: 'Ad campaign offer, target audience demographic, and key product differentiators.'
      },
      {
        id: 'youtube-editing',
        title: 'Long-Form YouTube Video Editing',
        status: 'Available',
        description: 'Full-service editing for podcast episodes, software tutorials, and long-form thought-leadership YouTube channels.',
        deliverables: ['Complete Edited Episode with Pacing', 'B-Roll & Graphic Lower Thirds', 'Audio Level Balancing & Noise Removal'],
        useCase: 'YouTube creators and corporate channels seeking broadcast-quality editing consistency.',
        clientInputs: 'Raw camera and microphone files, B-roll footage, and video structure outline.'
      },
      {
        id: 'product-demonstrations',
        title: 'Software Product Demonstrations',
        status: 'Available',
        description: 'Clear, structured walkthroughs demonstrating specific software capabilities, workflow features, and user benefits.',
        deliverables: ['Smooth Screen Recording Enhancements', 'Magnification Zoom Focus Effects', 'Professional Voiceover Guide'],
        useCase: 'Sales enablement, customer onboarding, and self-serve product documentation.',
        clientInputs: 'Software test account, script of features to showcase, and target user level.'
      },
      {
        id: 'explainer-videos',
        title: 'Animated Explainer Videos',
        status: 'Available',
        description: 'Character or motion-graphic animated stories that present a customer problem, your solution, and how to get started in 60-90 seconds.',
        deliverables: ['Full Audio-Visual Script', 'Scene Storyboards', 'Voiceover & Full Animation', 'Commercial Usage License'],
        useCase: 'Homepage hero sections for new startups, enterprise software, and mobile apps.',
        clientInputs: 'Product elevator pitch, key customer objections to overcome, and visual style preferences.'
      },
      {
        id: 'intros-outros',
        title: 'Video Intros, Outros & Lower Thirds',
        status: 'Available',
        description: 'Reusable broadcast graphics package for webinars, interviews, and brand video series.',
        deliverables: ['Intro Sting (5-8s)', 'Outro with Social Links', 'Animated Lower Third Speaker Titles (MOGRT/PNG)'],
        useCase: 'Companies producing ongoing webinar, interview, or podcast content internally.',
        clientInputs: 'Brand guidelines, speaker names, social handles, and video resolution.'
      },
      {
        id: 'short-form-video',
        title: 'Short-Form Video Production & Repurposing',
        status: 'Available',
        description: 'Repurposing long-form webinars, podcasts, and keynotes into dozens of bite-sized viral vertical video snippets.',
        deliverables: ['Batch of 10-20 Micro-Videos', 'Viral Hook Framing', 'Dynamic Captions & Sound Effects'],
        useCase: 'Content marketing teams maximizing the ROI of existing video recordings and live events.',
        clientInputs: 'Links to full-length video recordings and preferred highlight themes.'
      }
    ]
  },

  {
    id: 'ai-automation',
    slug: 'ai-automation',
    name: 'AI & Automation',
    eyebrow: 'INTELLIGENT COMPUTATION & WORKFLOWS',
    headline: 'Intelligent Solutions & Workflow Automation for Smarter Business',
    shortDesc: 'Harness practical artificial intelligence, custom conversational agents, and autonomous business workflows to multiply team productivity.',
    iconName: 'Cpu',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    accentColor: 'cyan',
    gradientBg: 'from-cyan-500/15 via-blue-500/5 to-transparent',
    featured: false,
    process: [
      { step: '01', title: 'Audit', desc: 'Analyzing operational bottlenecks, manual data entry points, and high-frequency repetitive tasks.' },
      { step: '02', title: 'Design', desc: 'Architecting automation flow diagrams, prompt engineering guidelines, and secure API boundaries.' },
      { step: '03', title: 'Integrate', desc: 'Connecting foundational LLM models (OpenAI, Anthropic) with your internal databases and SaaS tools.' },
      { step: '04', title: 'Fine-Tune', desc: 'Grounding AI models with your private corporate knowledge base using Retrieval-Augmented Generation (RAG).' },
      { step: '05', title: 'Deploy', desc: 'Staged deployment with strict privacy safeguards, guardrail limits, and human-in-the-loop validation.' },
      { step: '06', title: 'Optimize', desc: 'Monitoring hallucination rates, token usage costs, response latency, and employee time saved.' }
    ],
    faqs: [
      {
        q: 'Is our proprietary business data safe when using your AI automations?',
        a: 'Yes. We strictly architect enterprise-grade AI integrations using enterprise API agreements with zero-data-retention policies, ensuring your private company data is never used to train public foundational models.'
      },
      {
        q: 'What is the difference between a simple chatbot and an intelligent agent?',
        a: 'A simple chatbot relies on rigid keyword trees. An intelligent agent understands natural language context, accesses your live business database, retrieves verified documents (RAG), and can take real actions like scheduling or updating a CRM.'
      },
      {
        q: 'Can AI automations connect with our existing tools like Slack, HubSpot, or Google Workspace?',
        a: 'Yes. We engineer seamless integrations with your existing tech stack through robust webhooks and REST APIs across Slack, Microsoft Teams, HubSpot, Stripe, Notion, and internal databases.'
      }
    ],
    services: [
      {
        id: 'ai-chatbots',
        title: 'Custom AI Knowledge Chatbots',
        status: 'Available',
        description: 'Internal and customer-facing AI chat assistants grounded strictly on your company’s private documentation, handbook, and SOPs.',
        deliverables: ['RAG Vector Database Setup', 'Embeddable Chat Interface', 'Guardrails & Hallucination Filters', 'Admin Analytics Dashboard'],
        useCase: 'Empowering employees to query internal knowledge instantly or giving customers 24/7 verified answers.',
        clientInputs: 'Documentation files (PDF, Notion, Docs), website URL, and query escalation guidelines.'
      },
      {
        id: 'customer-service-chatbots',
        title: '24/7 Customer Service Chatbots',
        status: 'Available',
        description: 'Automated support bots capable of answering customer questions, resolving order tracking inquiries, and escalating complex tickets.',
        deliverables: ['Live Support Widget Integration', 'CRM/Zendesk Ticket Webhooks', 'Fallback Escalation Logic', 'Multilingual Support'],
        useCase: 'E-commerce and SaaS companies looking to deflect 60%+ of tier-1 support inquiries automatically.',
        clientInputs: 'Historical support FAQs, common customer ticket patterns, and help desk software access.'
      },
      {
        id: 'business-process-automation',
        title: 'Business Process Automation',
        status: 'Available',
        description: 'Eliminating repetitive human data transfers between forms, spreadsheets, CRMs, and email inboxes through automated logic.',
        deliverables: ['Custom Webhook Pipeline', 'Automated Error Notification Channel', 'Data Validation Layer', 'System Architecture Map'],
        useCase: 'Operations teams spending hours manually copying customer information between disconnected tools.',
        clientInputs: 'List of tools to connect, step-by-step human workflow description, and edge case exceptions.'
      },
      {
        id: 'workflow-automation',
        title: 'Multi-Step Workflow Automations',
        status: 'Available',
        description: 'Connecting multi-step business events: lead qualification, proposal generation, contract delivery, and invoicing triggers.',
        deliverables: ['End-to-End Workflow Pipeline', 'Conditional Branching Rules', 'Failure Fallback Alerts'],
        useCase: 'Sales and fulfillment teams wanting to move customers from lead to onboarding without administrative delays.',
        clientInputs: 'Sales cycle steps, trigger events, and software API access.'
      },
      {
        id: 'ai-web-applications',
        title: 'AI-Powered Web Applications',
        status: 'Available',
        description: 'Full-stack software applications built around generative AI, intelligent search, automated summarization, or semantic classification.',
        deliverables: ['Next.js/Python Application', 'Streaming AI Response UI', 'Vector Search Backend', 'Token Usage Rate-Limiting'],
        useCase: 'Founders launching an AI SaaS product or enterprises modernizing legacy software with smart features.',
        clientInputs: 'Product functional requirements, target user flow, and preferred foundational model (OpenAI, Anthropic).'
      },
      {
        id: 'ai-content-creation',
        title: 'AI Content Generation Pipelines',
        status: 'Planned',
        description: 'Automated internal workflows generating structured first-draft content, personalized outreach emails, or translated product descriptions.',
        deliverables: ['Custom Prompt Engineering Matrix', 'CMS Integration Script', 'Human Review Queue Interface'],
        useCase: 'Marketing teams publishing hundreds of localized product descriptions or personalized B2B outreach.',
        clientInputs: 'Brand voice samples, required output formats, and source product database.'
      },
      {
        id: 'ai-image-generation',
        title: 'AI Image Generation for Concept Exploration',
        status: 'Available',
        description: 'Rapid visual ideation using Midjourney and Flux to explore architectural moodboards, packaging concepts, and product aesthetics.',
        deliverables: ['Curated Concept Exploration Deck', 'High-Res Upscaled Art Direction Renders', 'Custom Prompt Documentation'],
        useCase: 'Product designers and creative directors accelerating concept exploration before physical production.',
        clientInputs: 'Design brief, reference moodboards, and product specifications.'
      },
      {
        id: 'recommendation-systems',
        title: 'Recommendation & Matching Systems',
        status: 'Planned',
        description: 'Algorithms analyzing user behavior patterns to recommend relevant products, content, or matches in real time.',
        deliverables: ['Similarity Scoring Model', 'Real-Time Inference API', 'Performance Analytics'],
        useCase: 'E-commerce catalogs and marketplace platforms seeking to increase average order value.',
        clientInputs: 'Historical purchase/behavior logs, catalog attributes, and target recommendation rules.'
      },
      {
        id: 'document-processing',
        title: 'Document Processing & OCR Automation',
        status: 'Available',
        description: 'Extracting structured data from invoices, receipts, legal contracts, and scanned PDFs automatically into your database.',
        deliverables: ['OCR Ingestion Pipeline', 'Key-Value Extraction Rules', 'ERP/Accounting Webhook Integration', 'Confidence Score Review Queue'],
        useCase: 'Finance and legal teams manually reviewing thousands of PDF invoices, receipts, and intake forms.',
        clientInputs: 'Sample document PDFs, target data fields to extract, and target database or accounting tool.'
      },
      {
        id: 'ai-api-integration',
        title: 'AI API Integration & Architecture',
        status: 'Available',
        description: 'Integrating state-of-the-art AI endpoints (OpenAI, Claude, Whisper, Mistral) securely into your existing proprietary codebase.',
        deliverables: ['Production API Integration Layer', 'Fallback Provider Architecture', 'Caching & Latency Reduction Layer', 'Cost Cap Monitoring'],
        useCase: 'Engineering teams adding AI features to existing platforms without managing complex model infrastructure.',
        clientInputs: 'Existing codebase architecture, target feature requirements, and cloud provider.'
      },
      {
        id: 'automated-reporting',
        title: 'Automated Business Intelligence Reporting',
        status: 'Available',
        description: 'Automated scheduled reports summarizing key business metrics, weekly sales velocity, and marketing ROI directly into Slack or email.',
        deliverables: ['Automated Scheduled Cron Pipeline', 'Executive Email/Slack Digest', 'Visual Chart Generator'],
        useCase: 'Executive leadership wanting concise, automated daily or weekly summaries without manually checking 5 different dashboards.',
        clientInputs: 'Data sources (Stripe, Google Analytics, database), preferred delivery channel, and key metrics.'
      }
    ]
  },

  {
    id: 'it-consulting',
    slug: 'it-consulting',
    name: 'IT & Digital Business Solutions',
    eyebrow: 'STRATEGIC TECHNOLOGY & INFRASTRUCTURE',
    headline: 'Technology Consulting, Planning & Digital Support for Growth',
    shortDesc: 'Strategic technology advisory, cloud infrastructure setup, system analysis, and modernization roadmaps that de-risk digital investments.',
    iconName: 'Server',
    bentoSpan: 'md:col-span-1 md:row-span-1',
    accentColor: 'indigo',
    gradientBg: 'from-indigo-600/15 via-blue-500/5 to-transparent',
    featured: false,
    process: [
      { step: '01', title: 'Audit', desc: 'Holistic audit of current software licenses, security protocols, cloud costs, and hardware reliability.' },
      { step: '02', title: 'Assess', desc: 'Identifying operational bottlenecks, single-points-of-failure, compliance gaps, and unutilized assets.' },
      { step: '03', title: 'Plan', desc: 'Developing a vendor-neutral digital transformation roadmap with clear ROI, cost projections, and phasing.' },
      { step: '04', title: 'Implement', desc: 'Executing cloud migration, secure email tenant setup, single-sign-on (SSO), and tool rationalization.' },
      { step: '05', title: 'Train', desc: 'Conducting staff training, producing plain-language system documentation, and security best practices.' },
      { step: '06', title: 'Govern', desc: 'Quarterly technology reviews, disaster recovery drills, and ongoing strategic advisory.' }
    ],
    faqs: [
      {
        q: 'What is the typical outcome of an IT consultation engagement?',
        a: 'You receive a comprehensive, vendor-neutral Technology Architecture Report detailing existing bottlenecks, recommended software stack rationalization, security vulnerabilities, estimated migration costs, and an actionable 12-month implementation roadmap.'
      },
      {
        q: 'Can you help us migrate our business email and documents to Google Workspace or Microsoft 365?',
        a: 'Yes. We manage end-to-end zero-downtime migrations including email inboxes, calendar schedules, cloud drive files, and secure multi-factor authentication (MFA) setup.'
      },
      {
        q: 'Do you offer ongoing virtual CTO or technology advisory services?',
        a: 'Yes. We provide fractional CTO advisory services for growing companies needing high-level technical leadership, vendor evaluation, and architectural guidance without the expense of a full-time executive.'
      }
    ],
    services: [
      {
        id: 'it-consultation',
        title: 'Strategic IT Consultation',
        status: 'Available',
        description: 'Vendor-neutral strategic guidance evaluating technology investments, software stack choices, and digital opportunities.',
        deliverables: ['Comprehensive Technology Audit', 'Risk & Opportunity Assessment', 'Strategic 12-Month IT Roadmap', 'Vendor Evaluation Matrix'],
        useCase: 'Leadership teams making major software purchasing or building decisions needing objective technical advice.',
        clientInputs: 'Current software subscriptions, organizational goals, budget parameters, and major operational challenges.'
      },
      {
        id: 'technology-planning',
        title: 'Technology & Budget Planning',
        status: 'Available',
        description: 'Forecasting capital and operational technology expenditures, planning hardware refresh cycles, and eliminating duplicate SaaS fees.',
        deliverables: ['IT Budget Forecast Model', 'SaaS License Rationalization Plan', 'Hardware Lifecycle Schedule'],
        useCase: 'Companies spending money across multiple overlapping tools without clear cost governance.',
        clientInputs: 'Current software and hardware expense sheets, team headcounts, and growth plans.'
      },
      {
        id: 'business-requirements-analysis',
        title: 'Business Requirements Analysis',
        status: 'Available',
        description: 'Translating fuzzy business needs and executive vision into precise, actionable technical requirements documents (PRD).',
        deliverables: ['Product Requirements Document (PRD)', 'Feature Prioritization Matrix (MoSCoW)', 'Acceptance Criteria Guidelines'],
        useCase: 'Founders or departments preparing to hire developers or tender software projects.',
        clientInputs: 'Business goals, user workflows, operational constraints, and stakeholder interviews.'
      },
      {
        id: 'system-analysis-design',
        title: 'System Analysis & Architecture Design',
        status: 'Available',
        description: 'Evaluating architectural bottlenecks in legacy software and engineering modern, scalable, fault-tolerant system blueprints.',
        deliverables: ['System Architecture Diagram', 'Data Flow Schematics', 'Microservices Boundary Definitions', 'Performance Remediation Plan'],
        useCase: 'Software platforms facing scalability walls, database deadlocks, or performance degradation.',
        clientInputs: 'Current codebase architecture, server infrastructure logs, and peak concurrency data.'
      },
      {
        id: 'digital-transformation',
        title: 'Digital Transformation Strategy',
        status: 'Available',
        description: 'Phased modernization replacing paper-based, spreadsheet, or legacy desktop workflows with modern cloud solutions.',
        deliverables: ['Digital Maturity Assessment', 'Phased Change Management Plan', 'Tool Implementation Roadmap', 'Staff Training Framework'],
        useCase: 'Traditional businesses modernizing operations to compete with digital-native competitors.',
        clientInputs: 'Current manual processes, employee roles, and strategic modernization goals.'
      },
      {
        id: 'project-management',
        title: 'Technical Project Management',
        status: 'Available',
        description: 'Certified Scrum/Agile project management ensuring complex digital projects deliver on time, within scope, and on budget.',
        deliverables: ['Sprint Backlog Management', 'Milestone Burndown Charts', 'Weekly Executive Status Reports', 'Risk Mitigation Registry'],
        useCase: 'Organizations running complex engineering projects without internal technical project management capacity.',
        clientInputs: 'Project scope, assigned internal and external team members, and target delivery deadline.'
      },
      {
        id: 'product-roadmapping',
        title: 'Product Roadmapping & Strategy',
        status: 'Available',
        description: 'Aligning product engineering backlogs with strategic business milestones, revenue goals, and customer feedback.',
        deliverables: ['Interactive Product Roadmap', 'Feature Impact Scoring Model', 'Quarterly Release Themes'],
        useCase: 'Product companies struggling to prioritize feature requests against core technical debt.',
        clientInputs: 'Customer feedback backlog, commercial priorities, and engineering bandwidth.'
      },
      {
        id: 'cloud-setup',
        title: 'Cloud Infrastructure & AWS Setup',
        status: 'Available',
        description: 'Configuring secure, scalable, and cost-effective cloud environments on AWS, Google Cloud, or Azure with automated backups.',
        deliverables: ['Cloud Architecture Deployment', 'VPC & Security Group Configuration', 'Automated Daily Snapshot Backups', 'Billing Alerts & Cost Caps'],
        useCase: 'Companies moving off shared servers or deploying new production applications into the cloud.',
        clientInputs: 'Cloud provider preference, expected traffic and storage volumes, and compliance rules.'
      },
      {
        id: 'business-email-setup',
        title: 'Enterprise Business Email & Identity Setup',
        status: 'Available',
        description: 'Setting up Google Workspace or Microsoft 365 tenants with secure custom domain email, calendar sync, and SPF/DKIM/DMARC authentication.',
        deliverables: ['Google Workspace / M365 Setup', 'SPF, DKIM, DMARC DNS Records', 'Multi-Factor Authentication Enforced', 'User Onboarding Guides'],
        useCase: 'New companies or businesses moving away from unreliable generic webmail to enterprise email.',
        clientInputs: 'Domain registrar access, user name list, and preferred platform (Google or Microsoft).'
      },
      {
        id: 'data-migration',
        title: 'Data Migration & System Transition',
        status: 'Available',
        description: 'Secure, zero-loss extraction, transformation, and migration of legacy databases, customer records, and email archives.',
        deliverables: ['Data Mapping Specification', 'Pre-Migration Integrity Verification', 'Executed Migration Runbook', 'Post-Migration Data Audit'],
        useCase: 'Companies switching CRM, ERP, or database systems without risking data corruption or loss.',
        clientInputs: 'Source database access, destination system schemas, and acceptable migration maintenance window.'
      },
      {
        id: 'system-documentation',
        title: 'System Documentation & SOPs',
        status: 'Available',
        description: 'Authoring clean, plain-language standard operating procedures (SOPs), API reference guides, and system runbooks.',
        deliverables: ['Internal System Wiki / Knowledge Base', 'Standard Operating Procedures (SOPs)', 'Disaster Recovery Runbook', 'API Integration Guide'],
        useCase: 'Companies de-risking single-person dependency by codifying technical knowledge into institutional documentation.',
        clientInputs: 'System access, existing notes, and key technical staff interviews.'
      },
      {
        id: 'training-technical-support',
        title: 'Staff Training & Technical Support',
        status: 'Available',
        description: 'Hands-on staff training workshops, recorded video walkthroughs, and responsive technical help desk support for business tools.',
        deliverables: ['Live Training Workshops (Recorded)', 'Custom Video Tutorial Library', 'Help Desk Support Protocol'],
        useCase: 'Ensuring high employee adoption and low frustration when rolling out new software tools.',
        clientInputs: 'Software tools being rolled out, employee department list, and skill levels.'
      }
    ]
  }
];

export const getCategoryBySlug = (slug) => {
  return serviceCategories.find((cat) => cat.slug === slug);
};

export const getAllServicesFlat = () => {
  return serviceCategories.flatMap((cat) =>
    cat.services.map((service) => ({
      ...service,
      categoryName: cat.name,
      categorySlug: cat.slug,
    }))
  );
};
