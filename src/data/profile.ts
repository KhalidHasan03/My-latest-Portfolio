export const profile = {
  name: "Khalid Hasan Shafi",
  firstName: "Khalid",
  primaryTitle: "Laravel Full-Stack Developer",
  secondaryTitle: "Backend-focused Full-Stack Developer",
  tertiaryTitle: "Laravel & React Developer",
  location: "Bangladesh",
  role: "Laravel Full-Stack Developer · Vendocker",
  statement:
    "I build scalable web applications, REST APIs and business management systems with Laravel, PHP, MySQL and React.",
  positioning:
    "Laravel-focused full-stack developer with a backend engineering mindset, building business applications and SaaS platforms.",
  email: "khalidhasanshafi@gmail.com",
  phone: "+880 1774915189",
  phoneHref: "tel:+8801774915189",
  github: "https://github.com/KhalidHasan03",
  linkedin: "https://www.linkedin.com/in/khalid-hasan-shafi",
  facebook: "https://www.facebook.com/khalidhasan.shafi.77",
  nav: ["Home", "About", "Work", "Stack", "Experience", "Research", "Contact"],
} as const;

export type Profile = typeof profile;
