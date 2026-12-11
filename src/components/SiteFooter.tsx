import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Contact</p>
          <p className="mt-3 text-lg text-ink">
            {site.location}
            <span className="text-meta"> · open to {site.openTo}</span>
          </p>
          <a className="mt-2 inline-block text-low underline decoration-line underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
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
          <li>
            <a className="text-muted hover:text-ink" href="/resume.pdf">
              Resume PDF
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
