export interface Service {
  title: string;
  description: string;
  bestFor: string;
  deliverables: string[];
}

export const servicesIntro = {
  eyebrow: "Services",
  title: "What I Build",
  description:
    "Laravel and React full-stack development for business applications, SaaS platforms, REST APIs and dashboards — built with backend engineering discipline.",
} as const;

export const services: Service[] = [
  {
    title: "Laravel Development",
    description:
      "Build robust, scalable Laravel applications from custom modules to full-featured platforms, with clean architecture and automated tests.",
    bestFor: "Business systems, SaaS products & admin panels",
    deliverables: [
      "Custom Laravel application development",
      "Filament & Livewire admin interfaces",
      "Sanctum authentication & RBAC",
      "Database schema design and optimization",
      "Queues, scheduled jobs & notifications",
      "Testing with PHPUnit and Pest",
    ],
  },
  {
    title: "REST API Development",
    description:
      "Design and build versioned REST APIs with strong validation, authentication and typed contracts for React and mobile clients.",
    bestFor: "Typed frontends & third-party integrations",
    deliverables: [
      "Versioned RESTful API design and development",
      "Sanctum authentication and authorization",
      "Request validation & typed API contracts",
      "Rate limiting and throttling",
      "Role-based access control",
      "Query and response performance optimization",
    ],
  },
  {
    title: "Dashboard Development",
    description:
      "Create data-rich React and Laravel dashboards that turn operational data into clear metrics, reports and role-based views.",
    bestFor: "Operations, billing & analytics interfaces",
    deliverables: [
      "React 19 + TypeScript admin dashboards",
      "Interactive charts with Recharts & Chart.js",
      "Custom reporting and export views",
      "Role-based dashboard views",
      "Filament admin panels",
      "Data visualization and KPI design",
    ],
  },
  {
    title: "Business Applications",
    description:
      "Develop custom management systems that streamline real operations — inventory, POS, CRM, LMS, healthcare and booking workflows.",
    bestFor: "Teams replacing spreadsheets & manual processes",
    deliverables: [
      "Inventory and point-of-sale systems",
      "Customer relationship management",
      "LMS, training and institute management",
      "Order, invoice and billing management",
      "Payroll, expense and reporting modules",
      "Multi-role portals and workflow automation",
    ],
  },
  {
    title: "AI-Powered Features",
    description:
      "Integrate LLM-assisted workflows with structured outputs, approval gates, redaction and audit trails — keeping engineering decisions in control.",
    bestFor: "AI tutors, agent workflows & intelligent tooling",
    deliverables: [
      "AI tutor & content-generation flows",
      "Tool orchestration with approval gating",
      "Streaming responses (SSE)",
      "Structured notes, quizzes & study plans",
      "Mock-mode fallbacks without API keys",
      "Redaction and audit logging",
    ],
  },
  {
    title: "Bug Fixing & Support",
    description:
      "Debug and improve existing Laravel applications with performance profiling, security hardening and careful refactoring.",
    bestFor: "Existing codebases & production maintenance",
    deliverables: [
      "Legacy code debugging",
      "Performance and query optimization",
      "Security vulnerability fixes",
      "Code refactoring & test coverage",
      "Dependency updates and patches",
      "Technical debt reduction",
    ],
  },
];

export const howIWork = [
  {
    step: "01",
    name: "Discovery",
    text: "Understanding your requirements, goals, and vision for the project.",
  },
  {
    step: "02",
    name: "Planning",
    text: "Architecture design, technology decisions, and timeline estimation.",
  },
  {
    step: "03",
    name: "Development",
    text: "Iterative development with regular updates and feedback loops.",
  },
  {
    step: "04",
    name: "Delivery",
    text: "Thorough testing, deployment, and ongoing support.",
  },
] as const;

export const faqs = [
  {
    q: "What is your typical project timeline?",
    a: "It depends on scope — a focused API or dashboard ships faster than a full management system. After discovery I share a realistic estimate with milestones, then work iteratively with regular updates.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes. I offer bug fixing, security updates, performance monitoring and ongoing maintenance so your application stays secure and performant after launch.",
  },
  {
    q: "How do you handle project communication?",
    a: "With regular updates, demos of working software and fast responses. You'll always know what is done, what is next, and when to expect it.",
  },
  {
    q: "Can you work with existing codebases?",
    a: "Yes. I start by auditing the existing code, then debug, refactor and extend it carefully — reducing technical debt instead of adding to it.",
  },
  {
    q: "What is your pricing model?",
    a: "Every project is scoped individually based on requirements and complexity. Share your goals and I'll put together a clear, honest quote — no hidden costs.",
  },
] as const;

export const industries = [
  "Education & Training",
  "Healthcare",
  "Retail",
  "Food & Restaurant",
  "Real Estate",
  "Service Businesses",
  "Startups / SaaS",
] as const;
