import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/content/resume";

export const metadata: Metadata = {
  title: "Work",
  description: "Two things I built and use: a DJ crate pipeline, and applied AI dashboards.",
  alternates: { canonical: "/work" },
};

export default function WorkIndexPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Work</p>
      <h1 className="mt-4 text-4xl tracking-tight text-ink">Case studies</h1>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {caseStudies.map((study) => (
          <li key={study.href}>
            <Link href={study.href} className="block rounded-3xl border border-line bg-panel p-6 transition-colors duration-200 hover:border-low">
              <p className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">{study.eyebrow}</p>
              <h2 className="mt-3 text-2xl text-ink">{study.title}</h2>
              <p className="mt-3 text-muted">{study.problem}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
