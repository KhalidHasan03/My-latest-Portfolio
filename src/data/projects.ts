export type ProjectFilter =
  | "All"
  | "Business Systems"
  | "eCommerce"
  | "AI"
  | "Management"
  | "SaaS"
  | "Full Stack"
  | "Healthcare";

export interface Project {
  slug: string;
  title: string;
  category: string;
  filters: Exclude<ProjectFilter, "All">[];
  stack: string[];
  description: string;
  features: string[];
  featured?: boolean;
  status?: "Completed" | "In development" | "Prototype";
  problem?: string;
  solution?: string;
  architecture?: string;
  role?: string;
  challenges?: string;
  highlight?: string[];
  note?: string;
  stats?: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const projectFilters: ProjectFilter[] = [
  "All",
  "Business Systems",
  "eCommerce",
  "AI",
  "Healthcare",
  "Management",
  "SaaS",
  "Full Stack",
];

export const projects: Project[] = [
  {
    slug: "qalbiquran",
    title: "QalbiQuran",
    category: "Quran Learning & Habit Tracking",
    filters: ["SaaS", "Full Stack"],
    featured: true,
    status: "Completed",
    stack: [
      "Laravel 12",
      "Filament 4",
      "PHP 8.2+",
      "Laravel Sanctum",
      "MySQL",
      "React 19",
      "TypeScript",
      "Vite 8",
      "React Router 7",
      "TanStack Query 5",
      "Zustand",
      "Tailwind CSS 4",
      "Axios",
      "Lucide React",
    ],
    description:
      "Multilingual Quran reader and habit-tracking platform with streaks, reading goals, bookmarks, notes, achievements, leaderboard and friends. Laravel API + Filament 4 admin + React SPA.",
    features: [
      "Multilingual Quran reader (Arabic, English & Bangla translations)",
      "Verse-by-verse audio with multiple reciters",
      "114 surahs, 6236 ayahs with Al Qur'an Cloud data",
      "User auth with email verification & password reset",
      "Daily streaks, reading goals & progress tracking",
      "Bookmarks, notes & personal reading history",
      "Achievements, leaderboard & friends system",
      "Role-based access (students & admins)",
      "Filament 4 admin panel with contact inbox & user management",
      "Sanctum SPA cookie authentication",
    ],
    problem:
      "Readers needed a single place to read with translations and audio while building consistent daily reading habits, without juggling separate trackers and content sources.",
    solution:
      "A Laravel 12 + React 19 platform combining Quran data from Al Qur'an Cloud with streaks, goals, bookmarks, notes, achievements and a Filament 4 admin panel.",
    architecture:
      "Monorepo with Quranly/backend on Laravel 12 (Sanctum SPA cookie auth, Filament 4, MySQL/MariaDB) and frontend on React 19, TypeScript, Vite 8, React Router 7, TanStack Query 5, Zustand and Tailwind CSS 4. A quran:import command seeds 114 surahs and 6236 ayahs; signed 60-minute email verification links redirect to the SPA.",
    role: "Built the Laravel API, Filament 4 admin panel and React 19 SPA.",
    challenges:
      "Importing and serving a complete multilingual Quran dataset with reciter audio while keeping reading progress, streaks and social features consistent across devices.",
    highlight: [
      "Sanctum SPA Cookie Auth",
      "114 Surahs / 6236 Ayahs Dataset",
      "Filament 4 Admin Panel",
      "Multilingual Reader & Audio",
    ],
    githubUrl: "https://github.com/KhalidHasan03/QalbiQuran",
  },
  {
    slug: "fraud-shield-bd",
    title: "FraudShield BD",
    category: "Fraud Prevention & Reporting",
    filters: ["Business Systems", "Full Stack"],
    featured: true,
    status: "Completed",
    stack: [
      "Laravel 12",
      "PHP 8.2+",
      "Filament 5",
      "Livewire 4",
      "Tailwind CSS 4",
      "MySQL 8.4",
      "Sanctum",
      "Spatie Permission",
      "Pest",
      "Larastan",
    ],
    description:
      "Bangladesh-focused fraud prevention, reporting and victim-assistance platform with privacy-safe number intelligence, guided evidence submission, case workflows and partner APIs.",
    features: [
      "Privacy-safe phone, bKash & Nagad number lookup",
      "Guided reporting with unique complaint references",
      "Private evidence storage with integrity hashes and signed URLs",
      "Case tracking, moderation & dispute workflows",
      "Bilingual victim-assistance guides",
      "Explainable mock risk rules with human review",
      "RBAC staff and admin panels",
      "Scoped partner API tokens and signed webhooks",
      "Division-level aggregate suppression",
    ],
    problem:
      "Victims of mobile financial service scams had no structured way to check reported numbers, submit evidence, or track a report without exposing personal information or making unverified accusations.",
    solution:
      "A modular monolith where a report is treated as an allegation requiring review, public statuses avoid accusations, evidence stays private, and case workflows keep investigators and partners in sync.",
    architecture:
      "Laravel 12 modular monolith with domain-owned modules under app/Modules, Filament 5 operations panels, Livewire 4 interactive UI, MySQL 8.4, Sanctum partner APIs, Pest tests and Larastan static analysis. Phase 8 introduced scoped partner tokens, idempotent partner writes, signed webhooks and deterministic mock adapters.",
    role: "Built the Laravel 12 modular monolith, reporting and case workflows, and quality tooling (Pest, Larastan, Pint).",
    challenges:
      "Enforcing privacy-safe number lookup, aggregate suppression and human review so automated rules can prioritize work without publishing accusations.",
    highlight: [
      "Privacy-Safe Number Lookup",
      "Evidence Integrity Hashes",
      "Scoped Partner API & Signed Webhooks",
      "Pest + Larastan Quality Gates",
    ],
    githubUrl: "https://github.com/KhalidHasan03/Fraud-Shield-BD",
  },
  {
    slug: "diu-hall-2",
    title: "DIU Hall-2 Management Portal",
    category: "Hostel / Hall Management",
    filters: ["Business Systems", "Management", "Full Stack"],
    featured: true,
    status: "Completed",
    stack: ["Laravel 12", "React 19", "TypeScript", "MySQL", "Tailwind CSS"],
    description:
      "A role-based digital management platform for Dhaka International University Hall-2 covering student administration, meal booking, wallet billing and reporting.",
    features: [
      "Student registration & hall tutor approval",
      "Daily meal booking, cutoff & cancellation",
      "Automatic attendance & wallet deductions",
      "Dynamic meal rate calculation",
      "Wallet & transaction ledger",
      "Monthly billing cycles, expenses & due-list ranking",
      "CSV export, notices & activity logging",
      "Four roles: student, manager, hall tutor, super admin",
    ],
    problem:
      "Student records, meal booking and cutoff tracking, wallet balances, billing and notices were handled through disconnected manual processes, making hall administration slow and error-prone.",
    solution:
      "A single portal where students book meals before cutoff, the system computes the monthly meal rate automatically, and admins manage students, attendance, wallets, expenses, billing and notices from one dashboard.",
    architecture:
      "Laravel 12 REST API with MySQL data model for students, meals, wallets and billing; React 19 + TypeScript SPA with role-based dashboards, plus a MySQL schema dump and demo accounts/testing notes.",
    role: "Designed database schema, built REST APIs, RBAC and React dashboards.",
    challenges:
      "Modeling meal cutoff rules and rate calculation so billing stays consistent, and keeping wallet transactions reconcilable with expenses.",
    highlight: [
      "Dynamic Meal Rate Calculation",
      "Cutoff & Attendance Deductions",
      "Wallet Ledger & Billing Cycles",
      "Due-List Ranking & CSV Export",
    ],
    githubUrl: "https://github.com/KhalidHasan03/DIU-hall-2-portal",
  },
  {
    slug: "smart-energy-intelligence",
    title: "Smart Energy Intelligence Platform",
    category: "Energy Management / SaaS",
    filters: ["SaaS", "Business Systems", "Full Stack"],
    featured: true,
    status: "Completed",
    stack: [
      "Laravel 11",
      "React 19",
      "TypeScript",
      "Vite",
      "TanStack Query 5",
      "Zustand",
      "Tailwind CSS",
      "MySQL 8",
      "Laravel Sanctum",
      "Recharts",
      "Pest",
      "Docker",
    ],
    description:
      "Helps households, hostels and offices monitor electricity consumption, project monthly bills, detect usage spikes and receive personalized energy-saving recommendations.",
    features: [
      "Property & room management",
      "Appliance tracking with kWh computation",
      "Versioned electricity tariffs",
      "Daily/monthly consumption tracking",
      "Meter reading overrides",
      "Bill projection & history",
      "High usage & spike alerts",
      "Rule-based energy-saving recommendations",
      "Admin analytics dashboard",
      "Scheduled jobs & domain-driven architecture",
      "Docker Compose setup",
      "43 Pest tests (unit + feature)",
    ],
    problem:
      "Households and small offices had no structured way to monitor electricity usage, predict monthly bills or identify high-consumption patterns, leading to wasted energy and unexpected costs.",
    solution:
      "A full-stack platform blending appliance-level estimates with real meter readings, versioned tariff resolution, projected bills, alert rules and a pluggable recommendation engine.",
    architecture:
      "Laravel 11 API backend with framework-agnostic domain services under backend/app/Domain (Billing, Consumption, Alerts, Recommendations), Sanctum auth and MySQL 8. React 19 + TypeScript SPA with Zustand, TanStack Query and Recharts, plus Docker Compose setup.",
    role: "Designed the domain-driven backend, built consumption, billing, alert and recommendation services, and the React dashboard.",
    challenges:
      "Building hybrid consumption tracking that blends appliance estimates with real meter readings while keeping the recommendation engine extensible for future ML prediction.",
    highlight: [
      "Domain-Driven Backend",
      "Hybrid Consumption Tracking",
      "Versioned Tariff Resolution",
      "43 Pest Tests (Unit + Feature)",
    ],
    stats: [{ label: "Pest tests (unit + feature)", value: "43" }],
    githubUrl: "https://github.com/KhalidHasan03/Smart-Energy-intelligence",
  },
  {
    slug: "agent-millow",
    title: "Agent Millow",
    category: "AI Agent Platform",
    filters: ["AI", "SaaS", "Full Stack"],
    featured: true,
    status: "In development",
    stack: [
      "Laravel 12",
      "PHP 8.2+",
      "React 19",
      "TypeScript",
      "Vite 8",
      "MySQL 8.4",
      "Sanctum",
      "PHPUnit",
      "Larastan",
    ],
    description:
      "Security-focused personal AI agent platform with conversations, user-scoped memory, tool orchestration, approval workflows, redaction and audit logging.",
    features: [
      "Conversations & message history with provider-agnostic SSE streaming",
      "Queued assistant generation with retries, backoff & idempotency",
      "User-scoped, inspectable & editable memory with audit events",
      "Tool registry with schema validation, risk classification & approval gating",
      "Sensitive-data redaction and controlled tool execution",
      "Append-only audit events (no full-content logging)",
      "Request IDs, security headers & JSON API errors",
      "Health endpoint & database name safety guard",
      "PHPUnit tests, Larastan & offline evaluation",
    ],
    problem:
      "Personal AI agents that call tools need strict boundaries so generated actions cannot bypass approvals, leak user data or operate without an audit trail.",
    solution:
      "A hardened Laravel 12 API and React 19 SPA where tool calls pass through an approval-gated registry, redaction and audit logging, with offline evaluation before public deployment.",
    architecture:
      "Laravel 12.70.1 API with Sanctum, isolated MySQL 8.4.11 dev/test databases on port 3307, provider-agnostic SSE streaming, queued generation and approval-gated tool orchestration; React 19 + TypeScript + Vite 8 console.",
    role: "Built the hardened Laravel API, streaming conversations, memory/audit services, tool approval registry and React console.",
    challenges:
      "Making tool orchestration safe by default with approval gates, redaction and auditable state transitions while keeping streaming conversations responsive.",
    highlight: [
      "Approval-Gated Tool Registry",
      "Provider-Agnostic SSE Streaming",
      "Append-Only Audit Events",
      "Deterministic Offline Fake Provider",
    ],
    note: "Phases 0–5 approved; Phase 6 hardening and evaluation in progress. No public deployment; production readiness is not claimed.",
    githubUrl: "https://github.com/KhalidHasan03/agent-millow",
  },
  {
    slug: "queuecare-smart-queue",
    title: "QueueCare — Smart Queue & Serial Management",
    category: "Healthcare Queue Management",
    filters: ["Business Systems", "Healthcare", "Full Stack"],
    featured: true,
    status: "Completed",
    stack: ["Laravel 11", "PHP", "MySQL", "Blade", "Livewire", "Tailwind CSS", "Vite"],
    description:
      "Digital token system for clinics, hospitals and diagnostic centers — registration, counters, live display, priority queuing and operator workflow.",
    features: [
      "Service-based daily serials (PREFIX-001…) with atomic locking",
      "Clinic flow: registration → service/doctor → auto counter → print → waiting",
      "Waiting/calling/serving/complete/skip/recall/cancel transitions",
      "One active calling/serving token per counter",
      "Public /display polling /api/display every 4s",
      "Seeded Super Admin, Admin, Receptionist, Operator, Staff & Display roles",
      "Single RBAC permission matrix with Super Admin bypass",
      "MySQL queue performance tests & isolated test database",
    ],
    problem:
      "Clinics and diagnostic centers relied on paper tokens and manual queue management, causing long wait times, patient confusion and inefficient counter operations.",
    solution:
      "A digital queue management system with atomic serial numbering, counter state transitions, priority queuing, a polling live display and analytics for queue performance.",
    architecture:
      "Laravel 11 backend with lockForUpdate serial generation and unique (date, service, seq) / (date, token_no) constraints, config/rbac.php permission matrix, MySQL for queue state, and Livewire/Blade interfaces for counters and public displays.",
    role: "Designed queue rules, counter state machine, serial numbering and RBAC.",
    challenges:
      "Ensuring real-time token updates across multiple counters without race conditions and maintaining queue integrity during peak hours.",
    highlight: [
      "Atomic Serial Locking",
      "Counter State Machine",
      "4s Polling Live Display",
      "Single RBAC Matrix",
    ],
    githubUrl: "https://github.com/KhalidHasan03/Smart-queue-management",
  },
  {
    slug: "barakah-budget",
    title: "Barakah Budget",
    category: "Personal Finance Platform",
    filters: ["Business Systems", "SaaS", "Full Stack"],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL"],
    description:
      "Personal finance platform built with Next.js, NestJS, Prisma and PostgreSQL.",
    features: [],
    note: "Stack provided by the project owner; repository link, feature list and delivery status are pending verification.",
  },
  {
    slug: "flame-in-freefall",
    title: "Flame in Freefall (FLARENEXUS)",
    category: "Microgravity Fire-Safety Research UI",
    filters: ["AI", "Full Stack"],
    status: "Prototype",
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "Recharts",
      "Three.js",
      "React Three Fiber",
      "JavaScript",
    ],
    description:
      "FLARENEXUS — Fire Lab + Research Nexus for Microgravity Fire Safety, built for NASA Space Apps Challenge 2026 (Team Cosmic Nexus). Every record, metric, risk score, flame rendering, chart and assistant answer is synthetic demonstration data, not a validated scientific result or a representation of a real NASA/TM/NTRS document.",
    features: [
      "Dashboard with interactive flame, risk panel & coverage",
      "Searchable, filterable, sortable index of 26 synthetic experiment records",
      "Side-by-side comparison of up to three experiments",
      "Deterministic Flame Lab reconstruction with adjustable conditions",
      "Mission Lab relevance across Earth, ISS, Moon and Mars",
      "Evidence-first Firewise assistant with citations & confidence grades",
      "Cross-experiment insights, conflicts & research gaps",
      "Locally stored bookmarks, motion & display preferences",
    ],
    problem:
      "Microgravity fire-safety material was scattered and hard to explore, compare and present interactively within a short hackathon window.",
    solution:
      "An evidence-first research interface over a labeled synthetic dataset, combining experiment records, deterministic flame reconstruction, comparison views and a citation-aware assistant.",
    architecture:
      "Next.js 16 App Router with thin routes and feature components, lib/api/ as the sole data access layer, 26 synthetic records in data/, four React contexts persisted via useSyncExternalStore over namespaced localStorage, and a guarded client-only Three.js canvas with SVG fallback.",
    challenges:
      "Preventing shader compile failures, hydration mismatches and stacking contexts from hiding the interface; keeping WebGL fallbacks for Save-Data, missing WebGL, context loss and reduced motion.",
    highlight: [
      "Guarded Three.js / SVG Flame Fallback",
      "Shared Flame Envelope Geometry",
      "Evidence Levels on Every Record",
      "useSyncExternalStore Persistence",
    ],
    note: "NASA Space Apps Challenge 2026 prototype (Team Cosmic Nexus). All records, metrics, scores, charts and assistant answers are synthetic demonstration data.",
    githubUrl: "https://github.com/KhalidHasan03/Flame-in-Freefall",
  },
  {
    slug: "training-institute-erp-lms",
    title: "Training Institute Management System (LMS + ERP)",
    category: "Education Management",
    filters: ["Management", "Business Systems", "Full Stack"],
    status: "Completed",
    stack: [
      "Laravel",
      "Filament 3",
      "Livewire",
      "Spatie Permission",
      "Sanctum",
      "PHP 8.1+",
      "MySQL",
      "Tailwind CSS",
      "Vite",
    ],
    description:
      "Unified LMS + ERP for training institutes and coaching centers covering courses, batches, students, trainers, attendance, exams, payments and verifiable certificates.",
    features: [
      "Student & trainer portals",
      "Filament 3 admin panel",
      "Course & batch management",
      "Enrollments & class scheduling",
      "Attendance tracking",
      "Learning materials & assignments",
      "Exams, results & grading",
      "Payments & outstanding dues",
      "Certificate generation & public verification",
      "Announcements & KPI dashboard",
    ],
    role: "Built course, batch, enrollment and certification modules with role-based portals and Filament resources.",
    problem:
      "Training institutes juggled courses, batches, enrollment, scheduling, attendance, exams, payments and certificates across disconnected tools.",
    solution:
      "A combined LMS + ERP built on Filament and Livewire with student and trainer portals, scheduling, attendance, materials, exams, payments, verifiable certificates and a KPI dashboard.",
    architecture:
      "Laravel with Filament 3 admin resources, Livewire components, Spatie Permission roles and Sanctum-secured API areas. Workflow: Course → Batch → Enrollment → Classes → Attendance → Materials → Assignments → Exams → Results → Payments → Certificate.",
    challenges:
      "Designing certificate issuance and public verification so credentials stay trustworthy and easy to check.",
    githubUrl: "https://github.com/KhalidHasan03/training-institute",
  },
  {
    slug: "inventory-pro-pos",
    title: "Inventory Pro — Inventory & POS System",
    category: "Retail POS & Inventory",
    filters: ["Business Systems", "eCommerce", "Full Stack"],
    status: "Completed",
    stack: [
      "Laravel 10",
      "PHP 8.1+",
      "MySQL",
      "Tailwind CSS",
      "Alpine.js",
      "Chart.js",
      "Laravel Jetstream",
      "Laravel Excel",
    ],
    description:
      "All-in-one POS + inventory for retail and wholesale — products, sales, expenses, payroll, VAT, low stock alerts and reporting.",
    features: [
      "AJAX POS cart & product search",
      "Auto 15% VAT calculation",
      "Invoices & due payment tracking",
      "Product/category/supplier management",
      "Customer & employee management",
      "Expense & salary tracking",
      "Sales/profit reports & Excel export",
      "Low stock alerts & global search",
      "Chart.js dashboard analytics",
    ],
    role: "Designed inventory and sales data model and built POS, billing, payroll and reporting flows.",
    problem:
      "Retail shops tracked products, stock, counter sales, employee payroll and VAT in separate places, so daily closing and reporting took too long.",
    solution:
      "One system combining product and stock management with a POS terminal, invoices, employee management, payroll, expense tracking, VAT handling and Chart.js analytics.",
    architecture:
      "Laravel 10 + MySQL backend with Jetstream authentication, Alpine.js interactive UI, Tailwind styling, Laravel Excel exports and Chart.js reporting views.",
    challenges:
      "Keeping stock deductions atomic at sale time so inventory counts never drift from recorded sales.",
    githubUrl: "https://github.com/KhalidHasan03/inventory_management_system",
  },
  {
    slug: "learn-with-ai",
    title: "Learn With AI",
    category: "AI Education",
    filters: ["AI", "SaaS", "Full Stack"],
    status: "Completed",
    stack: ["Laravel", "React", "JavaScript", "Tailwind CSS", "OpenAI GPT-3.5 Turbo"],
    description:
      "AI-powered e-learning platform combining IELTS preparation, AI tutoring, smart notes, quizzes, study planning and gamification.",
    features: [
      "AI chat tutor with voice input & text-to-speech",
      "AI notes and quiz generation",
      "7-day AI study planner & career roadmap",
      "IELTS writing and speaking practice with band feedback",
      "Vocabulary builder",
      "XP, levels, streaks, badges & leaderboard",
      "Mock AI mode without an OpenAI API key",
      "Admin dashboard & course management",
    ],
    role: "Designed learning flows and built the Laravel + React integration around AI services.",
    problem:
      "Static course content treats every learner the same, with no personal guidance, notes or study structure.",
    solution:
      "An AI tutor with personalized learning paths, smart notes, interactive quizzes, study planning, career roadmaps and voice interaction, backed by Laravel services and a React frontend.",
    architecture:
      "Laravel backend with Sanctum token auth orchestrating OpenAI GPT-3.5 Turbo endpoints (plus a mock fallback) with a React + Tailwind CSS client for tutor chat, notes, quizzes and IELTS practice.",
    challenges:
      "Shaping AI responses into structured learning artifacts — notes, quizzes, roadmaps — that stay useful and reviewable.",
    githubUrl: "https://github.com/KhalidHasan03/learn_with_AI",
  },
  {
    slug: "crm-platform",
    title: "CRM Platform",
    category: "Business CRM",
    filters: ["Business Systems", "SaaS", "Full Stack"],
    status: "Completed",
    stack: [
      "Laravel 12",
      "PHP 8.2",
      "MySQL",
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "Sanctum",
      "TanStack Query",
      "React Hook Form",
      "Zod",
    ],
    description:
      "Business CRM with a versioned REST API, Sanctum authentication and a typed, validated React frontend.",
    problem:
      "Business pipelines need a structured, validated API that a typed frontend can consume reliably — without that contract, integrations break on every change.",
    solution:
      "A versioned REST API with Sanctum authentication, Zod-validated React Hook Form inputs and a TanStack Query data layer.",
    role: "Designed the API surface, authentication, validation and frontend integration.",
    features: [
      "API Design",
      "Authentication",
      "Frontend Integration",
      "Validation",
      "Architecture",
    ],
    architecture: "Versioned Laravel 12 REST API consumed by a typed React 19 + TypeScript client.",
    highlight: ["API Design", "Authentication", "Validation", "Architecture"],
    githubUrl: "https://github.com/KhalidHasan03/business-CRM-platform",
  },
  {
    slug: "greenora",
    title: "Greenora",
    category: "Multi-Vendor eCommerce",
    filters: ["eCommerce", "Business Systems", "Full Stack"],
    status: "Completed",
    stack: ["Laravel 10", "MySQL", "Tailwind CSS", "jQuery", "Sanctum"],
    description:
      "Multi-vendor eCommerce platform with customer, seller and admin roles, product approval, order tracking and PDF receipts.",
    features: [
      "Product Management",
      "Seller Dashboard",
      "Product Approval",
      "Orders",
      "Order Tracking",
      "Analytics",
      "Messaging",
      "Low Stock Alerts",
      "PDF Receipts",
      "Role-Based Functionality",
    ],
    role: "Built backend modules, seller workflows and role-based access.",
    problem:
      "Sellers needed storefronts and order tools while the marketplace needed product approval, analytics and consistent order tracking across customer, seller and admin roles.",
    solution:
      "A multi-vendor platform with seller dashboards, an admin product-approval flow, order tracking, low-stock alerts, messaging and PDF receipts for every order.",
    architecture:
      "Laravel 10 monolith with MySQL, Sanctum-authenticated API areas, and Tailwind + jQuery interfaces for customers, sellers and admins.",
    challenges:
      "Keeping seller, product-approval and order states consistent across three roles without leaking data between vendors.",
    githubUrl: "https://github.com/KhalidHasan03/greenora_ecom",
  },
  {
    slug: "multi-vendor-ecommerce",
    title: "Multi-Vendor Ecommerce System",
    category: "Multi-Vendor eCommerce",
    filters: ["eCommerce", "Business Systems", "Full Stack"],
    status: "Completed",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap"],
    description:
      "Full-featured multi-vendor ecommerce system with admin and vendor panels, role-based dashboards and complete product and order management.",
    problem:
      "Marketplace operators needed a scalable platform where multiple vendors could independently manage products and orders, while admins maintain oversight — all without expensive third-party solutions.",
    solution:
      "A multi-vendor ecommerce platform with separate admin and vendor dashboards, role-based authentication, product and category management, and order processing built on MVC.",
    architecture:
      "Laravel MVC architecture with MySQL, role-based auth for admin, vendor and customer roles, and Blade + Bootstrap interfaces.",
    role: "Designed the multi-role authentication system, vendor management module and order processing pipeline.",
    challenges:
      "Ensuring data isolation between vendors so products and orders stay siloed per vendor while maintaining a unified admin view across the entire marketplace.",
    features: [
      "Admin Dashboard",
      "Vendor Dashboard",
      "Vendor Management",
      "Product Management",
      "Category Management",
      "Order Processing",
      "Role-Based Authentication",
      "Product Listing",
      "Shopping Cart",
      "Checkout System",
    ],
    githubUrl: "https://github.com/KhalidHasan03/laravel-multiVendor-ecommerce",
  },
  {
    slug: "cpt-oms",
    title: "CPT & OMS",
    category: "Healthcare System",
    filters: ["Healthcare", "Business Systems", "Full Stack"],
    stack: [
      "Laravel 12",
      "PHP 8.2+",
      "Livewire 3",
      "Spatie Permission",
      "Spatie Activitylog",
      "Spatie Backup",
      "DOMPDF",
      "PhpSpreadsheet",
    ],
    description:
      "Cancer Patient Treatment & Oncology Management System — Laravel 12 application with role-based access, Livewire 3 interfaces, activity logging, backups, PDF generation and spreadsheet reporting.",
    features: [
      "Role-based access control (Spatie Permission)",
      "Livewire 3 interactive interfaces",
      "Activity logging & backups",
      "PDF generation (DOMPDF)",
      "Spreadsheet reporting (PhpSpreadsheet)",
    ],
    architecture:
      "Laravel 12 with PHP 8.2+, Livewire 3, Spatie Permission/Activitylog/Backup, DOMPDF and PhpSpreadsheet as declared in composer.json.",
    note: "The repository contains the default Laravel README with no custom project documentation; clinical workflow claims are intentionally limited to verified dependencies.",
    githubUrl: "https://github.com/KhalidHasan03/Cancer-Patient-Treatment-Oncology-Management-System-CPT-OMS-",
  },
  {
    slug: "income-expense-tracker",
    title: "Income & Expense Tracker",
    category: "Financial Management",
    filters: ["Business Systems", "Management"],
    stack: [
      "Laravel 12",
      "PHP 8.2+",
      "Laravel Breeze",
      "DOMPDF",
      "Tailwind CSS",
      "Alpine.js",
      "Vite",
    ],
    description:
      "Income and expense tracker built with Laravel 12, Breeze authentication, DOMPDF exports, Tailwind CSS and Alpine.js.",
    features: [
      "Laravel Breeze authentication",
      "PDF document generation (DOMPDF)",
      "Tailwind CSS & Alpine.js interface",
      "Vite asset build",
    ],
    architecture:
      "Laravel 12 with PHP 8.2+, Laravel Breeze, DOMPDF, Tailwind CSS, Alpine.js and Vite as declared in composer.json and package.json.",
    note: "The repository contains the default Laravel README with no custom project documentation; feature claims are intentionally limited to verified dependencies.",
    githubUrl: "https://github.com/KhalidHasan03/Income-Expense-Tracker",
  },
  {
    slug: "restaurent",
    title: "The Dark, Music Cafe & Restaurant",
    category: "Food & Hospitality",
    filters: ["eCommerce", "Business Systems", "Full Stack"],
    stack: [
      "Laravel 12",
      "PHP 8.2+",
      "React 19",
      "React Router 7",
      "Vite",
      "Sanctum",
      "Spatie Permission",
      "Spatie Media Library",
      "DOMPDF",
    ],
    description:
      "The Dark, Music Cafe & Restaurant — Laravel 12 API with a React 19 frontend, Sanctum authentication, role permissions, media library and PDF generation.",
    features: [
      "Laravel 12 + Sanctum API",
      "React 19 + React Router 7 frontend",
      "Spatie role-based permissions",
      "Spatie media library",
      "DOMPDF document generation",
      "Vite asset build",
    ],
    architecture:
      "backend/ on Laravel 12 (PHP 8.2+, Sanctum, Spatie Permission/Media Library, DOMPDF) with a React 19 + React Router 7 + Vite frontend using Axios.",
    note: "The repository has no custom README; feature claims are intentionally limited to verified dependencies.",
    githubUrl: "https://github.com/KhalidHasan03/Restaurent",
  },
];
