import type { Metadata } from "next";
import { CaseStudyCards } from "@/components/CaseStudyCards";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A redacted AT&T release-management portal case study, plus a DJ crate pipeline and applied AI dashboards.",
  alternates: { canonical: "/work" },
};

export default function WorkIndexPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Work</p>
      <h1 className="mt-4 text-4xl tracking-tight text-ink">Case studies</h1>
      <div className="mt-10">
        <CaseStudyCards />
      </div>
    </div>
  );
}
