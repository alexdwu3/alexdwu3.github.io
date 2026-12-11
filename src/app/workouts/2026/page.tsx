import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "2026 workouts",
  description: "The 2026 workout breakdown lives on the workouts page.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/workouts" },
};

export default function Workouts2026Redirect() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-24 sm:px-8">
      <meta httpEquiv="refresh" content="0; url=/workouts/" />
      <script
        dangerouslySetInnerHTML={{
          __html: 'location.replace("/workouts/")',
        }}
      />
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Training · 2026</p>
      <h1 className="text-4xl tracking-tight text-ink">2026 workouts</h1>
      <p className="max-w-xl text-muted">
        This address now lives at{" "}
        <Link href="/workouts" className="text-low underline decoration-line underline-offset-4">
          /workouts
        </Link>
        .
      </p>
    </div>
  );
}
