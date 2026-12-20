export const experience = [
  {
    org: "AT&T",
    place: "Atlanta, GA",
    roles: [
      {
        title: "Senior Software Engineer",
        dates: "Jan 2024 – Present",
        bullets: [
          "Leading a team of 5 on the design and development of a release-management portal—the central hub for software governance (SLSA, JFrog, etc.).",
          "Lead a team of 5 engineers: running 1:1s, giving performance feedback, and setting priorities.",
          "Designed and launched a release-management portal that streamlined production deployments and enforced software policies, keeping a consistent approach across the enterprise.",
          "Turned build, security scanning, and artifact publishing into templated self-service onboarding through GitHub Actions and Backstage, bringing 50% of AT&T apps onto one standardized developer experience.",
          "Led the first internal adoption of a new CI/CD platform, developing product enhancements and providing feedback that shaped its broader rollout.",
          "Earned two AT&T Connection Awards for contributions to developer tooling and platform modernization.",
        ],
      },
      {
        title: "Software Engineer",
        dates: "Jul 2023 – Jan 2024",
        bullets: [
          "Built an Angular metadata-scanning interface that surfaced artifact-policy violations and code-quality metrics, supporting organization-wide software governance.",
        ],
      },
      {
        title: "Software Engineering Intern",
        dates: "Jun 2022 – Aug 2022",
        bullets: [
          "Built core functionality for a hiring analytics tool, improving hiring-manager UX with React and Spring.",
          "Led design and UX and filed a patent for an ML-based Wi-Fi optimization product that placed 2nd of 27 teams in the intern innovation challenge.",
        ],
      },
    ],
  },
  {
    org: "Tapioca",
    place: "Atlanta, GA",
    roles: [
      {
        title: "Software Engineering Intern",
        dates: "May 2021 – Aug 2021",
        bullets: [
          "Built and shipped analytics dashboards that tracked key operational metrics for a tech hiring startup, helping grow monthly revenue from $0 to $11K over 3 months.",
        ],
      },
    ],
  },
] as const;

export const education = [
  {
    school: "University of Wisconsin–Madison",
    detail: "BS in Computer Sciences, Letters & Sciences Honors Program",
    dates: "Dec 2022",
  },
] as const;

export const skillGroups = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"] },
  { label: "Frontend and design", items: ["React", "Angular", "Figma", "Adobe Creative Cloud"] },
  { label: "Backend and data", items: ["Spring", "PostgreSQL", "MySQL", "Snowflake"] },
  { label: "Platform and cloud", items: ["GitHub Actions", "Backstage", "Kubernetes", "GitOps", "Azure"] },
] as const;

export const portalCaseStudy = {
  eyebrow: "Current work project",
  title: "Release-management portal",
  problem:
    "Enterprise software governance and release compliance were hard to read and slow to act on when the work lived in fragmented spreadsheets and tickets.",
  decisions:
    "A unified portal architecture, clear workflow states, opinionated guardrails for SLSA, JFrog, and governance checks, and high-craft frontend execution.",
  outcome: "Improved developer experience and centralized governance across release workflows.",
} as const;

export const caseStudies = [
  {
    href: "/work/dj-crate",
    eyebrow: "01 — Pipeline",
    title: "DJ Crate Pipeline",
    problem: "How I turn Spotify discovery into Rekordbox crates, so I can practice instead of prepping a library by hand.",
    skills: ["Data pipeline", "Workflow design", "Product judgment"],
  },
  {
    href: "/work/applied-ai-dashboards",
    eyebrow: "02 — Applied AI",
    title: "Applied AI Workflows & Custom Personal Dashboards",
    problem: "Rules, approval gates, and purpose-built views I designed on top of Grok Bot, including a live 2026 training log.",
    skills: ["Product systems", "Agent workflows", "Dashboard UX"],
  },
] as const;
