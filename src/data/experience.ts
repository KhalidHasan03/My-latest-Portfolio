export interface Experience {
  role: string;
  company: string;
  focus: string[];
}

export const experiences: Experience[] = [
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
