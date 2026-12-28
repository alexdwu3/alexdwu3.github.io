import { yearStats } from "@/lib/activity-data";

const items = [
  { value: String(yearStats.sessions), label: "Sessions", detail: `${yearStats.activeDays} active days` },
  { value: yearStats.totalHoursLabel, label: "Hours", detail: "Jan 1 – Dec 26" },
  { value: yearStats.runMilesLabel, label: "Run miles", detail: `${yearStats.runCount} runs` },
  {
    value: yearStats.bikeMilesLabel,
    label: "Bike miles",
    detail: `${yearStats.bikeCount} rides, ${yearStats.indoorBikesWithoutDistance} indoor with no distance`,
  },
  { value: yearStats.swimYardsLabel, label: "Swim distance", detail: `${yearStats.swimCount} swims, in yards` },
  { value: yearStats.liftHoursLabel, label: "Lifting hours", detail: `${yearStats.liftSessions} sessions` },
];

export function Metrics() {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-line bg-canvas px-4 py-4">
          <dt className="font-mono text-[11px] tracking-[0.14em] text-meta uppercase">{item.label}</dt>
          <dd className="mt-2 text-2xl tracking-tight text-ink tabular-nums sm:text-3xl">{item.value}</dd>
          <dd className="mt-1 text-sm leading-5 text-muted">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
