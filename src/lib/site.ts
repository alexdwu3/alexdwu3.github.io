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
  headline: "Product engineer building polished products and AI\u2011native tools.",
  support: "Senior Software Engineer at AT&T. I lead a team of 5 engineers.",
  headlineV2: "In 2026 I learned how to DJ, pushed my fitness further, and centered AI around everything I build.",
  description:
    "I am a product engineer and a Senior Software Engineer at AT&T. This site is the work I actually use: a DJ crate pipeline, applied AI workflows, and a 2026 training dashboard.",
} as const;

const DEFAULT_SITE_URL = "https://alexdwu3.github.io";

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  return DEFAULT_SITE_URL;
}
