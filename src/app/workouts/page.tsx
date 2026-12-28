import type { Metadata } from "next";
import { WorkoutDashboard } from "@/components/workouts/WorkoutDashboard";
import { attachStrava } from "@/lib/attach-strava";
import { activities } from "@/lib/activity-data";
import { lifts } from "@/lib/lift-data";

export const metadata: Metadata = {
  title: "2026 workouts",
  description:
    "My 2026 training log from January 1 to December 26: calendar, hours, run miles, heart-rate zones, and lifting progress.",
  alternates: { canonical: "/workouts" },
};

export default function WorkoutsPage() {
  const links: Record<string, string> = {};
  for (const row of [...attachStrava(activities), ...attachStrava(lifts)]) {
    if (row.url) links[row.id] = row.url;
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Training · 2026</p>
      <h1 className="mt-4 max-w-3xl text-4xl tracking-tight text-ink md:text-5xl">2026 workout breakdown</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        Every logged session from January 1 through December 26. Garmin cardio, one hills run, and 60 Hevy strength
        sessions. Built as a dark, filterable view of that log.
      </p>
      <p className="mt-4 mb-6 max-w-2xl text-base leading-7 text-muted">
        I use an agent to structure and track all my workouts. It pulls my Garmin, Strava, and Hevy lifting data to
        build the weekly plan, and dynamically adjusts sessions based on sleep and HRV.
      </p>
      <WorkoutDashboard links={links} />
    </div>
  );
}
