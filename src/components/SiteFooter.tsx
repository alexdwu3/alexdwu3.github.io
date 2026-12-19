import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Contact</p>
          <p className="mt-3 text-xl tracking-tight text-ink sm:text-2xl">
            Open to senior product and design-engineering roles in NYC or remote.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm text-canvas transition-colors duration-200 hover:bg-white"
            >
              Email
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-ink transition-colors duration-200 hover:border-low hover:bg-panel"
            >
              Resume
            </a>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.14em] uppercase">
          <li>
            <a className="text-muted hover:text-ink" href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a className="text-muted hover:text-ink" href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
