/**
 * Locale-independent facts about the site and its owner.
 * Translatable copy lives in src/content/<locale>.ts.
 */
export const SITE = {
  name: "Mohammed Alsayani",
  initials: "MA",
  origin: "https://mohammedalsayani.github.io",
  /** Canonical URL, including the GitHub Pages base path. */
  url: "https://mohammedalsayani.github.io/portfolio",
  email: "mo7ammedalsayani@gmail.com",
  social: {
    github: "https://github.com/MohammedAlsayani",
    linkedin: "https://www.linkedin.com/in/mohammed-alsayani",
  },
  template: {
    author: "Dillion Verma",
    url: "https://github.com/magicuidesign/portfolio",
    license: "MIT",
  },
} as const;
