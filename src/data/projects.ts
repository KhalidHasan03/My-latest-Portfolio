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
    description: "Multilingual Quran reader + habit-tracking portal with streaks, goals, bookmarks, notes, achievements, leaderboard, friends. Laravel API + Filament admin + React SPA.",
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
    githubUrl: "https://github.com/KhalidHasan03/QalbiQuran",
  },
  {
    slug: "smart-energy-intelligence",
    title: "Smart Energy Intelligence Platform",
    category: "Energy Management / SaaS",
    filters: ["All", "SaaS", "Business Systems", "Full Stack"],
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
    ],
    description:
      "Helps households, hostels & offices monitor electricity consumption, project monthly bills, detect usage spikes, and receive personalized energy-saving recommendations.",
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
      "43 Pest tests (unit + feature)",
    ],
    role: "Built full-stack solution with domain services (billing, consumption, alerts, recommendations) and React SPA.",
    githubUrl: "https://github.com/KhalidHasan03/Smart-Energy-intelligence",
  },
  {
    slug: "queuecare-smart-queue",
    title: "QueueCare — Smart Queue & Serial Management",
    category: "Healthcare Queue Management",
    filters: ["All", "Business Systems", "Healthcare", "Full Stack"],
    stack: ["Laravel 11", "Blade", "Vite", "MySQL", "Bootstrap", "Tailwind CSS"],
    description:
      "Digital token system for clinics, hospitals & diagnostic centers — registration, counters, live TV display, and operator workflow.",
    features: [
      "Service-based token generation",
      "Counter assignment & operator workflow",
      "Daily serials with atomic locking",
      "Waiting/calling/serving/complete/skip/recall/cancel",
      "Public live display",
      "Receptionist, Operator, Display & Admin roles",
      "RBAC with Super Admin bypass",
      "Reports & history",
    ],
    role: "Designed queue rules, counter state machine, serial numbering, and RBAC.",
    githubUrl: "https://github.com/KhalidHasan03/Smart-queue-management",
  },
  {
    slug: "training-institute-erp-lms",
    title: "Training Institute Management System (LMS + ERP)",
    category: "Education Management",
    filters: ["All", "Management", "Business Systems", "Full Stack"],
    stack: ["Laravel 10", "Filament 3", "PHP 8.1+", "MySQL", "Blade", "Livewire"],
    description:
      "Unified LMS+ERP for training institutes/coaching centers — courses, batches, students, trainers, attendance, exams, payments, certificates.",
    features: [
      "Student & trainer portals",
      "Filament 3 admin panel",
      "Course & batch management",
      "Enrollments",
      "Class sessions & attendance",
      "Learning materials & assignments",
      "Exams, results & grading",
      "Payments & outstanding tracking",
      "Certificate generation & verification",
      "Announcements",
    ],
    role: "Implemented full institute workflow with Filament admin and role-based portals.",
    githubUrl: "https://github.com/KhalidHasan03/training-institute",
  },
  {
    slug: "inventory-pro-pos",
    title: "Inventory Pro — Inventory & POS System",
    category: "Retail POS & Inventory",
    filters: ["All", "Business Systems", "eCommerce", "Full Stack"],
    stack: [
      "Laravel 10",
      "Tailwind CSS",
      "Alpine.js",
      "Chart.js",
      "MySQL",
      "Laravel Jetstream",
    ],
    description:
      "All-in-one POS + inventory for retail/wholesale — products, sales, expenses, salaries, reports, VAT, low stock alerts.",
    features: [
      "AJAX POS cart & product search",
      "Auto VAT calculation",
      "Invoices & due payment tracking",
      "Product/category/supplier management",
      "Customer & employee management",
      "Expense & salary tracking",
      "Sales/profit reports & Excel export",
      "Low stock alerts",
      "Global search",
      "Dashboard analytics",
    ],
    role: "Built POS, inventory, payroll & reporting flows.",
    githubUrl: "https://github.com/KhalidHasan03/inventory_management_system",
  },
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
  {
    slug: "smart-energy",
    title: "Smart Energy Intelligence",
    category: "Energy Management",
    filters: ["Business Systems", "SaaS", "Full Stack"],
    stack: [
      "Laravel 11",
      "React 19",
      "TypeScript",
      "MySQL 8",
      "Sanctum",
      "TanStack Query",
      "Zustand",
      "Recharts",
      "Tailwind CSS",
      "Pest",
    ],
    description:
      "Production-ready energy monitoring platform that helps households, hostels and offices track electricity consumption, estimate bills and receive personalized energy-saving recommendations.",
    problem:
      "Households and small offices had no structured way to monitor electricity usage, predict monthly bills or identify high-consumption patterns, leading to wasted energy and unexpected costs.",
    solution:
      "A full-stack platform with appliance-level kWh tracking, versioned tariff resolution, daily and monthly consumption dashboards, projected bill estimation, meter reading overrides, alert rules for high usage and a rule-based recommendation engine for energy savings.",
    architecture:
      "Laravel 11 API backend with domain-driven services (Billing, Consumption, Alerts, Recommendations), Sanctum token auth and MySQL 8. React 19 + TypeScript SPA with Zustand auth store, TanStack Query data layer and Recharts visualizations. Deployed with Docker Compose.",
    role:
      "Designed the domain-driven backend architecture, built consumption calculation services, alert and recommendation engines, and the React dashboard with typed API integration.",
    challenges:
      "Building a hybrid consumption tracking system that blends appliance-level estimates with real meter readings, and designing a pluggable recommendation engine that stays extensible for future ML prediction integration.",
    features: [
      "Appliance Management",
      "Consumption Tracking",
      "Bill Projection",
      "Meter Readings",
      "Tariff Versioning",
      "Dashboard Analytics",
      "Alert Engine",
      "Recommendation Engine",
      "Admin Panel",
      "Docker Deployment",
    ],
    stats: [
      { label: "Automated tests passing", value: "43" },
      { label: "API endpoints", value: "38+" },
    ],
    highlight: [
      "Domain-Driven Design",
      "Hybrid Consumption Tracking",
      "Pluggable Alert Rules",
      "Docker Deployment",
    ],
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
    role:
      "Built the menu management system, order processing flow and admin panel with site settings and banner management.",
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
  },
  {
    slug: "ai-desktop-assistant",
    title: "AI Desktop Assistant",
    category: "AI Automation",
    filters: ["AI", "Full Stack"],
    stack: ["Laravel", "PHP", "AI Integration", "Voice Processing"],
    description:
      "Desktop-based AI assistant with voice interaction, natural language processing and automated task execution for productivity and workflow management.",
    problem:
      "Repetitive desktop tasks and information lookup required manual effort, context switching between applications and lacked a unified interface for voice-driven interaction.",
    solution:
      "An AI-powered desktop assistant that processes voice commands, understands natural language intent, executes tasks like web searches, file operations and reminders, and provides conversational responses.",
    architecture:
      "Laravel backend orchestrating AI and voice processing services, with a desktop interface for real-time interaction and task management.",
    role:
      "Built the AI intent processing pipeline, voice command handling and task execution engine.",
    challenges:
      "Achieving reliable voice recognition accuracy and mapping natural language intent to concrete system actions while maintaining responsive real-time interaction.",
    features: [
      "Voice Commands",
      "Natural Language Processing",
      "Task Automation",
      "Web Search",
      "File Operations",
      "Reminders",
      "Conversational AI",
      "Intent Recognition",
    ],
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
    role:
      "Designed the multi-role authentication system, vendor management module and order processing pipeline.",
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
  },
  {
    slug: "java-chat",
    title: "Java Client-Server Chat",
    category: "Real-Time Communication",
    filters: ["Full Stack"],
    stack: ["Java", "Socket Programming", "Multithreading"],
    description:
      "Console-based real-time chat application using Java socket programming with multi-client support, message broadcasting and server-managed user sessions.",
    problem:
      "Real-time text communication between multiple users requires handling concurrent connections, message routing and session management without a centralized chat service.",
    solution:
      "A client-server chat system where the server manages user connections, broadcasts messages to all connected clients and handles new user registration, with console-based input/output for both client and server interfaces.",
    architecture:
      "Java socket-based client-server architecture with multithreaded server handling concurrent client connections, message broadcasting and user session management.",
    role:
      "Built the server-side connection handling, message broadcasting logic and client communication protocol.",
    challenges:
      "Managing concurrent socket connections safely with multithreading and ensuring message delivery consistency across all connected clients.",
    features: [
      "Multi-Client Support",
      "Real-Time Messaging",
      "Message Broadcasting",
      "User Session Management",
      "Server Console",
      "Client Console",
      "Connection Handling",
      "Concurrent Processing",
    ],
  },
];
