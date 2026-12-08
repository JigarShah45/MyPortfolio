import {
  Code2,
  Database,
  Layers,
  Wrench,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type ProjectVisualType = 'network' | 'wave' | 'prism';
export type ProjectCategory = 'ERP' | 'Full Stack' | 'E-Commerce' | 'Web';

export interface NavLink {
  id: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  span: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  status: 'ACTIVE' | 'COMPLETED';
  stack: string[];
  highlights: string[];
}

export interface ProjectModule {
  title: string;
  desc: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  visualType: ProjectVisualType;
  title: string;
  year: string;
  category: ProjectCategory;
  badge?: string;
  featured?: boolean;
  tagline: string;
  blurb: string;
  summary: string;
  image: string;
  tech: string[];
  cardTech: string[];
  badges: string[];
  github?: string;
  live?: string;
  architecture: {
    overview: string;
    modules: ProjectModule[];
    highlights: string[];
  };
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface EducationMonolith {
  type: 'education' | 'oss';
  tag: string;
  title: string;
  org: string;
  metricLabel: string;
  metricValue: string;
  desc: string;
}

export const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_ROLES: string[] = [
  'Full-Stack Developer',
  'Backend Systems Engineer',
  'Interactive Web Architect',
];

export const TECH_MARQUEE: string[] = [
  'NEXT.JS',
  'REACT.JS',
  'NODE.JS',
  'EXPRESS.JS',
  'PHP',
  'CODEIGNITER 3',
  'MYSQL',
  'JAVASCRIPT',
  'PYTHON',
  'SOCKET.IO',
  'TAILWIND CSS',
  'STREAMLIT',
  'OAUTH 2.0',
  'REST APIS',
  'GIT & GITHUB',
];

export const ALL_GLOBE_SKILLS: string[] = [
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
  'PHP',
  'MySQL',
  'JavaScript',
  'Python',
  'Java',
  'C++',
  'C',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'Streamlit',
  'CodeIgniter 3',
  'Socket.io',
  'AJAX',
  'Git',
  'GitHub',
  'VS Code',
  'OAuth 2.0',
  'REST APIs',
  'RBAC',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: '01 / Core Foundations',
    icon: Code2,
    span: 'md:col-span-2',
    skills: ['C', 'C++', 'Java', 'JavaScript', 'Python'],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: '02 / Interfaces & Motion',
    icon: Layers,
    span: 'md:col-span-2',
    skills: ['HTML', 'CSS', 'React.js', 'Next.js', 'Tailwind CSS', 'Streamlit'],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: '03 / Systems & Persistence',
    icon: Database,
    span: 'md:col-span-2',
    skills: ['Node.js', 'PHP', 'MySQL', 'Express.js'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: '04 / Workflow',
    icon: Wrench,
    span: 'md:col-span-1',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    subtitle: '05 / Execution',
    icon: Users,
    span: 'md:col-span-1',
    skills: ['Problem-solving', 'Analytical Thinking', 'Team collaboration', 'Project management'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infoway',
    role: 'Web Developer Intern',
    company: 'Infoway',
    period: 'Jul 2026 – Present',
    status: 'ACTIVE',
    stack: ['PHP', 'JavaScript', 'MySQL', 'MVC', 'CodeIgniter 3', 'REST APIs'],
    highlights: [
      'Developing and maintaining full-stack web applications using PHP, JavaScript, MySQL, HTML, CSS, and modern frontend technologies.',
      'Implementing responsive user interfaces, backend functionality, database operations, and REST-based application workflows.',
      'Debugging existing features, optimizing application performance, and delivering enhancements based on project requirements.',
    ],
  },
  {
    id: 'infotact',
    role: 'Python Development Intern',
    company: 'Infotact Solutions',
    period: 'Jul 2025 – Sep 2025',
    status: 'COMPLETED',
    stack: ['Python', 'Algorithms', 'Debugging', 'System Logic'],
    highlights: [
      'Completed a Python Development internship with practical exposure to real-world applications.',
      'Strengthened coding and debugging skills by working on efficient problem-solving tasks.',
    ],
  },
  {
    id: 'apex',
    role: 'Web Developer Intern',
    company: 'Apex Industries',
    period: 'Jun 2022 – Aug 2022',
    status: 'COMPLETED',
    stack: ['E-Commerce', 'Payment Integration', 'Catalog Systems', 'Responsive UI'],
    highlights: [
      'Developed a fully responsive e-commerce website with secure payment integration, product catalog, and customer account management.',
      'Enhanced user experience by designing intuitive interfaces and smooth navigation features.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'amazin-erp',
    slug: 'amazin-erp',
    visualType: 'network',
    title: 'AMAZIN ERP',
    year: '2026',
    category: 'ERP',
    badge: 'LIVE ERP',
    featured: true,
    tagline: 'Enterprise Resource Planning (ERP) Web Application',
    blurb: 'Multi-company ERP covering quotations to GST tax invoices, inventory and production.',
    summary:
      'A centralized, multi-company ERP platform designed to automate end-to-end business operations—spanning procurement, inventory and production tracking, order fulfillment, and GST/tax billing.',
    image: '/images/projects/amazin-erp.png',
    tech: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript', 'AJAX', 'DataTables'],
    cardTech: ['PHP', 'CodeIgniter', 'MySQL', 'AJAX'],
    badges: ['Multi-Company ERP', 'O2C Billing Engine', 'RBAC + Audit Logs'],
    live: 'https://amazin.i-infoway.com/Masters/',
    architecture: {
      overview:
        'A centralized, multi-company ERP platform engineered to automate end-to-end business operations—spanning procurement, inventory and production tracking, order fulfillment, GST/tax billing, and real-time executive analytics.',
      modules: [
        {
          title: 'Order-to-Cash (O2C) & Billing Engine',
          desc: 'Sequential document workflow transitioning from Quotations (Draft, Sent, Approved, Rejected) to Performa Invoices, Delivery Challans, and Tax Invoices, governed by configurable Payment Terms.',
        },
        {
          title: 'Inventory, Production & Procurement',
          desc: 'Master modules for Products, Product Categories, Dimensions, customizable Production Stages, and Vendors to track goods across the supply and manufacturing lifecycle.',
        },
        {
          title: 'Multi-Company & Enterprise Governance',
          desc: 'Support for multiple business entities (Companies), Customers, Departments, and standardized Email Templates, secured with RBAC, User Logs, Audit Logs, and a global Ctrl + K command palette.',
        },
      ],
      highlights: [
        'End-to-end Order-to-Cash workflow from Quotations to Tax Invoices',
        'Role-Based Access Control (RBAC) with granular User & Audit Logs',
        'Executive Reporting Dashboard with KPIs, pipeline health, and Ctrl + K global search',
      ],
    },
  },
  {
    id: 'worknexus',
    slug: 'worknexus',
    visualType: 'network',
    title: 'WorkNexus',
    year: '2026',
    category: 'Full Stack',
    badge: 'FEATURED',
    featured: true,
    tagline: 'Full-Stack HR Management & Workforce Governance Platform',
    blurb: 'HR platform with RBAC, attendance, leave, payroll and Google Meet scheduling.',
    summary:
      'Built an HR management platform with RBAC, employee management, attendance, leave, salary, notifications, and audit logging. Features configurable shifts, overtime, leave workflows, salary hike proposals, CSRF protection, and Google Calendar/Meet OAuth 2.0 integration.',
    image: '/images/projects/worknexus.png',
    tech: ['PHP', 'CodeIgniter 3', 'MySQL', 'JavaScript', 'AJAX', 'HTML', 'CSS', 'RBAC', 'OAuth 2.0', 'DataTables'],
    cardTech: ['PHP', 'CodeIgniter 3', 'MySQL', 'OAuth 2.0', 'RBAC'],
    badges: ['RBAC + Audit Logs', 'OAuth 2.0 Sync', 'SMTP & CSRF'],
    github: 'https://github.com/JigarShah45/WorkNexus',
    architecture: {
      overview:
        'WorkNexus is engineered on a modular CodeIgniter 3 MVC backend paired with a normalized MySQL schema, AJAX-driven interactive workflows, employee image management, SMTP email integration, DataTables analytics dashboards, and native dark theme support.',
      modules: [
        {
          title: 'Role-Based Access Control & Security',
          desc: 'Strict RBAC permissions across HR, managers, and employees, paired with CSRF token validation, secure environment-based configuration, and comprehensive audit logging.',
        },
        {
          title: 'Workforce, Attendance & Payroll Automation',
          desc: 'Configurable shift scheduling, real-time attendance & overtime calculations, employee image import/management, multi-level leave approvals, and salary hike proposals.',
        },
        {
          title: 'Google OAuth 2.0, SMTP & Reporting Dashboards',
          desc: 'Integrated Google Calendar and Google Meet scheduling via OAuth 2.0, SMTP email notifications, and export-ready DataTables reporting dashboards.',
        },
      ],
      highlights: [
        'Employee management, attendance tracking & admin configuration',
        'Zero-trust CSRF protection, RBAC & SMTP email integration',
        'Google Calendar/Meet OAuth 2.0 & dark-theme DataTables analytics',
      ],
    },
  },
  {
    id: 'chatterbox',
    slug: 'chatterbox',
    visualType: 'wave',
    title: 'ChatterBox',
    year: 'Oct 2025',
    category: 'Full Stack',
    tagline: 'Low-Latency Multi-User Messaging Architecture',
    blurb: 'Real-time multi-user chat with rooms, built on Socket.io, Node.js and React.',
    summary:
      'Built a real-time chat application supporting instant multi-user messaging using Socket.io and React. Developed a scalable backend with Node.js and Express for efficient real-time data exchange.',
    image: '/images/projects/chatterbox.jpeg',
    tech: ['React.js', 'Node.js', 'Express.js', 'Socket.io', 'CSS'],
    cardTech: ['React.js', 'Node.js', 'Express.js', 'Socket.io'],
    badges: ['WebSocket Engine', 'Multi-User Rooms', 'Node.js + React'],
    github: 'https://github.com/JigarShah45/ChatterBox',
    architecture: {
      overview:
        'ChatterBox decouples its reactive React.js client from an event-driven Node.js + Express.js WebSocket server, delivering instantaneous full-duplex communication with minimal overhead.',
      modules: [
        {
          title: 'Bidirectional Socket.io Core',
          desc: 'Persistent WebSocket connections supporting instant message fan-out, room-scoped broadcasts, and resilient reconnect handling.',
        },
        {
          title: 'Scalable Node.js + Express Backend',
          desc: 'Non-blocking event loop architecture built for high concurrency and clean separation between HTTP handshakes and real-time socket channels.',
        },
        {
          title: 'Reactive React.js Interface',
          desc: 'Instant state synchronization, live conversation feeds, and fluid multi-device responsiveness engineered for zero-lag chatting.',
        },
      ],
      highlights: [
        'Real-time messaging with Socket.io across simultaneous users',
        'Lightweight and fast Node.js + Express backend architecture',
        'Responsive desktop and mobile conversation viewport',
      ],
    },
  },
  {
    id: 'aroma-emporium',
    slug: 'aroma-emporium',
    visualType: 'prism',
    title: 'Aroma Emporium',
    year: 'Mar 2024',
    category: 'E-Commerce',
    badge: 'LIVE PROJECT',
    tagline: 'Deployed Luxury Perfume E-Commerce Storefront',
    blurb: 'Live perfume storefront with cart, authentication and checkout.',
    summary:
      'A responsive e-commerce website for premium perfumes featuring dynamic product displays, shopping cart functionality, user authentication, payment page integration, and Formspree API contact forms.',
    image: '/images/projects/aroma-emporium.jpeg',
    tech: ['React.js', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    cardTech: ['React.js', 'Tailwind CSS', 'PHP', 'MySQL'],
    badges: ['Live Production', 'Cart & Auth', 'Formspree API'],
    github: 'https://github.com/JigarShah45/AROMA-EMPORIUM',
    live: 'https://jigarshah45.github.io/AROMA-EMPORIUM/',
    architecture: {
      overview:
        'Aroma Emporium pairs an editorial storefront UI with a structured PHP and MySQL backend to power luxury fragrance discovery, shopping cart management, user authentication, payment flow, and Formspree API contact handling.',
      modules: [
        {
          title: 'Editorial Storefront & Catalog',
          desc: 'Responsive product catalog with featured fragrance collections, testimonials section, and smooth multi-page navigation across all devices.',
        },
        {
          title: 'Cart, Authentication & Payment Integration',
          desc: 'Shopping cart functionality, user sign-up/authentication workflows, and integrated payment checkout page.',
        },
        {
          title: 'Formspree API & Shipping Support',
          desc: 'Automated contact form handling via Formspree API with all-India shipping support and live production deployment.',
        },
      ],
      highlights: [
        'Product catalog with featured items & shopping cart functionality',
        'User sign-up, authentication & payment page integration',
        'Contact form via Formspree API & responsive design across devices',
      ],
    },
  },
  {
    id: 'e-commerce-website',
    slug: 'e-commerce-website',
    visualType: 'prism',
    title: 'E-Commerce Website',
    year: '2024',
    category: 'E-Commerce',
    tagline: 'React + Redux Storefront with Firebase Authentication',
    blurb: 'React and Redux storefront with Firebase authentication and a live cart.',
    summary:
      'A complete e-commerce website built with React, featuring Firebase sign-in/sign-up authentication, Redux state management, shopping cart, checkout with total price calculation, and Fake Store API integration.',
    image: '/images/projects/e-commerce.jpeg',
    tech: ['React', 'Redux', 'Firebase', 'JavaScript', 'CSS'],
    cardTech: ['React', 'Redux', 'Firebase'],
    badges: ['Firebase Auth', 'Redux Store', 'Fake Store API'],
    github: 'https://github.com/JigarShah45/e-commerce-website',
    architecture: {
      overview:
        'A complete React e-commerce storefront powered by Redux for predictable global cart state, Firebase for secure user authentication, and the Fake Store API for dynamic product inventory.',
      modules: [
        {
          title: 'Firebase Authentication',
          desc: 'Secure Sign In and Sign Up flows with persistent session handling via Firebase Auth.',
        },
        {
          title: 'Redux Cart & Checkout Engine',
          desc: 'Centralized React Redux store managing cart items, quantity updates, and real-time checkout total price calculation.',
        },
        {
          title: 'Fake Store API Integration',
          desc: 'Dynamic product listing and category views fetched from Fake Store API with fully responsive desktop and mobile layouts.',
        },
      ],
      highlights: [
        'Sign In / Sign Up with Firebase authentication',
        'React Redux state management for cart & checkout totals',
        'Dynamic product data from Fake Store API & responsive UI',
      ],
    },
  },
  {
    id: 'moviehut',
    slug: 'moviehut',
    visualType: 'wave',
    title: 'MovieHut',
    year: '2024',
    category: 'Web',
    badge: 'LIVE PROJECT',
    tagline: 'Responsive React Movie Discovery & Favorites App',
    blurb: 'Movie discovery app: search by title, view details, save favorites.',
    summary:
      'A responsive React movie application using OMDb API to browse trending movies, search by title, view detailed info with cast and trailer links, and save favorites via localStorage.',
    image: '/images/projects/moviehut.jpeg',
    tech: ['React', 'Vite', 'Tailwind CSS', 'OMDb API', 'JavaScript'],
    cardTech: ['React', 'Vite', 'Tailwind CSS', 'OMDb API'],
    badges: ['OMDb API', 'localStorage Favorites', 'Vite + Tailwind'],
    github: 'https://github.com/JigarShah45/MovieHut',
    live: 'https://movie-hut.vercel.app/',
    architecture: {
      overview:
        'Built with Vite, React, and Tailwind CSS, MovieHut delivers fast movie search and discovery backed by the OMDb API, complete with persistent localStorage favorites.',
      modules: [
        {
          title: 'OMDb Search & Discovery',
          desc: 'Instant title search and popular movie browsing powered by asynchronous OMDb API queries.',
        },
        {
          title: 'Detailed Movie Views',
          desc: 'Rich detail views displaying movie overview, cast metadata, ratings, and direct trailer links.',
        },
        {
          title: 'Persistent Favorites',
          desc: 'Client-side favorite toggling persisted seamlessly in browser localStorage.',
        },
      ],
      highlights: [
        'Browse popular movies & search by title via OMDb API',
        'Detailed movie overview, cast info & trailer links',
        'Mark/unmark favorites persisted with localStorage',
      ],
    },
  },
];

export const METRICS: MetricItem[] = [
  { value: '8.15', label: 'B.E. IT CGPA', detail: 'Mumbai University' },
  { value: '87.0%', label: 'Diploma Score', detail: 'Computer Engineering' },
  { value: '3', label: 'Internships', detail: 'Full-Stack & Python' },
  { value: 'OSS', label: 'Open-Source', detail: 'Merged GitHub PRs' },
];

export const EDUCATION_MONOLITHS: EducationMonolith[] = [
  {
    type: 'education',
    tag: '2023 – 2026',
    title: 'B.E. in Information Technology',
    org: 'St. Francis Institute of Technology, Mumbai University',
    metricLabel: 'CGPA',
    metricValue: '8.15',
    desc: 'Focused on software engineering, relational databases, distributed web architectures, and full-stack systems design.',
  },
  {
    type: 'education',
    tag: '2020 – 2023',
    title: 'Diploma in Computer Engineering',
    org: "SVKM's Shri Bhagubhai Mafatlal Polytechnic",
    metricLabel: 'PERCENTAGE',
    metricValue: '87.0%',
    desc: 'Built deep foundations in C, C++, Java, operating systems, data structures, and applied web development.',
  },
  {
    type: 'oss',
    tag: 'GITHUB OSS',
    title: 'Open-Source Contribution',
    org: 'GitHub-Hosted E-Commerce Project',
    metricLabel: 'STATUS',
    metricValue: 'MERGED',
    desc: 'Active open-source contributor involving issue resolution, code improvement, and successful pull-request merges in a GitHub-hosted e-commerce project.',
  },
];

export interface ContactChannel {
  key: 'email' | 'phone' | 'location';
  label: string;
  value: string;
  href?: string;
  copyLabel: string;
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'instagram'  | 'x';
  label: string;
  handle: string;
  href: string;
}

export const FORMSPREE_FORM_ID = 'mjyvywre';

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    key: 'email',
    label: 'Direct Email',
    value: 'jjshah215@gmail.com',
    href: 'mailto:jjshah215@gmail.com',
    copyLabel: 'Email',
  },
  {
    key: 'phone',
    label: 'Phone / WhatsApp',
    value: '+91 9372960898',
    href: 'tel:+919372960898',
    copyLabel: 'Phone number',
  },
  {
    key: 'location',
    label: 'Base Location',
    value: 'Bhayandar, Mumbai',
    copyLabel: 'Location',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Connect Professionally',
    href: 'https://www.linkedin.com/in/jigar-shah-892109322/',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@JigarShah45',
    href: 'https://github.com/JigarShah45',
  },
  {
  id: 'instagram',
  label: 'Instagram',
  handle: '@jigarrrr_21',
  href: 'https://www.instagram.com/jigarrrr_21',
},
{
  id: 'x',
  label: 'X (Twitter)',
  handle: '@jigarshah_21',
  href: 'https://x.com/jigarshah_21',
},
];
