export interface Service {
  title: string;
  description: string;
  deliverables: string[];
}

export const servicesIntro = {
  eyebrow: "Services",
  title: "What I Build",
  description:
    "Professional development services to help you build and maintain exceptional web applications.",
} as const;

export const services: Service[] = [
  {
    title: "Laravel Development",
    description:
      "Build robust, scalable web applications using Laravel. From custom packages to full-featured platforms, I deliver clean, maintainable, and well-tested code.",
    deliverables: [
      "Custom Laravel application development",
      "Package and module development",
      "API development with Laravel Sanctum",
      "Database schema design and optimization",
      "Queue and job management",
      "Testing with PHPUnit and Pest",
    ],
  },
  {
    title: "REST API Development",
    description:
      "Design and build RESTful APIs that are fast, secure, and well-documented. Focused on clean architecture and optimal performance.",
    deliverables: [
      "RESTful API design and development",
      "API authentication and authorization",
      "API documentation with OpenAPI/Swagger",
      "Rate limiting and throttling",
      "API versioning strategies",
      "Performance optimization",
    ],
  },
  {
    title: "Dashboard Development",
    description:
      "Create data-rich admin dashboards and analytics interfaces that turn complex data into actionable insights.",
    deliverables: [
      "Admin panel development",
      "Real-time data visualization",
      "Interactive charts and graphs",
      "Custom reporting systems",
      "User management interfaces",
      "Role-based dashboard views",
    ],
  },
  {
    title: "Business Applications",
    description:
      "Develop custom business applications that streamline operations, from inventory management to CRM systems.",
    deliverables: [
      "Inventory management systems",
      "Customer relationship management",
      "Order and invoice management",
      "HR and payroll systems",
      "Project management tools",
      "Document management systems",
    ],
  },
  {
    title: "Bug Fixing & Support",
    description:
      "Debug and fix issues in existing Laravel applications. Performance profiling, security audits, and code refactoring.",
    deliverables: [
      "Legacy code debugging",
      "Performance optimization",
      "Security vulnerability fixes",
      "Code refactoring",
      "Database query optimization",
      "Technical debt reduction",
    ],
  },
  {
    title: "Website Maintenance",
    description:
      "Ongoing maintenance and support for Laravel applications to ensure they remain secure, up-to-date, and performant.",
    deliverables: [
      "Regular updates and patches",
      "Security monitoring",
      "Backup management",
      "Performance monitoring",
      "Server maintenance",
      "Emergency support",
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
