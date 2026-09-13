export interface NavItem {
  label: string;
  to: string;
}

export const navItems: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Work", to: "/work" },
  { label: "Stack", to: "/stack" },
  { label: "Services", to: "/services" },
  { label: "Experience", to: "/experience" },
  { label: "Research", to: "/research" },
  { label: "Contact", to: "/contact" },
];
