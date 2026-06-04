export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export const SECTIONS = {
  hero: "hero",
  about: "about",
  expertise: "expertise",
  journey: "journey",
  work: "work",
  stack: "stack",
  skills: "skills",
  interests: "interests",
  contact: "contact",
} as const;

/** z-index scale — keep stacking contexts predictable. */
export const Z = {
  base: 0,
  raised: 10,
  sticky: 20,
  nav: 40,
  overlay: 60,
  cursor: 80,
  loader: 100,
} as const;
