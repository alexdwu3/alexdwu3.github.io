export const site = {
  name: "Alex Wu",
  fullName: "Alexander Wu",
  role: "Senior Software Engineer",
  company: "AT&T",
  email: "alexdwu3@gmail.com",
  github: "https://github.com/alexdwu3",
  githubHandle: "alexdwu3",
  linkedin: "https://www.linkedin.com/in/alexdwu3/",
  auxjack: "https://github.com/alexdwu3/auxjack-the-ripper",
  location: "Atlanta",
  openTo: "NYC and remote",
  headline: "Product engineer building polished products and AI\u2011native tools.",
  support:
    "Senior Software Engineer at AT&T, leading a team of three engineers. Targeting NYC and remote product and design-engineering roles.",
  description:
    "Alex Wu is a product engineer and Senior Software Engineer at AT&T. This site covers polished product work, a DJ crate pipeline, applied AI workflows, and a 2026 training dashboard.",
} as const;

const DEFAULT_SITE_URL = "https://alexdwu3.github.io";

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  return DEFAULT_SITE_URL;
}
