import type { ReactNode } from "react";
import { gaps, monthlyRuns, typeTotals, weeks, yearStats } from "@/lib/activity-data";
import { ActivityTable } from "@/components/workouts/ActivityTable";
import { MonthlyMilesChart, WeeklyHoursChart, ZoneBars } from "@/components/workouts/Charts";
import { LiftingPanel } from "@/components/workouts/LiftingPanel";
import { Metrics } from "@/components/workouts/Metrics";
import { YearCalendar } from "@/components/workouts/YearCalendar";
import { formatMonthDay } from "@/lib/workout-format";

function Section({
  id,
  eyebrow,
  title,
  caption,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-12 md:py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-2xl tracking-tight text-ink md:text-3xl">{title}</h2>
      {caption ? <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{caption}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function WorkoutDashboard({ links = {} }: { links?: Record<string, string> }) {
  const longestGaps = gaps.slice(0, 2);
  const emptyWeekCopy = yearStats.emptyWeeks
    .map((date) => (date < "2026-01-01" ? "Jan 1" : formatMonthDay(date)))
    .join(" and ");

  return (
    <div>
      <Section
        id="glance"
        eyebrow="01"
        title="Year at a glance"
        caption={`${yearStats.sessions} workouts across ${yearStats.activeDays} days, Jan 1 – Dec 26, 2026: ${yearStats.cardioSessions} cardio sessions and ${yearStats.liftSessions} strength sessions. Cardio is from a Garmin export, plus one hills run that exists only in the training log. Strength is 60 Hevy sessions.`}
      >
        <Metrics />
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
              <tr>
                {["Type", "Sessions", "Hours", "Distance"].map((column, index) => (
                  <th key={column} scope="col" className={`px-3 py-3 font-normal ${index > 0 ? "text-right" : ""}`}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {typeTotals.map((row) => (
                <tr key={row.cat} className="border-t border-line">
                  <th scope="row" className="px-3 py-3 font-medium text-ink">
                    {row.name}
                  </th>
                  <td className="px-3 py-3 text-right text-muted tabular-nums">{row.sessions}</td>
                  <td className="px-3 py-3 text-right text-muted tabular-nums">{row.hoursLabel}</td>
                  <td className="px-3 py-3 text-right text-muted tabular-nums">{row.distanceLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
          Other, on the charts below, is stair stepper, indoor rowing, cardio, pickleball, walks, and two multisport
          races. Race miles stay on the multisport row. They are not split into run or bike miles. Swim distance stays in
          yards, as recorded. {yearStats.runsWithoutHr} run, {yearStats.stairsWithoutHr} stair session, and{" "}
          {yearStats.racesWithoutHr} race have no average heart rate. {yearStats.liftsWithoutHr} of {yearStats.liftSessions}{" "}
          strength sessions have no heart rate. One 21-second run on Oct 18 was left out of the export as a bad recording.
          Activity titles here are generic, and Strava links are off.
        </p>
      </Section>

      <Section
        id="calendar"
        eyebrow="02"
        title="Daily calendar"
        caption="No workout is recorded Jan 1–6. The first session of 2026 is a lift on Jan 7. May has 7 workouts, 5 of them lifts, and no runs."
      >
        <YearCalendar />
        {longestGaps.length > 0 ? (
          <p className="mt-4 text-sm leading-6 text-muted">
            Longest empty stretches inside the logged range:{" "}
            {longestGaps.map((gap) => `${gap.days} days from ${formatMonthDay(gap.start)}`).join("; ")}.
          </p>
        ) : null}
      </Section>

      <Section
        id="weekly"
        eyebrow="03"
        title="Weekly hours by type"
        caption={`Weeks start Monday, from the week of Jan 1 through the week of Dec 21. ${yearStats.emptyWeeks.length} ${
          yearStats.emptyWeeks.length === 1 ? "week has" : "weeks have"
        } no recorded workout${
          emptyWeekCopy ? `: the week${yearStats.emptyWeeks.length === 1 ? "" : "s"} of ${emptyWeekCopy}` : ""
        }.`}
      >
        <WeeklyHoursChart />
      </Section>

      <Section id="monthly" eyebrow="04" title="Monthly run miles">
        <MonthlyMilesChart />
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
          {yearStats.peakRunMonth.label} is the biggest running month at {yearStats.peakRunMonth.milesLabel} mi. May is{" "}
          {monthlyRuns[4].milesLabel} because none of its {yearStats.mayWorkouts} workouts was a run. December covers Dec
          1–26 only. February includes the hills run.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
              <tr>
                {["Month", "All workouts", "Runs", "Run miles"].map((column, index) => (
                  <th key={column} scope="col" className={`px-3 py-3 font-normal ${index > 0 ? "text-right" : ""}`}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthlyRuns.map((month) => (
                <tr key={month.label} className="border-t border-line">
                  <td className="px-3 py-3 text-ink">{month.label}</td>
                  <td className="px-3 py-3 text-right text-muted tabular-nums">{month.workouts}</td>
                  <td className="px-3 py-3 text-right text-muted tabular-nums">{month.runs}</td>
                  <td className="px-3 py-3 text-right text-muted tabular-nums">{month.milesLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="zones"
        eyebrow="05"
        title="Runs by heart-rate zone"
        caption="Each run is placed by its average heart rate, using the logged run zones. A run with hard reps and easy jogging still counts once, at its average. The hills run has no heart rate and is left out."
      >
        <ZoneBars />
      </Section>

      <Section
        id="activities"
        eyebrow="06"
        title="All activities"
        caption="Cardio and strength together. Filter by type, search by name, and sort by date or duration."
      >
        <ActivityTable links={links} />
      </Section>

      <Section
        id="lifting"
        eyebrow="07"
        title="Lifting"
        caption="Compound-lift progress from the Hevy log. Filters elsewhere on this page change what you see. They do not rewrite the log."
      >
        <LiftingPanel links={links} />
      </Section>

      <p className="border-t border-line py-8 text-sm leading-6 text-meta">
        {weeks.length} weeks are in the hours chart, Monday through Sunday. Place names from activity titles were removed
        before publish. Heart-rate values are included. Strava links stay off unless the site is rebuilt with them enabled.
      </p>
    </div>
  );
}
