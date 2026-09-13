export const profile = {
  name: "Khalid Hasan Shafi",
  firstName: "Khalid",
  primaryTitle: "Laravel Backend Developer",
  secondaryTitle: "Backend-focused Full-Stack Developer",
  tertiaryTitle: "Laravel & React Developer",
  location: "Bangladesh",
  role: "Laravel Developer Intern at Creative Software Bangladesh",
  statement:
    "I build scalable web applications, REST APIs and business management systems with Laravel, PHP, MySQL and React.",
  positioning:
    "Laravel backend specialist who builds real business systems and can handle the full stack when needed.",
  email: "khalidhasanshafi@gmail.com",
  phone: "+880 1774915189",
  phoneHref: "tel:+8801774915189",
  github: "https://github.com/KhalidHasan03",
  linkedin: "https://www.linkedin.com/in/khalid-hasan-shafi",
  facebook: "https://www.facebook.com/khalidhasan.shafi.77",
  nav: ["Home", "About", "Work", "Stack", "Experience", "Research", "Contact"],
} as const;

export type Profile = typeof profile;
