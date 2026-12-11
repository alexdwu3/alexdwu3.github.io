import type { Metadata } from "next";
import Link from "next/link";
import { WorkoutDashboard } from "@/components/workouts/WorkoutDashboard";
import { attachStrava } from "@/lib/attach-strava";
import { activities } from "@/lib/activity-data";
import { lifts } from "@/lib/lift-data";

export const metadata: Metadata = {
  title: "Applied AI Workflows & Custom Personal Dashboards",
  description:
    "Domain rules, human approval gates, and custom dashboards Alex Wu designed on top of Grok Bot, including his 2026 workout breakdown.",
  alternates: { canonical: "/work/applied-ai-dashboards" },
};

const contributions = [
  {
    n: "01",
    title: "Domain boundaries and routing",
    detail:
      "Separate specialist areas for training, money, the DJ library, and career, with routing so a request reaches the right one, and one combined daily briefing instead of separate updates.",
  },
  {
    n: "02",
    title: "Approval gates",
    detail:
      "A person stays in the loop. Finance is read-only. Fares are searched and never booked. Email is drafted and never sent. Nothing is bought without an explicit go. Training-plan changes need a quoted OK.",
  },
  {
    n: "03",
    title: "Specs and triage rules",
    detail:
      "Recurring work gets a written spec so the result stays consistent. Job-search filters are NYC and remote only, with a salary floor he set. The dollar floor is not published here.",
  },
  {
    n: "04",
    title: "Loop-driven development",
    detail:
      "Requirements, then design, build, verify, and review, repeated until the result is right. Alex writes the requirements and judges each pass, including pull-request review.",
  },
  {
    n: "05",
    title: "The dashboards themselves",
    detail:
      "What each view shows, how filters and switches work, and what gets flagged. Filters change the view, not the record. Bad rows are listed. Exclusions and sources are written down.",
  },
];

export default function AppliedAiPage() {
  const links: Record<string, string> = {};
  for (const row of [...attachStrava(activities), ...attachStrava(lifts)]) {
    if (row.url) links[row.id] = row.url;
  }

  return (
    <article className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">
        <Link href="/#work" className="hover:text-ink">
          Work
        </Link>
        <span> / 02</span>
      </p>
      <h1 className="mt-6 max-w-3xl text-4xl tracking-tight text-ink md:text-5xl">
        Applied AI Workflows & Custom Personal Dashboards
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        Grok Bot is the platform. Alex designs what runs on it: the boundaries, the gates, and the views.
      </p>

      <aside className="mt-8 max-w-3xl rounded-2xl border border-line bg-panel px-5 py-4 text-base leading-7 text-muted">
        Grok Bot is an AI assistant platform that can run specialist agents, scheduled routines, and interactive Pages.
        Alex did not invent Grok Bot. He configures and directs it.
      </aside>

      <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Problem</h2>
        <p className="max-w-3xl text-base leading-7 text-muted">
          Training, money, DJing, travel, and a job search each lived in a different tool. He wanted one place to ask for
          something and get back a clear, purpose-built view of his own data.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">What he designed</h2>
        <ol className="grid gap-3">
          {contributions.map((item) => (
            <li key={item.n} className="rounded-2xl border border-line bg-panel p-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-meta">{item.n}</p>
              <h3 className="mt-2 text-lg text-ink">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-muted">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">The loop</h2>
        <div>
          <ol className="grid gap-3 sm:grid-cols-4">
            {["Requirements", "Design", "Build", "Verify and review"].map((label, index) => (
              <li key={label} className="rounded-2xl border border-line px-4 py-4">
                <p className="font-mono text-[11px] text-meta">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-2 text-ink">{label}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-3xl text-sm text-meta">Feedback from the view goes back to Alex, who decides whether another pass is needed.</p>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-7 text-muted">
            <p>
              Two builds that went through that loop: the 2026 workout breakdown on this page, and a holiday fare watch.
              The fare watch checks weekly fares out of Atlanta for upcoming company holidays and keeps destinations whose
              historical temperatures average 40–90°F, using Open-Meteo. A holiday switch and a sort sit on the view.
              Destinations that drop out are listed with a reason. It searches. It never books.
            </p>
            <p>
              A spending view keeps dollar amounts masked. It uses a custom donut, a 7-day / 30-day / 90-day /
              year-to-date switch, and an explicit list of exclusions: card payments, transfers, and one-off items. No
              dollar figures are shown on this site.
            </p>
            <p>
              A listening view covers July 2012 through October 8, 2026: 17,481 hours, 349,121 streams, and 11,222
              artists, with an all-time versus last-12-months toggle and an hour-of-day chart. Those play counts are what
              feed the crate pipeline.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Platform vs. decisions</h2>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-normal">
                  Grok Bot provides
                </th>
                <th scope="col" className="px-4 py-3 font-normal">
                  Alex decides
                </th>
              </tr>
            </thead>
            <tbody className="text-muted">
              <tr className="border-t border-line">
                <td className="px-4 py-3">A runtime for agents, routines, and Pages</td>
                <td className="px-4 py-3 text-ink">Which domains exist, and how a request is routed</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-4 py-3">A place to render interactive views</td>
                <td className="px-4 py-3 text-ink">What each view shows, and how filters, switches, and flags behave</td>
              </tr>
              <tr className="border-t border-line">
                <td className="px-4 py-3">Model output on each pass</td>
                <td className="px-4 py-3 text-ink">Whether a pass is good enough, and every approval</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-16 border-t border-line pt-12">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Live breakdown</p>
        <h2 className="mt-3 max-w-3xl text-3xl tracking-tight text-ink">2026 workout history</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
          The same log, restyled for this site. It is also on its own page at{" "}
          <Link href="/workouts" className="text-low underline decoration-line underline-offset-4">
            /workouts
          </Link>
          . Place names are stripped from activity titles. Strava links are omitted.
        </p>
        <WorkoutDashboard links={links} />
      </div>
    </article>
  );
}
