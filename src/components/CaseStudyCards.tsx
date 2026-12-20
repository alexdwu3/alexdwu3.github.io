import Link from "next/link";
import { caseStudies, portalCaseStudy } from "@/content/resume";

export function AttCaseStudyCard() {
  return (
    <article id="att" className="scroll-mt-28 rounded-3xl border border-line bg-panel p-6 md:scroll-mt-24 md:p-8">
      <p className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">{portalCaseStudy.eyebrow}</p>
      <h3 className="mt-3 max-w-3xl text-2xl tracking-tight text-ink md:text-3xl">{portalCaseStudy.title}</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">The UX problem</p>
          <p className="mt-2 text-sm leading-6 text-muted md:text-base md:leading-7">{portalCaseStudy.problem}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">Design & engineering</p>
          <p className="mt-2 text-sm leading-6 text-muted md:text-base md:leading-7">{portalCaseStudy.decisions}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">Outcome</p>
          <p className="mt-2 text-sm leading-6 text-muted md:text-base md:leading-7">{portalCaseStudy.outcome}</p>
        </div>
      </div>
    </article>
  );
}

export function CaseStudyCards() {
  return (
    <div className="flex flex-col gap-4">
      <AttCaseStudyCard />

      <ul className="grid gap-4 md:grid-cols-2">
        {caseStudies.map((study) => (
          <li key={study.href}>
            <Link
              href={study.href}
              className="block h-full rounded-3xl border border-line bg-panel p-6 transition-colors duration-200 hover:border-low"
            >
              <p className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">{study.eyebrow}</p>
              <h3 className="mt-3 text-2xl text-ink">{study.title}</h3>
              <p className="mt-3 text-muted">{study.problem}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
