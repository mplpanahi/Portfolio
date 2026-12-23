export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  demoPath: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  accent: string;
  previewType: "analytics" | "storefront" | "ai-portal";
}

export const PROFILE = {
  name: "Mohammad Panahi",
  role: "React & Next.js Developer",
  headline: "React & Next.js Developer | TypeScript | SaaS Dashboards & Business Web Applications",
  heroTitle: "Building modern, data-driven web applications that scale.",
  heroDescription:
    "I'm Mohammad Panahi — a Frontend Developer with 5+ years of experience turning complex business requirements into clean, maintainable React, Next.js, and TypeScript interfaces.",
  location: "Mashhad, Iran · Open to Remote Worldwide",
  availability: "Taking on select freelance & contract projects",
  email: "mplpanahi@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammad-panahi-829689343/",
  github: "https://github.com/mplpanahi",
  avatar: "/images/avatar.jpg",
  banner: "/images/banner.jpg",
  aboutParagraphs: [
    "I'm a Frontend Developer specializing in React, Next.js, and TypeScript, with hands-on experience building modern web applications, business platforms, and data-driven dashboards.",
    "I enjoy turning complex requirements into clean, maintainable, and user-friendly interfaces. My work spans complex data tables, multi-step auditing workflows, REST API integrations, and production-ready PDF/Excel exports.",
    "I value clean code, practical solutions, clear communication, and long-term maintainability. I'm open to freelance projects, contract work, and remote collaboration with startups, agencies, and product teams.",
  ],
};

export const SERVICES = [
  {
    title: "SaaS Dashboards & Admin Panels",
    description:
      "Data-driven control panels with complex tables, filtering, sorting, interactive charts, role workflows, and CSV/Excel/PDF exports.",
  },
  {
    title: "React & Next.js Web Applications",
    description:
      "End-to-end frontend architecture built from the ground up using App Router, TypeScript, and modular, maintainable components.",
  },
  {
    title: "Design to Production Code",
    description:
      "Translating Figma or product specs into responsive, accessible, pixel-accurate interfaces ready for real users.",
  },
  {
    title: "API Integration & Legacy Upgrades",
    description:
      "Connecting REST APIs reliably, managing complex client state, and refactoring existing React/Next.js codebases for speed and clarity.",
  },
];

export const TECH_STACK = [
  {
    group: "Core Frontend",
    items: ["React", "Next.js (App Router)", "TypeScript", "JavaScript (ES6+)", "HTML5 & CSS3"],
  },
  {
    group: "UI & Visualization",
    items: ["Tailwind CSS", "Responsive Design", "Recharts", "Data Tables", "Dark / Light Theming"],
  },
  {
    group: "Data & Workflow",
    items: ["REST APIs", "Complex Forms & Validation", "PDF / Excel / CSV Exports", "State Management"],
  },
  {
    group: "Engineering",
    items: ["Git & Code Reviews", "Static Export & Edge Hosting", "Performance & SEO", "Clean Architecture"],
  },
];

export const EXPERIENCE = [
  {
    role: "Frontend Developer",
    company: "Sayan Pajoohan",
    type: "Full-time · Remote",
    period: "Aug 2021 — Present",
    duration: "5+ yrs",
    highlights: [
      "Developing a web-based auditing application using React, TypeScript, and modern frontend architecture.",
      "Building complex data-driven interfaces, interactive tables, and multi-step auditing forms and workflows.",
      "Implementing reliable PDF and Excel export functionality for business reporting.",
      "Integrating frontend components with backend REST APIs and improving overall structure, usability, and maintainability.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Farawin",
    type: "Full-time · On-site",
    period: "Mar 2021 — Aug 2021",
    duration: "6 mos",
    highlights: [
      "Developed the Farawin Bootcamp website from the ground up using Next.js and React.",
      "Built responsive, cross-device user interfaces focused on smooth user experience.",
      "Maintained clean code standards and reusable component patterns.",
    ],
  },
];

export const EDUCATION = {
  school: "Bahonar University of Kerman",
  degree: "Bachelor's Degree, Mining and Mineral Engineering",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "pulsemetrics-saas-dashboard",
    title: "PulseMetrics",
    subtitle: "SaaS Analytics & Customer Admin Dashboard",
    category: "SaaS Dashboard",
    demoPath: "/demos/saas-analytics/",
    summary:
      "A production-style B2B SaaS analytics workspace featuring dynamic KPI filtering, interactive revenue charts, customer CRUD persisted in localStorage, sortable data tables, and one-click CSV export.",
    problem:
      "Business teams need a fast, readable control panel to track recurring revenue, customer health, and churn without waiting on slow spreadsheets or cluttered admin templates.",
    solution:
      "Built a modular React & TypeScript dashboard with timeframe-aware analytics, real-time table search/status filtering, modal-based customer creation, and downloadable CSV reporting — running smoothly with zero backend dependency.",
    highlights: [
      "Dynamic 7D / 30D / 90D / 1Y range switching updating KPIs and Recharts graphs in real time",
      "Searchable, sortable, status-filterable customer table with live pagination",
      "Add/edit customer modal persisted in localStorage + instant CSV export",
      "Multi-view sidebar (Overview, Customers, Revenue, Settings) with full light/dark mode",
    ],
    metrics: [
      { label: "Hosting Cost", value: "$0" },
      { label: "Backend Needed", value: "None" },
      { label: "Data Export", value: "CSV Ready" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts", "localStorage"],
    accent: "from-indigo-500 to-blue-500",
    previewType: "analytics",
  },
  {
    slug: "aura-ecommerce-storefront",
    title: "Aura Store",
    subtitle: "Modern E-Commerce Storefront & Checkout Flow",
    category: "E-Commerce",
    demoPath: "/demos/storefront/",
    summary:
      "A crisp, conversion-focused storefront with instant category filtering, price sorting, product quick-view modals, variant selection, persistent shopping cart drawer, promo codes, and simulated checkout.",
    problem:
      "Slow, bloated storefronts lose buyers before checkout. Modern brands need instant filtering, clear product details, and effortless cart management across desktop and mobile.",
    solution:
      "Designed a lightweight, static-first storefront architecture with optimistic client-side cart state, WELCOME10 promo support, real-time subtotal/tax calculation, and an intuitive checkout confirmation experience.",
    highlights: [
      "Instant category filters, search bar, and price/rating sorting",
      "Quick-view product modal with color/size variant selection",
      "Persistent slide-over cart drawer with quantity controls & WELCOME10 discount code",
      "Complete simulated checkout flow with order summary & confirmation receipt",
    ],
    metrics: [
      { label: "Cart Storage", value: "Persistent" },
      { label: "Promo Code", value: "WELCOME10" },
      { label: "Rendering", value: "Static Edge" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cart State", "Responsive UI"],
    accent: "from-emerald-500 to-teal-500",
    previewType: "storefront",
  },
  {
    slug: "briefai-client-portal",
    title: "BriefAI",
    subtitle: "AI Proposal Generator & Client Invoice Portal",
    category: "AI & Productivity",
    demoPath: "/demos/ai-portal/",
    summary:
      "A dual-purpose freelance/agency portal combining a streaming-style AI project proposal generator with a live client invoice and milestone tracker persisted in browser storage.",
    problem:
      "Agencies and independent developers spend hours drafting repetitive project proposals and chasing scattered invoice statuses across emails and docs.",
    solution:
      "Created a focused workspace where teams generate structured scope proposals with realistic streaming output, copy/save drafts, and track client invoices and payment states in one clean dashboard.",
    highlights: [
      "Interactive AI proposal generator with realistic word-by-word streaming animation",
      "One-click copy to clipboard & saved proposal history in localStorage",
      "Client invoice manager with Paid / Pending / In Progress status toggles",
      "Add new invoices dynamically with live outstanding balance calculation",
    ],
    metrics: [
      { label: "Streaming UX", value: "Live Demo" },
      { label: "Invoice CRUD", value: "Included" },
      { label: "API Key Req.", value: "No Key" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Client Streaming", "localStorage"],
    accent: "from-violet-500 to-fuchsia-500",
    previewType: "ai-portal",
  },
];
