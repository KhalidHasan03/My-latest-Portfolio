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
  problem?: string;
  solution?: string;
  architecture?: string;
  role?: string;
  challenges?: string;
  highlight?: string[];
  stats?: { label: string; value: string }[];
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
    slug: "diu-hall-2",
    title: "DIU Hall-2 Management Portal",
    category: "Hostel / Hall Management",
    filters: ["Business Systems", "Management", "Full Stack"],
    stack: ["Laravel 12", "React 19", "TypeScript", "MySQL", "Tailwind CSS"],
    description:
      "A complete digital management platform for Dhaka International University Hall-2 designed to streamline student and hall administration.",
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
  },
  {
    slug: "greenora",
    title: "Greenora",
    category: "Multi-Vendor eCommerce",
    filters: ["eCommerce", "Business Systems", "Full Stack"],
    stack: ["Laravel 10", "MySQL", "Tailwind CSS", "jQuery", "Sanctum"],
    description:
      "Multi-vendor eCommerce platform with customer, seller and admin roles.",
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
      "Laravel 10 monolith with MySQL, Sanctum-authenticated areas per role, and Tailwind + jQuery interfaces for customers, sellers and admins.",
    challenges:
      "Keeping seller, product-approval and order states consistent across three roles without leaking data between vendors.",
  },
  {
    slug: "inventory-pro",
    title: "Inventory Pro",
    category: "Inventory + POS",
    filters: ["Business Systems", "Management", "SaaS"],
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Alpine.js", "Chart.js"],
    description:
      "Inventory and point-of-sale system for retail operations with payroll, VAT and analytics.",
    problem:
      "Retail shops tracked products, stock, counter sales, employee payroll and VAT in separate places, so daily closing and reporting took too long.",
    solution:
      "One system combining product and stock management with a POS terminal, invoices, employee management, payroll, expense tracking, VAT handling and Chart.js analytics.",
    architecture:
      "Laravel + MySQL backend with Alpine.js interactive UI, Tailwind styling and Chart.js reporting views.",
    role: "Designed inventory and sales data model and built POS, billing and reporting flows.",
    challenges:
      "Keeping stock deductions atomic at sale time so inventory counts never drift from recorded sales.",
    features: [
      "Product Management",
      "Inventory",
      "Stock",
      "POS",
      "Sales",
      "Invoices",
      "Employee Management",
      "Payroll",
      "Expenses",
      "VAT",
      "Reports",
      "Analytics",
    ],
  },
  {
    slug: "tims",
    title: "Training Institute Management System",
    category: "LMS + ERP",
    filters: ["Business Systems", "Management", "SaaS"],
    stack: [
      "Laravel",
      "PHP",
      "Filament",
      "Livewire",
      "Spatie Permission",
      "Sanctum",
      "Tailwind",
      "Vite",
    ],
    description:
      "LMS and ERP for training institutes covering courses, batches, portals and certification.",
    problem:
      "Training institutes juggled courses, batches, enrollment, scheduling, attendance, exams, payments and certificates across disconnected tools.",
    solution:
      "A combined LMS + ERP built on Filament and Livewire with student and trainer portals, batch scheduling, attendance, learning materials, exams, payments, verifiable certificates and a KPI dashboard.",
    architecture:
      "Laravel with Filament admin resources, Livewire components, Spatie Permission roles and Sanctum-secured API areas.",
    role: "Built course, batch, enrollment and certification modules with role-based portals.",
    challenges:
      "Designing certificate issuance and public verification so credentials stay trustworthy and easy to check.",
    features: [
      "Course Management",
      "Batch Management",
      "Student Enrollment",
      "Student Portal",
      "Trainer Dashboard",
      "Scheduling",
      "Attendance",
      "Learning Materials",
      "Exams",
      "Payments",
      "Certificates",
      "Certificate Verification",
      "KPI Dashboard",
    ],
  },
  {
    slug: "learn-with-ai",
    title: "Learn With AI",
    category: "AI Education",
    filters: ["AI", "SaaS", "Full Stack"],
    stack: ["Laravel", "React", "AI Integration"],
    description:
      "AI-powered learning platform with tutoring, smart notes and study planning.",
    problem:
      "Static course content treats every learner the same, with no personal guidance, notes or study structure.",
    solution:
      "An AI tutor with personalized learning paths, smart notes, interactive quizzes, study planning, career roadmaps and voice interaction, backed by Laravel services and a React frontend.",
    architecture:
      "Laravel backend orchestrating AI integration endpoints with a React client for tutor chat, notes, quizzes and planning views.",
    role: "Designed learning flows and built the Laravel + React integration around AI services.",
    challenges:
      "Shaping AI responses into structured learning artifacts — notes, quizzes, roadmaps — that stay useful and reviewable.",
    features: [
      "AI Tutor",
      "Personalized Learning",
      "Smart Notes",
      "Interactive Quizzes",
      "Study Planning",
      "Career Roadmap",
      "Courses",
      "Voice Interaction",
    ],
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
      "Business CRM with versioned API design, authentication and tested architecture.",
    problem:
      "Business pipelines need a structured, validated API that a typed frontend can consume reliably — without that contract, integrations break on every change.",
    solution:
      "A versioned REST API (approximately 38 v1 endpoints) with Sanctum authentication, Zod-validated React Hook Form inputs, TanStack Query data layer and 48 passing automated tests guarding the contract.",
    role: "Designed the API surface, authentication, validation and frontend integration with test coverage.",
    features: [
      "API Design",
      "Authentication",
      "Frontend Integration",
      "Validation",
      "Testing",
      "Architecture",
    ],
    architecture: "Approximately 38 API v1 endpoints.",
    stats: [{ label: "Automated tests passing", value: "48" }],
    highlight: ["API Design", "Authentication", "Validation", "Testing"],
  },
  {
    slug: "property-booking",
    title: "Property Booking System",
    category: "Booking Platform",
    filters: ["Business Systems", "SaaS", "Full Stack"],
    stack: ["Laravel", "React", "MySQL", "Sanctum", "Shadcn UI"],
    description:
      "Booking platform with property management, authentication and payment architecture.",
    problem:
      "Property owners and guests needed one place to list properties, handle bookings and process payments without manual coordination.",
    solution:
      "A booking platform with property management, Sanctum-secured authentication, typed API communication between React and Laravel, and a structured payment architecture.",
    architecture:
      "Laravel API with MySQL booking model and React + Shadcn UI frontend over Sanctum authentication.",
    role: "Built booking flows, API communication and payment architecture.",
    challenges:
      "Preventing double-booking with correct availability checks and keeping payment state aligned with reservations.",
    features: [
      "Property Management",
      "Booking",
      "Authentication",
      "API Communication",
      "Payment Architecture",
    ],
  },
  {
    slug: "cpt-oms",
    title: "CPT & OMS",
    category: "Healthcare System",
    filters: ["Healthcare", "Business Systems", "Full Stack"],
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Blade"],
    description:
      "Cancer Patient Treatment & Oncology Management System — a comprehensive platform for managing oncology workflows, patient records, treatment plans and clinical operations.",
    problem:
      "Oncology departments juggle patient records, treatment cycles, medication schedules, lab results and doctor appointments across fragmented paper-based systems, leading to delays and data inconsistencies.",
    solution:
      "A centralized oncology management system with patient registration, treatment plan tracking, chemotherapy session scheduling, medication management, lab result integration and doctor dashboards for real-time clinical visibility.",
    architecture:
      "Laravel backend with MySQL data model for patients, treatments, medications and appointments; Blade + Tailwind interfaces for doctors, nurses and administrative staff.",
    role:
      "Designed patient and treatment data models, built scheduling and medication tracking modules.",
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
  },
  {
    slug: "smart-queue",
    title: "Smart Queue & Serial Management",
    category: "Queue Management",
    filters: ["Business Systems", "SaaS", "Management"],
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Livewire"],
    description:
      "A scalable Laravel-based queue and serial management platform for clinics, hospitals, diagnostic centers and service-based organizations, enabling digital token management and counter operations.",
    problem:
      "Clinics and diagnostic centers relied on paper tokens and manual queue management, causing long wait times, patient confusion and inefficient counter operations.",
    solution:
      "A digital queue management system with real-time token display, counter assignment, priority queuing, SMS notifications and analytics dashboards for queue performance monitoring.",
    architecture:
      "Laravel + Livewire for real-time UI updates, MySQL for queue and token data, Tailwind CSS for responsive counter displays and admin dashboards.",
    role:
      "Built the queue engine, token generation system and real-time counter management.",
    challenges:
      "Ensuring real-time token updates across multiple counters without race conditions and maintaining queue integrity during peak hours.",
    features: [
      "Digital Token System",
      "Counter Management",
      "Priority Queuing",
      "Real-Time Display",
      "SMS Notifications",
      "Analytics Dashboard",
      "Multi-Location Support",
      "Patient History",
    ],
  },
  {
    slug: "income-expense-tracker",
    title: "Income & Expense Tracker",
    category: "Financial Management",
    filters: ["Business Systems", "Management"],
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Chart.js"],
    description:
      "Modern role-based income & expense tracker with daily, monthly and yearly records for streamlined financial management.",
    problem:
      "Individuals and small businesses tracked income and expenses in spreadsheets or notebooks, making it hard to spot trends, generate reports and maintain accurate financial records.",
    solution:
      "A role-based financial tracking system with categorized income and expense entries, daily/monthly/yearly summaries, Chart.js visualizations and exportable reports.",
    architecture:
      "Laravel backend with MySQL for transaction data, role-based access for multiple users and Chart.js for interactive financial dashboards.",
    role:
      "Designed the financial data model and built reporting and visualization modules.",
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
  },
  {
    slug: "ai-education",
    title: "AI Education Platform",
    category: "AI Education",
    filters: ["AI", "SaaS", "Full Stack"],
    stack: ["Laravel", "PHP", "AI Integration", "MySQL", "Tailwind CSS"],
    description:
      "AI-powered learning platform built with Laravel for smart education and student progress tracking.",
    problem:
      "Traditional education platforms deliver one-size-fits-all content with no adaptive learning paths, making it difficult for students to learn at their own pace.",
    solution:
      "An AI-driven education platform that generates personalized learning content, tracks student progress, adapts course difficulty based on performance and provides intelligent tutoring assistance.",
    architecture:
      "Laravel backend orchestrating AI services for content generation and adaptation, MySQL for course and progress data, Tailwind CSS for clean learning interfaces.",
    role:
      "Built the AI content generation pipeline and student progress tracking system.",
    challenges:
      "Designing AI prompts that produce educational content at the right difficulty level and tracking learning outcomes across diverse subjects.",
    features: [
      "AI Content Generation",
      "Personalized Learning",
      "Progress Tracking",
      "Adaptive Difficulty",
      "Student Dashboard",
      "Course Management",
      "Assessment System",
      "Learning Analytics",
    ],
  },
];
