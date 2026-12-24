export type SkillCategory =
  | "Backend"
  | "Frontend"
  | "Database"
  | "Laravel Ecosystem"
  | "Tools"
  | "AI & Automation";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export const skillCategories: ("All" | SkillCategory)[] = [
  "All",
  "Backend",
  "Frontend",
  "Database",
  "Laravel Ecosystem",
  "Tools",
  "AI & Automation",
];

export const skills: Skill[] = [
  { name: "PHP", category: "Backend" },
  { name: "Laravel", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "MVC", category: "Backend" },
  { name: "Eloquent ORM", category: "Backend" },
  { name: "Authentication", category: "Backend" },
  { name: "Authorization", category: "Backend" },
  { name: "Sanctum", category: "Backend" },
  { name: "RBAC", category: "Backend" },
  { name: "API Design", category: "Backend" },
  { name: "Business Logic", category: "Backend" },
  { name: "PHPUnit", category: "Backend" },
  { name: "Pest", category: "Backend" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "Blade", category: "Frontend" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "jQuery", category: "Frontend" },
  { name: "AJAX", category: "Frontend" },
  { name: "MySQL", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Redis", category: "Database" },
  { name: "SQLite", category: "Database" },
  { name: "Migrations", category: "Database" },
  { name: "Relationships", category: "Database" },
  { name: "Query Optimization", category: "Database" },
  { name: "Data Modeling", category: "Database" },
  { name: "Filament", category: "Laravel Ecosystem" },
  { name: "Livewire", category: "Laravel Ecosystem" },
  { name: "Spatie Permission", category: "Laravel Ecosystem" },
  { name: "Laravel Sanctum", category: "Laravel Ecosystem" },
  { name: "Laravel Pulse", category: "Laravel Ecosystem" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "Docker", category: "Tools" },
  { name: "Postman", category: "Tools" },
  { name: "Vite", category: "Tools" },
  { name: "TanStack Query", category: "Tools" },
  { name: "React Hook Form", category: "Tools" },
  { name: "Zod", category: "Tools" },
  { name: "Chart.js", category: "Tools" },
  { name: "Larastan", category: "Tools" },
  { name: "cPanel", category: "Tools" },
  { name: "PDF Generation", category: "Tools" },
  { name: "AI-assisted Development", category: "AI & Automation" },
  { name: "LLM Tool Orchestration", category: "AI & Automation" },
  { name: "Approval Workflows", category: "AI & Automation" },
  { name: "Next.js", category: "Frontend" },
];
