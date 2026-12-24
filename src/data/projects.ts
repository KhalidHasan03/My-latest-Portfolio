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
  status?: "Featured" | "In development" | "Prototype";
  problem?: string;
  solution?: string;
  architecture?: string;
  role?: string;
  challenges?: string;
  highlight?: string[];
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
    status: "Featured",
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
    role: "Built the Laravel API, Filament 4 admin panel and React 19 SPA.",
    githubUrl: "https://github.com/KhalidHasan03/QalbiQuran",
  },
  {
    slug: "fraud-shield-bd",
    title: "FraudShield BD",
    category: "Fraud Prevention & Reporting",
    filters: ["Business Systems", "Full Stack"],
    status: "Featured",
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
      "Laravel 12 modular monolith with domain-owned modules under app/Modules, Filament 5 operations panels, Livewire 4 interactive UI, MySQL 8.4, Sanctum partner APIs, Pest tests and Larastan static analysis.",
    challenges:
      "Enforcing privacy-safe number lookup, aggregate suppression and human review so automated rules can prioritize work without publishing accusations.",
    role: "Built the Laravel 12 modular monolith, reporting and case workflows, and quality tooling (Pest, Larastan, Pint).",
    githubUrl: "https://github.com/KhalidHasan03/Fraud-Shield-BD",
  },
  {
    slug: "diu-hall-2",
    title: "DIU Hall-2 Management Portal",
    category: "Hostel / Hall Management",
    filters: ["Business Systems", "Management", "Full Stack"],
    status: "Featured",
    stack: ["Laravel 12", "React 19", "TypeScript", "MySQL", "Tailwind CSS"],
    description:
      "A role-based digital management platform for Dhaka International University Hall-2 covering student administration, meal booking, wallet billing and reporting.",
    features: [
      "Student Management",
      "Hall Administration",
      "Meal Booking",
      "Meal Cutoff",
      "Meal Rate Calculation",
      "Attendance",
      "Wallet",
      "Payments",
      "Expenses",
      "Billing",
      "Notices",
      "Reporting",
      "RBAC",
      "Admin Dashboard",
    ],
    role: "Designed database schema, built REST APIs, RBAC and React dashboards.",
    problem:
      "Student records, meal booking and cutoff tracking, wallet balances, billing and notices were handled through disconnected manual processes, making hall administration slow and error-prone.",
    solution:
      "A single portal where students book meals before cutoff, the system computes the monthly meal rate automatically, and admins manage students, attendance, wallets, expenses, billing and notices from one dashboard.",
    architecture:
      "Laravel 12 API backend with MySQL data model for students, meals, wallets and billing; React 19 + TypeScript frontend with role-based dashboards.",
    challenges:
      "Modeling meal cutoff rules and rate calculation so billing stays consistent, and keeping wallet transactions reconcilable with expenses.",
    githubUrl: "https://github.com/KhalidHasan03/DIU-hall-2-portal",
  },
  {
    slug: "smart-energy-intelligence",
    title: "Smart Energy Intelligence Platform",
    category: "Energy Management / SaaS",
    filters: ["SaaS", "Business Systems", "Full Stack"],
    status: "Featured",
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
      "Docker Compose deployment",
      "43 Pest tests (unit + feature)",
    ],
    role: "Designed the domain-driven backend, built consumption, billing, alert and recommendation services, and the React dashboard.",
    problem:
      "Households and small offices had no structured way to monitor electricity usage, predict monthly bills or identify high-consumption patterns, leading to wasted energy and unexpected costs.",
    solution:
      "A full-stack platform blending appliance-level estimates with real meter readings, versioned tariff resolution, projected bills, alert rules and a pluggable recommendation engine.",
    architecture:
      "Laravel 11 API backend with domain services (Billing, Consumption, Alerts, Recommendations), Sanctum auth and MySQL 8. React 19 + TypeScript SPA with Zustand, TanStack Query and Recharts. Deployed with Docker Compose.",
    challenges:
      "Building hybrid consumption tracking that blends appliance estimates with real meter readings while keeping the recommendation engine extensible for future ML prediction.",
    stats: [{ label: "Pest tests passing", value: "43" }],
    highlight: [
      "Domain-Driven Design",
      "Hybrid Consumption Tracking",
      "Pluggable Alert Rules",
      "Docker Deployment",
    ],
    githubUrl: "https://github.com/KhalidHasan03/Smart-Energy-intelligence",
  },
  {
    slug: "agent-millow",
    title: "Agent Millow",
    category: "AI Agent Platform",
    filters: ["AI", "SaaS", "Full Stack"],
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
      "Conversations & message history with SSE streaming",
      "Queued assistant generation",
      "User-scoped memory",
      "Tool registry with approval gating",
      "Sensitive-data redaction",
      "Structured audit logging",
      "Request IDs, security headers & JSON API errors",
      "Health endpoint & database name safety guard",
      "PHPUnit tests, Larastan & offline evaluation",
    ],
    problem:
      "Personal AI agents that call tools need strict boundaries so generated actions cannot bypass approvals, leak user data or operate without an audit trail.",
    solution:
      "A hardened Laravel 12 API and React 19 SPA where tool calls pass through an approval-gated registry, redaction and audit logging, with offline evaluation before public deployment.",
    architecture:
      "Laravel 12.70.1 API with Sanctum, MySQL 8.4.11, SSE streaming, queued generation and approval-gated tool orchestration; React 19 + TypeScript + Vite 8 frontend.",
    challenges:
      "Making tool orchestration safe by default with approval gates, redaction and auditable state transitions while keeping streaming conversations responsive.",
    githubUrl: "https://github.com/KhalidHasan03/agent-millow",
  },
  {
    slug: "training-institute-erp-lms",
    title: "Training Institute Management System (LMS + ERP)",
    category: "Education Management",
    filters: ["Management", "Business Systems", "Full Stack"],
    status: "Featured",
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
      "Laravel with Filament 3 admin resources, Livewire components, Spatie Permission roles and Sanctum-secured API areas.",
    challenges:
      "Designing certificate issuance and public verification so credentials stay trustworthy and easy to check.",
    githubUrl: "https://github.com/KhalidHasan03/training-institute",
  },
  {
    slug: "queuecare-smart-queue",
    title: "QueueCare — Smart Queue & Serial Management",
    category: "Healthcare Queue Management",
    filters: ["Business Systems", "Healthcare", "Full Stack"],
    stack: ["Laravel", "PHP", "MySQL", "Blade", "Livewire", "Bootstrap", "Tailwind CSS"],
    description:
      "Digital token system for clinics, hospitals and diagnostic centers — registration, counters, live display, priority queuing and operator workflow.",
    features: [
      "Service-based token generation",
      "Counter assignment & operator workflow",
      "Daily serials with atomic locking",
      "Waiting/calling/serving/complete/skip/recall/cancel",
      "Public live display & priority queuing",
      "Receptionist, Operator, Display & Admin roles",
      "RBAC with Super Admin bypass",
      "SMS notifications, reports & history",
    ],
    role: "Designed queue rules, counter state machine, serial numbering and RBAC.",
    problem:
      "Clinics and diagnostic centers relied on paper tokens and manual queue management, causing long wait times, patient confusion and inefficient counter operations.",
    solution:
      "A digital queue management system with real-time token display, counter assignment, priority queuing, notifications and analytics for queue performance.",
    architecture:
      "Laravel backend with atomic serial numbering and RBAC, Livewire and Blade interfaces for counters and public displays, MySQL for queue and token state.",
    challenges:
      "Ensuring real-time token updates across multiple counters without race conditions and maintaining queue integrity during peak hours.",
    githubUrl: "https://github.com/KhalidHasan03/Smart-queue-management",
  },
  {
    slug: "inventory-pro-pos",
    title: "Inventory Pro — Inventory & POS System",
    category: "Retail POS & Inventory",
    filters: ["Business Systems", "eCommerce", "Full Stack"],
    stack: [
      "Laravel",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "Alpine.js",
      "Chart.js",
      "Laravel Jetstream",
    ],
    description:
      "All-in-one POS + inventory for retail and wholesale — products, sales, expenses, payroll, VAT, low stock alerts and reporting.",
    features: [
      "AJAX POS cart & product search",
      "Auto VAT calculation",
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
      "Laravel + MySQL backend with Alpine.js interactive UI, Tailwind styling and Chart.js reporting views.",
    challenges:
      "Keeping stock deductions atomic at sale time so inventory counts never drift from recorded sales.",
    githubUrl: "https://github.com/KhalidHasan03/inventory_management_system",
  },
  {
    slug: "learn-with-ai",
    title: "Learn With AI",
    category: "AI Education",
    filters: ["AI", "SaaS", "Full Stack"],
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
      "Laravel backend orchestrating AI integration endpoints with a React client for tutor chat, notes, quizzes and planning views.",
    challenges:
      "Shaping AI responses into structured learning artifacts — notes, quizzes, roadmaps — that stay useful and reviewable.",
    githubUrl: "https://github.com/KhalidHasan03/learn_with_AI",
  },
  {
    slug: "crm-platform",
    title: "CRM Platform",
    category: "Business CRM",
    filters: ["Business Systems", "SaaS", "Full Stack"],
    stack: [
      "Laravel 12.64",
      "PHP 8.2",
      "MySQL",
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind",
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
    architecture: "Versioned Laravel REST API consumed by a typed React 19 + TypeScript client.",
    highlight: ["API Design", "Authentication", "Validation", "Architecture"],
    githubUrl: "https://github.com/KhalidHasan03/business-CRM-platform",
  },
  {
    slug: "cpt-oms",
    title: "CPT & OMS",
    category: "Healthcare System",
    filters: ["Healthcare", "Business Systems", "Full Stack"],
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Blade"],
    description:
      "Cancer Patient Treatment & Oncology Management System — managing oncology workflows, patient records, treatment plans and clinical operations.",
    problem:
      "Oncology departments juggle patient records, treatment cycles, medication schedules, lab results and doctor appointments across fragmented paper-based systems, leading to delays and data inconsistencies.",
    solution:
      "A centralized oncology management system with patient registration, treatment plan tracking, chemotherapy session scheduling, medication management, lab result integration and doctor dashboards for real-time clinical visibility.",
    architecture:
      "Laravel backend with MySQL data model for patients, treatments, medications and appointments; Blade + Tailwind interfaces for doctors, nurses and administrative staff.",
    role: "Designed patient and treatment data models, built scheduling and medication tracking modules.",
    challenges:
      "Modeling complex treatment cycles with multiple sessions, dosage calculations and ensuring data integrity across concurrent clinical workflows.",
    features: [
      "Patient Management",
      "Treatment Plans",
      "Chemotherapy Scheduling",
      "Medication Tracking",
      "Lab Results",
      "Doctor Dashboards",
      "Appointment Management",
      "Clinical Reporting",
      "Role-Based Access",
    ],
    githubUrl: "https://github.com/KhalidHasan03/Cancer-Patient-Treatment-Oncology-Management-System-CPT-OMS-",
  },
  {
    slug: "greenora",
    title: "Greenora",
    category: "Multi-Vendor eCommerce",
    filters: ["eCommerce", "Business Systems", "Full Stack"],
    stack: ["Laravel", "MySQL", "Tailwind CSS", "jQuery", "Sanctum"],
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
      "Laravel monolith with MySQL, Sanctum-authenticated areas per role, and Tailwind + jQuery interfaces for customers, sellers and admins.",
    challenges:
      "Keeping seller, product-approval and order states consistent across three roles without leaking data between vendors.",
    githubUrl: "https://github.com/KhalidHasan03/greenora_ecom",
  },
  {
    slug: "income-expense-tracker",
    title: "Income & Expense Tracker",
    category: "Financial Management",
    filters: ["Business Systems", "Management"],
    stack: ["Laravel", "Blade", "PHP", "MySQL", "Tailwind CSS", "Chart.js"],
    description:
      "Role-based income and expense tracker with daily, monthly and yearly records, categorized entries and Chart.js visualizations.",
    problem:
      "Individuals and small businesses tracked income and expenses in spreadsheets or notebooks, making it hard to spot trends, generate reports and maintain accurate financial records.",
    solution:
      "A role-based financial tracking system with categorized income and expense entries, daily/monthly/yearly summaries, Chart.js visualizations and exportable reports.",
    architecture:
      "Laravel backend with MySQL for transaction data, role-based access for multiple users and Chart.js for interactive financial dashboards.",
    role: "Designed the financial data model and built reporting and visualization modules.",
    challenges:
      "Ensuring accurate running totals across date ranges and handling concurrent entries without data corruption.",
    features: [
      "Income Tracking",
      "Expense Tracking",
      "Category Management",
      "Daily Summaries",
      "Monthly Reports",
      "Yearly Analytics",
      "Chart.js Visualizations",
      "Export Reports",
      "Role-Based Access",
    ],
    githubUrl: "https://github.com/KhalidHasan03/Income-Expense-Tracker",
  },
  {
    slug: "restaurent",
    title: "Royal Restaurant & Cafe",
    category: "Food & Hospitality",
    filters: ["eCommerce", "Business Systems", "Full Stack"],
    stack: ["Laravel 10", "PHP", "MySQL", "Bootstrap 5", "Blade"],
    description:
      "Full-featured restaurant website with online menu management, order system and admin panel for a dark-themed music cafe and restaurant.",
    problem:
      "The restaurant needed an online presence with a functional menu, ordering capability and content management, but off-the-shelf solutions lacked the custom branding and control required.",
    solution:
      "A custom-built restaurant platform with a themed frontend showcasing the menu, categories and gallery, an ordering system with status tracking, and a full admin panel for menu, orders, banners and site settings.",
    architecture:
      "Laravel 10 monolith with Blade templating, MySQL for menu and order data, Bootstrap 5 for responsive design and an admin dashboard with role-based access.",
    role: "Built the menu management system, order processing flow and admin panel with site settings and banner management.",
    challenges:
      "Designing a visually distinctive dark royal theme while maintaining usability and building an order lifecycle that handles status transitions cleanly.",
    features: [
      "Menu Management",
      "Category System",
      "Online Ordering",
      "Order Tracking",
      "Gallery",
      "Banner Management",
      "Admin Dashboard",
      "Site Settings",
      "Responsive Design",
    ],
    githubUrl: "https://github.com/KhalidHasan03/Restaurent",
  },
  {
    slug: "multi-vendor-ecommerce",
    title: "Multi-Vendor Ecommerce System",
    category: "Multi-Vendor eCommerce",
    filters: ["eCommerce", "Business Systems", "Full Stack"],
    stack: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap"],
    description:
      "Full-featured multi-vendor ecommerce system with admin and vendor panels, role-based dashboards and complete product and order management.",
    problem:
      "Marketplace operators needed a scalable platform where multiple vendors could independently manage products and orders, while admins maintain oversight — all without expensive third-party solutions.",
    solution:
      "A multi-vendor ecommerce platform with separate admin and vendor dashboards, role-based authentication, product and category management, order processing, vendor approval workflows and a clean MVC architecture.",
    architecture:
      "Laravel MVC architecture with MySQL, role-based auth for admin, vendor and customer roles, Blade + Bootstrap interfaces and structured database design for scalability.",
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
];
