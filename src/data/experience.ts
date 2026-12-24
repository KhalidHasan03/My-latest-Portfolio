export interface Experience {
  role: string;
  company: string;
  period?: string;
  companyUrl?: string;
  summary?: string;
  focus: string[];
}

export const experiences: Experience[] = [
  {
    role: "Software Development & Product Engineering",
    company: "Vendocker",
    period: "September 2026 – Present",
    companyUrl: "https://www.vendocker.com/bd",
    summary:
      "Coordinate software development and product engineering across the team — from planning and delegation to architecture, code review and full-stack delivery.",
    focus: [
      "Team Coordination",
      "Task Planning & Delegation",
      "Project Planning & Execution",
      "Software Architecture & Technical Decisions",
      "Code Review & Quality Assurance",
      "Full-Stack & Backend Development",
      "REST API Development",
      "Feature Planning & Implementation",
      "Cross-functional Team Collaboration",
      "Development Workflow Management",
    ],
  },
  {
    role: "Laravel Developer Intern",
    company: "Creative Software Bangladesh",
    focus: [
      "Laravel Application Development",
      "Backend Development",
      "REST APIs",
      "Database Operations",
      "Business Logic",
      "Debugging",
      "Feature Development",
      "Existing System Maintenance",
    ],
  },
  {
    role: "Web Developer",
    company: "Ramlit Limited / Ramlit Agency",
    focus: [
      "Business Websites",
      "Custom Web Applications",
      "AI Automation",
      "Digital Solutions",
      "Client-Oriented Software",
    ],
  },
];

export const education = {
  degree: "B.Sc. in Computer Science & Engineering",
  school: "Dhaka International University",
  session: "2024 – Present",
  areas: [
    "Data Structures & Algorithms",
    "AI & Neural Networks",
    "Database Management",
    "Image Processing",
    "OOP",
    "Computer Architecture",
  ],
} as const;

export const research = {
  title: "Smart Energy Management Platform for Bangladesh",
  concept:
    "A software platform for monitoring, analyzing and improving energy consumption through digital tools, data and intelligent automation.",
  stack: ["Laravel", "React", "AI / Intelligent Analytics"],
} as const;
