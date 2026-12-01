import { Project, SkillCategory, ExperienceItem, CertificationItem, EducationItem } from '../types/portfolio';

export const personalInfo = {
  name: "Afsana Kathoon A",
  title: "MERN Stack Developer | Salesforce Developer & Admin | AI Engineer",
  tagline: "Engineering responsive MERN applications, declarative Salesforce automations, and intelligent AI-driven software architectures.",
  bio: "Computer Science Engineer driven by full-stack MERN web engineering, declarative Salesforce automations, and applied AI systems. Currently contributing as a MERN Stack Developer Intern at Krishtek Computers on the ReNote marketplace platform, alongside engineering automated Flow architectures in Salesforce and high-performance software backends.",
  email: "afsanakathoon3@gmail.com",
  phone: "+91 63836 90157",
  location: "Coimbatore, Tamil Nadu, India",
  availability: "Open for Opportunities & Collaborations",
  linkedin: "https://linkedin.com/in/afsanakathoon3",
  github: "https://github.com/Afsu03",
  trailhead: "https://www.salesforce.com/trailblazer/afsana03",
  currentRole: {
    role: "MERN Stack Developer Intern",
    company: "Krishtek Computers",
    duration: "1 Month – Currently Working",
    project: "ReNote – Second-hand marketplace platform"
  },
  stats: [
    { label: "Current Internship", value: "Krishtek", unit: "MERN Stack Intern" },
    { label: "Salesforce Trailhead", value: "39 Badges", unit: "13.5k pts • Adventurer" },
    { label: "Engineering Throughput", value: "35.8k+", unit: "rec/sec Ingestion" },
    { label: "B.E. CSE CGPA", value: "8.16", unit: "Dr. N.G.P IT" }
  ]
};

export const trailheadSummary = {
  profileUrl: "https://www.salesforce.com/trailblazer/afsana03",
  rank: "Adventurer",
  rankImageUrl: "https://res.cloudinary.com/trailhead/image/upload/public-trailhead/assets/images/ranks/adventurer.png",
  points: 13500,
  badgesCount: 39,
  trailsCompleted: 3,
  superbadgesCount: 0,
  agentblazerTitle: "Agentblazer Champion",
  agentblazerEdition: "Level 1 • 2026 Edition",
  agentblazerCompletedAt: "March 7, 2026",
  agentblazerProgress: "100%",
  agentblazerInnovatorProgress: "17.86% (Level 2 In Progress)",
  keyModules: [
    "Flow Builder Basics & Automation",
    "Quick Start: Build a Service Agent with Agentforce",
    "Agentforce Builder & Prompt Builder Basics",
    "Variables, Field Types & Well-Structured Data",
    "The Agentforce Trust Layer & Threat Modeling",
    "Data Literacy, AI Strategy & LLM Fundamentals"
  ]
};

export const educationList: EducationItem[] = [
  {
    degree: "Bachelor of Computer Science Engineering",
    institution: "Dr. N.G.P Institute of Technology",
    period: "Expected March 2027",
    score: "8.16",
    scoreLabel: "CGPA",
    status: "In Progress",
    highlights: [
      "Core focus on Full Stack Architectures, Salesforce Administration, Advanced Algorithms, and Database Internals",
      "Active participant in technical symposiums, hackathons, and AI-driven architecture design"
    ]
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "RVS Polytechnic College",
    period: "2021 – 2024",
    score: "75%",
    scoreLabel: "Aggregate Score",
    status: "Completed",
    highlights: [
      "Graduated with Distinction in foundational Computing, Systems Programming, and Software Engineering",
      "Hands-on project work in Web Technologies, Database Systems, and Hardware Interfacing"
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "mern-fullstack",
    title: "MERN Stack & Web Engineering",
    icon: "Layers",
    description: "Modern end-to-end web architectures, reactive client portals, and resilient APIs",
    skills: [
      { name: "React.js", level: "Expert", tags: ["Hooks", "Context API", "Component Design"] },
      { name: "Node.js & Express.js", level: "Expert", tags: ["REST APIs", "Middleware", "Auth"] },
      { name: "MongoDB", level: "Advanced", tags: ["Mongoose", "Schema Design", "Aggregations"] },
      { name: "TypeScript & JavaScript (ES6+)", level: "Expert", tags: ["Type Safety", "Async/Await", "DOM"] },
      { name: "Tailwind CSS & HTML5", level: "Expert", tags: ["Responsive", "Glassmorphism", "Modern UI"] }
    ]
  },
  {
    id: "salesforce",
    title: "Salesforce Development & Administration",
    icon: "Cloud",
    description: "Declarative process automation, data modeling, role security, and Agentforce workflows",
    skills: [
      { name: "Flow Builder", level: "Expert", tags: ["Record-Triggered", "Screen Flows", "Auto-Launch"] },
      { name: "Approval Processes", level: "Expert", tags: ["Multi-Tier Routing", "Duration Logic", "Actions"] },
      { name: "Custom Objects & Data Modeling", level: "Expert", tags: ["Lookups", "Master-Detail", "Formulas"] },
      { name: "Security & Permission Sets", level: "Advanced", tags: ["FLS", "Profiles", "Role Hierarchy"] },
      { name: "Reports & Dashboards", level: "Expert", tags: ["KPI Tracking", "Summary", "Analytics"] },
      { name: "Agentforce & Prompt Builder", level: "Proficient", tags: ["Autonomous Agents", "Trust Layer"] }
    ]
  },
  {
    id: "ai-systems",
    title: "AI Engineering & Systems",
    icon: "Cpu",
    description: "Machine learning classification pipelines, multi-agent LLM orchestration, and telemetry",
    skills: [
      { name: "Multi-Agent LLM Pipelines", level: "Advanced", tags: ["Google Gemini", "Zod Validation", "Triage"] },
      { name: "Scikit-learn & Machine Learning", level: "Advanced", tags: ["Classification", "NLP", "TF-IDF"] },
      { name: "Python Core & Flask REST APIs", level: "Expert", tags: ["Inference Endpoints", "NumPy", "Pandas"] },
      { name: "High-Throughput Ingestion", level: "Advanced", tags: ["35k+ rec/s", "Log Parsers", "Rule Engine"] }
    ]
  },
  {
    id: "cs-fundamentals",
    title: "CS Fundamentals & Languages",
    icon: "Code2",
    description: "Core algorithms, data structures, and foundational paradigms",
    skills: [
      { name: "Java", level: "Advanced", tags: ["OOP", "Collections", "Enterprise Core"] },
      { name: "SQL & Query Optimization", level: "Expert", tags: ["Complex Joins", "Window Functions", "ACID"] },
      { name: "Data Structures & Algorithms", level: "Advanced", tags: ["Trees", "Graphs", "DP", "Greedy"] },
      { name: "Database Management (DBMS)", level: "Advanced", tags: ["Normalization", "Indexing", "Transactions"] }
    ]
  },
  {
    id: "databases-devops",
    title: "Databases & Development Tools",
    icon: "Database",
    description: "Relational & NoSQL storage, version control, and development environments",
    skills: [
      { name: "PostgreSQL & Prisma ORM", level: "Expert", tags: ["Query Caching", "Sub-second", "Multi-Tenant"] },
      { name: "MySQL", level: "Advanced", tags: ["Stored Procedures", "Triggers", "Foreign Keys"] },
      { name: "Git & GitHub", level: "Expert", tags: ["Branching", "CI/CD Workflows", "Reviews"] },
      { name: "VS Code & Postman", level: "Expert", tags: ["API Testing", "Debugging", "Extensions"] }
    ]
  }
];

export const projectsList: Project[] = [
  {
    id: "renote-marketplace",
    title: "ReNote Marketplace",
    subtitle: "Second-Hand Goods Marketplace Platform",
    category: "Full Stack",
    featured: true,
    status: "In Progress",
    accentColor: "#DB2777",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    githubUrl: "https://github.com/Afsu03",
    architectureSummary: "Full-stack second-hand marketplace platform engineered with the MERN stack at Krishtek Computers. Features intuitive product listing workflows, categorical filtering, seller dashboards, and optimized API routing.",
    metrics: [
      { label: "Architecture", value: "MERN Stack", description: "Mongo, Express, React, Node" },
      { label: "Experience", value: "Krishtek", description: "MERN Developer Intern" },
      { label: "Current Status", value: "Active", description: "1 Month – In active development" },
      { label: "Domain", value: "E-Commerce", description: "Second-hand marketplace" }
    ],
    bullets: [
      "Architecting responsive React components for item discovery, categorical filtering, and dynamic product detail views.",
      "Implementing modular Node.js/Express REST endpoints handling item creation, status updates, and user queries.",
      "Structuring MongoDB schemas with indexing for efficient inventory management and search queries.",
      "Collaborating on responsive UI design, authentication workflows, and client-server state synchronization."
    ]
  },
  {
    id: "salesforce-hr-flows",
    title: "Salesforce Employee Leave & HR Management",
    subtitle: "Declarative Flow Automation & Multi-Tier Approval Architecture",
    category: "Salesforce",
    featured: true,
    status: "Completed",
    accentColor: "#BE185D",
    technologies: ["Salesforce", "Flow Builder", "Record-Triggered Flows", "Approval Processes", "Permission Sets", "Reports & Dashboards"],
    githubUrl: "https://github.com/Afsu03/SalesforceHRFlows",
    architectureSummary: "Enterprise declarative HR management solution built on Salesforce. Implements record-triggered flow automations, multi-tier duration-based approval routing, role-based permission sets, and analytical dashboards for employee leave tracking.",
    metrics: [
      { label: "Flows", value: "Record-Triggered", description: "Automated leave deduction" },
      { label: "Routing", value: "Multi-Tier", description: "Manager & HR approval logic" },
      { label: "Security", value: "Permission Sets", description: "Employee, Manager, HR roles" },
      { label: "Analytics", value: "7 Reports", description: "Departmental leave tracking" }
    ],
    bullets: [
      "Engineered automated leave request management on Salesforce leveraging declarative Flow Builder and business logic.",
      "Designed Record-Triggered Flows for duration-based approval routing with automated leave balance deduction on final approval.",
      "Configured granular Permission Sets and field-level security for Employee, Manager, and HR Administrator personas.",
      "Built 7 custom operational reports and executive dashboards for monitoring real-time absence patterns and approval cycle times."
    ]
  },
  {
    id: "aegis-ai",
    title: "AegisAI",
    subtitle: "AI-Assisted Security Operations (SOC) Platform",
    category: "AI / LLM",
    featured: true,
    status: "Featured",
    accentColor: "#9D174D",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Google Gemini", "JWT", "AES-256-GCM"],
    githubUrl: "https://github.com/Afsu03/AegisAI",
    architectureSummary: "Enterprise-grade SOC platform capable of ingesting multi-format security logs at 35,800+ records/sec via a deterministic rule engine. Powered by a 4-agent Google Gemini pipeline for threat triage, automated incident summarization, and schema-validated risk scoring.",
    metrics: [
      { label: "Throughput", value: "35,800+", description: "Records ingested / sec" },
      { label: "Latency Speedup", value: "98.8x", description: "158s down to 1.6s via query caching" },
      { label: "LLM Pipeline", value: "4 Agents", description: "Zod-validated structured outputs" },
      { label: "Security", value: "AES-256-GCM", description: "Encrypted per-tenant API key isolation" }
    ],
    bullets: [
      "Engineered full-stack SOC architecture ingesting CSV, JSON, JSONL, XLSX, and XML security streams at 35,800+ records/sec.",
      "Orchestrated a 4-agent LLM pipeline with Google Gemini for automated threat analysis, incident summarization, and risk scoring.",
      "Designed an optimized PostgreSQL schema with Prisma ORM and intelligent caching, dropping repeat queries from ~158s to ~1.6s (98.8x speedup).",
      "Implemented hardened JWT authentication, per-user resource isolation, and AES-256-GCM encrypted API key storage for a multi-tenant cloud setup."
    ]
  },
  {
    id: "alzheimer-risk-system",
    title: "AI-Powered Alzheimer's Risk Assessment",
    subtitle: "Clinical Decision Support & Patient Health Classification",
    category: "Machine Learning",
    featured: false,
    status: "Completed",
    accentColor: "#831843",
    technologies: ["Python", "Scikit-learn", "Flask", "MySQL", "Pandas", "NumPy", "Data Preprocessing"],
    githubUrl: "https://github.com/Afsu03/AlzheimerSystem",
    architectureSummary: "Supervised machine learning classification pipeline trained on multi-dimensional patient health indicators to provide early clinical risk stratification and continuous patient telemetry alerts.",
    metrics: [
      { label: "Domain", value: "Clinical AI", description: "Early diagnosis & risk evaluation" },
      { label: "Backend", value: "Flask REST", description: "Real-time inference API" },
      { label: "Database", value: "MySQL", description: "Normalized longitudinal records" },
      { label: "Alerts", value: "Real-Time", description: "Clinician dashboard dispatch" }
    ],
    bullets: [
      "Built and trained a machine learning classification pipeline to assess Alzheimer's disease risk from complex biometric and cognitive markers.",
      "Engineered a lightweight Flask-based REST API and real-time dashboard to serve on-demand predictions and clinical triage alerts.",
      "Designed a normalized relational MySQL schema to securely store and query longitudinal patient health records at scale."
    ]
  },
  {
    id: "smart-train-alert",
    title: "Smart Train Destination Alert System",
    subtitle: "Real-time Location Tracking & Geospatial Arrival Alerts",
    category: "IoT / Systems",
    featured: false,
    status: "Completed",
    accentColor: "#DB2777",
    technologies: ["Python", "MySQL", "Geospatial Logic", "Haversine Distance", "REST APIs"],
    githubUrl: "https://github.com/Afsu03/SmartDestinationAlertSystem",
    architectureSummary: "Real-time passenger navigation and location-tracking system calculating dynamic transit ETAs and notifying passengers via automated triggers prior to station arrival.",
    metrics: [
      { label: "ETA Accuracy", value: "85%", description: "Dynamic arrival distance calculation" },
      { label: "Latency", value: "<100ms", description: "Proximity trigger evaluation" },
      { label: "Engine", value: "Python Core", description: "Geospatial coordinate logic" }
    ],
    bullets: [
      "Designed a real-time location-tracking and alerting mechanism that notifies passengers well before reaching their destination stop.",
      "Implemented distance/ETA calculation logic in Python, achieving 85% accuracy on arrival-based predictive notifications.",
      "Built relational tracking tables in MySQL for route checkpoints and journey history."
    ]
  },
  {
    id: "fake-review-shield",
    title: "ReviewShield AI - Fake Review Classifier",
    subtitle: "NLP-Powered E-Commerce Spam & Deceptive Review Detection",
    category: "Machine Learning",
    featured: false,
    status: "Completed",
    accentColor: "#BE185D",
    technologies: ["Python", "Scikit-learn", "NLP", "TF-IDF", "Flask", "MySQL"],
    githubUrl: "https://github.com/Afsu03/ReviewShield_Ai",
    architectureSummary: "Natural Language Processing classification engine detecting deceptive opinions, spam, and incentivized fake reviews from massive e-commerce product feedback datasets.",
    metrics: [
      { label: "Technique", value: "TF-IDF + ML", description: "Text vectorization & sentiment analysis" },
      { label: "Integration", value: "Flask API", description: "Downstream analysis connector" },
      { label: "Dataset", value: "E-Commerce", description: "Multi-product review corpora" }
    ],
    bullets: [
      "Developed an NLP-based text classifier to detect fake, manipulated, and spam product reviews from large-scale e-commerce datasets.",
      "Exposed model prediction endpoints through Flask REST APIs for immediate platform integration.",
      "Persisted classifications and confidence score breakdowns in MySQL for analytical audit trails."
    ]
  },
  {
    id: "ag-interiors",
    title: "AG Interiors & Furniture E-Commerce",
    subtitle: "High-Performance Responsive Client & Catalogue Platform",
    category: "Full Stack",
    featured: false,
    status: "Completed",
    accentColor: "#9D174D",
    technologies: ["HTML5", "CSS3", "JavaScript", "MySQL", "Responsive Design"],
    githubUrl: "https://github.com/Afsu03/AG_Interiors",
    architectureSummary: "Full-stack commercial catalogue and interior client showcase website with integrated customer enquiry management and relational storage.",
    metrics: [
      { label: "Performance", value: "100%", description: "Mobile-responsive layouts" },
      { label: "Storage", value: "MySQL", description: "Structured customer enquiries" }
    ],
    bullets: [
      "Designed and built a responsive interior & furniture client portal showcasing catalogues, custom solutions, and service portfolios.",
      "Modeled and managed a secure MySQL database to capture and retrieve customer enquiry records efficiently."
    ]
  }
];

export const experienceList: ExperienceItem[] = [
  {
    id: "krishtek-intern",
    role: "MERN Stack Developer Intern",
    company: "Krishtek Computers",
    location: "Coimbatore, India",
    period: "October 2026 – Present (1 Month)",
    type: "Current Internship",
    repoUrl: "https://github.com/Afsu03",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "REST APIs"],
    achievements: [
      "Actively working on 'ReNote', an end-to-end second-hand marketplace platform connecting buyers and sellers.",
      "Developing responsive React frontend components for dynamic product catalogue exploration and item listings.",
      "Designing and implementing modular Node.js/Express REST API endpoints backed by MongoDB for inventory and transaction state management.",
      "Collaborating on responsive UI design, authentication workflows, and client-server state synchronization."
    ]
  },
  {
    id: "nxtlogic-intern",
    role: "Full Stack Developer Intern",
    company: "NxtLogic Solutions",
    location: "Coimbatore, India",
    period: "June – July 2025",
    type: "Internship",
    repoUrl: "https://github.com/Afsu03/AG_Interiors",
    skills: ["HTML5", "CSS3", "JavaScript", "MySQL", "UI/UX Design", "Database Modeling"],
    achievements: [
      "Designed and developed a responsive client-facing e-commerce and interior showcase platform providing product catalogues and custom service enquiries.",
      "Engineered an efficient MySQL database schema with optimized indexing to store and retrieve client enquiry records with zero data loss.",
      "Collaborated with senior engineers on frontend performance optimization, cross-browser compatibility, and user interface responsiveness."
    ]
  }
];

export const certificationsList: CertificationItem[] = [
  {
    id: "salesforce-agentblazer",
    title: "Salesforce AgentBlazer Championship (Level 1)",
    issuer: "Salesforce Trailhead",
    date: "Completed March 2026",
    badgeType: "championship",
    highlight: "100% Completed • Agentforce & AI Workflows",
    credentialUrl: "https://www.salesforce.com/trailblazer/afsana03",
    skillsLearned: ["Agentforce", "Autonomous Agents", "Trust Layer", "Prompt Builder", "AI Workflows"]
  },
  {
    id: "salesforce-trailhead-rank",
    title: "Salesforce Trailhead: Adventurer Rank",
    issuer: "Salesforce Trailhead",
    date: "39 Badges • 13,500 Pts",
    badgeType: "championship",
    highlight: "3 Completed Trails • Flow Builder & Admin Modules",
    credentialUrl: "https://www.salesforce.com/trailblazer/afsana03",
    skillsLearned: ["Flow Builder Basics", "Variables & Fields", "Data Literacy", "Agentforce Service Agent"]
  },
  {
    id: "infosys-ai-first",
    title: "AI-First Software Engineering",
    issuer: "Infosys Springboard",
    date: "Mar 2025",
    badgeType: "certification",
    highlight: "Modern AI Engineering paradigms",
    skillsLearned: ["AI-Augmented Development", "LLM Integration", "Modern Software Architecture"]
  },
  {
    id: "infosys-python-packaging",
    title: "Extending Python & Packaging Programs",
    issuer: "Infosys Springboard",
    date: "Jan 2025",
    badgeType: "certification",
    highlight: "Modular Python development",
    skillsLearned: ["Package Distribution", "Virtual Environments", "Module Architecture"]
  },
  {
    id: "infosys-eclipse",
    title: "Eclipse: Creating Projects & Programs",
    issuer: "Infosys Springboard",
    date: "Jan 2025",
    badgeType: "course",
    skillsLearned: ["Java Enterprise Tools", "IDE Productivity", "Debugging Workflows"]
  },
  {
    id: "nptel-iot",
    title: "Introduction to IoT",
    issuer: "NPTEL",
    date: "Jul – Oct 2025",
    badgeType: "certification",
    skillsLearned: ["Sensor Networks", "Microcontroller Protocols", "Edge Computing", "IoT Security"]
  },
  {
    id: "hackerrank-sql",
    title: "SQL Intermediate Certificate",
    issuer: "HackerRank",
    date: "Verified",
    badgeType: "assessment",
    highlight: "Complex joins & subqueries",
    skillsLearned: ["Complex SQL Joins", "Aggregations & Window Functions", "Query Optimization"]
  }
];
