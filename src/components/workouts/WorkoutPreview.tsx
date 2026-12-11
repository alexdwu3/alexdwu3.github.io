import Link from "next/link";
import { yearStats } from "@/lib/activity-data";
import { Metrics } from "@/components/workouts/Metrics";
import { YearCalendar } from "@/components/workouts/YearCalendar";

export function WorkoutPreview() {
  return (
    <div className="flex flex-col gap-8">
      <p className="max-w-3xl text-base leading-7 text-muted">
        {yearStats.sessions} sessions and {yearStats.totalHoursLabel.replace(" h", " hours")} from Jan 1 to Dec 9, 2026,
        including {yearStats.runMilesLabel} of running and {yearStats.liftSessions} strength workouts. Titles are generic.
        The full table, zones, and lift charts are on the workouts page.
      </p>
      <Metrics />
      <YearCalendar />
      <Link
        href="/workouts"
        className="inline-flex min-h-11 w-fit items-center rounded-full bg-ink px-5 text-sm text-canvas transition-colors duration-200 hover:bg-white"
      >
        Open the 2026 breakdown
      </Link>
    </div>
  );
}
