export const APP_NAME = "Aria Voss";
export const APP_TAGLINE = "Designer & Creative Director";
export const APP_EMAIL = "hello@ariavoss.com";
export const APP_LOCATION = "Berlin, Germany";

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const primaryCTA = {
  label: "View My Work",
  href: "#work",
};

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  accent: string;
}

export interface Skill {
  name: string;
  level: number;
}

export const socialLinks = [
  { label: "Twitter", href: "https://twitter.com", icon: "Twitter" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
  { label: "GitHub", href: "https://github.com", icon: "Github" },
  { label: "Dribbble", href: "https://dribbble.com", icon: "Circle" },
];