// TODO: Replace all placeholder values with your real details.
// This single file drives the hero, about, contact, and SEO metadata.

export type RoleItem = {
  label: string;
  company?: string;
  href?: string;
};

export const profile = {
  name: "Zarif Latif",
  // Shown as a rotating set of identities in the hero
  roles: [
    { label: "Founder @", company: "Railo", href: "https://www.railo.dev" },
    { label: "Software Engineer" },
    { label: "AI Researcher" },
  ] as RoleItem[],
  // One-line positioning statement — your "tagline"
  tagline: "I build intelligent systems — from research to production.",
  // 2-3 sentence editorial bio for the About section
  bio: [
    "I’m a software engineer and AI researcher working at the intersection of artificial intelligence, software engineering, and cybersecurity. My research spans machine learning, language models, mechanistic interpretability, adversarially robust security, reinforcement learning, program analysis, and automated program repair. I’m particularly interested in building intelligent systems that are not only capable, but reliable, secure, and explainable.",
    "I’m the founder and technical builder of **Railo**, a GitHub App that fixes security findings in pull requests with deterministic AST-level rewrites, gated by independent checks, and of **LIFE-FORGE**, an open-source harness that red-teams LLM agents. I enjoy taking difficult problems from first principles and turning them into working systems, and I measure my tools against real code and publish the results, including the corrections.",
  ],
  location: "Dhaka, Bangladesh",
  education: "BSc in Computer Science — BRAC University (expected February 2027)",
  email: "zarif.latif.biz@gmail.com",
  availability: "Open to select opportunities",
  // Social / professional links — leave a field empty ("") to hide it
  socials: {
    github: "https://github.com/zariffromlatif",
    linkedin: "https://linkedin.com/in/zariflatif",
    twitter: "https://x.com/zariffromlatif",
    googleScholar: "",
    huggingface: "",
  },
  resumeUrl: "",
} as const;

export type Profile = typeof profile;
