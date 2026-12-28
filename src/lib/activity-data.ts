import rawActivities from "@/data/activities.json";
import {
  CATS,
  CAT_NAME,
  DATA_END,
  DATA_START,
  GROUPS,
  MONTHS,
  ZONES,
  type Activity,
  type Cat,
  type Group,
  formatHours,
  formatMonthDay,
  groupOf,
  isoFromUtc,
  mondayOf,
  utc,
  zoneIndex,
} from "@/lib/workout-format";

const parsed = rawActivities as Activity[];

export const activities: Activity[] = parsed
  .map((activity, index) => ({ activity, index }))
  .sort((a, b) => {
    if (a.activity.date !== b.activity.date) return a.activity.date < b.activity.date ? -1 : 1;
    if (a.activity.time !== b.activity.time) return a.activity.time < b.activity.time ? -1 : 1;
    return a.index - b.index;
  })
  .map(({ activity }) => activity);

const DAY = 86400000;

export type TypeTotal = {
  cat: Cat;
  name: string;
  sessions: number;
  hoursLabel: string;
  distanceLabel: string;
};

export type MonthRun = {
  label: string;
  miles: number;
  milesLabel: string;
  runs: number;
  workouts: number;
};

export type WeekHours = {
  start: string;
  label: string;
  hours: Record<Group, number>;
  total: number;
};

function emptyGroups(): Record<Group, number> {
  return { run: 0, bike: 0, swim: 0, lift: 0, other: 0 };
}

const byCat = new Map<Cat, { n: number; secs: number; dist: number; distKnown: number; noHr: number }>();
let totalSecs = 0;
let runMiles = 0;
let bikeMiles = 0;
let swimYards = 0;

for (const activity of activities) {
  totalSecs += activity.secs;
  if (activity.cat === "run") runMiles += activity.dist ?? 0;
  if (activity.cat === "bike") bikeMiles += activity.dist ?? 0;
  if (activity.cat === "swim") swimYards += activity.dist ?? 0;
  const current = byCat.get(activity.cat) ?? { n: 0, secs: 0, dist: 0, distKnown: 0, noHr: 0 };
  current.n += 1;
  current.secs += activity.secs;
  if (activity.avg === null) current.noHr += 1;
  if (activity.dist !== null) {
    current.dist += activity.dist;
    current.distKnown += 1;
  }
  byCat.set(activity.cat, current);
}

export const typeTotals: TypeTotal[] = CATS.map((cat) => {
  const value = byCat.get(cat);
  if (!value) return { cat, name: CAT_NAME[cat], sessions: 0, hoursLabel: "0 h", distanceLabel: "—" };
  let distanceLabel = "—";
  if (value.distKnown > 0) {
    distanceLabel =
      cat === "swim" ? `${Math.round(value.dist).toLocaleString("en-US")} yd` : `${value.dist.toFixed(1)} mi`;
  }
  return {
    cat,
    name: CAT_NAME[cat],
    sessions: value.n,
    hoursLabel: formatHours(value.secs),
    distanceLabel,
  };
});

const monthMiles = Array.from({ length: 12 }, () => 0);
const monthRuns = Array.from({ length: 12 }, () => 0);
const monthAll = Array.from({ length: 12 }, () => 0);

for (const activity of activities) {
  const month = Number(activity.date.slice(5, 7)) - 1;
  monthAll[month] += 1;
  if (activity.cat === "run") {
    monthMiles[month] += activity.dist ?? 0;
    monthRuns[month] += 1;
  }
}

export const monthlyRuns: MonthRun[] = MONTHS.map((label, index) => ({
  label: index === 11 ? `${label} 1–26` : label,
  miles: Math.round(monthMiles[index] * 100) / 100,
  milesLabel: monthMiles[index].toFixed(1),
  runs: monthRuns[index],
  workouts: monthAll[index],
}));

const zoneCounts = Array.from({ length: 6 }, () => 0);
const zoneMiles = Array.from({ length: 6 }, () => 0);
for (const activity of activities) {
  if (activity.cat !== "run" || activity.avg === null) continue;
  const zone = zoneIndex(activity.avg);
  zoneCounts[zone] += 1;
  zoneMiles[zone] += activity.dist ?? 0;
}

export const runZones = ZONES.map((label, index) => ({
  label,
  runs: zoneCounts[index],
  milesLabel: zoneMiles[index].toFixed(1),
}));

export const weeks: WeekHours[] = (() => {
  const out: WeekHours[] = [];
  let cursor = utc("2025-12-29");
  const end = utc(mondayOf(DATA_END));
  const index = new Map<string, number>();
  while (cursor <= end) {
    const start = isoFromUtc(cursor);
    index.set(start, out.length);
    out.push({ start, label: "", hours: emptyGroups(), total: 0 });
    cursor += 7 * DAY;
  }
  for (const activity of activities) {
    const slot = index.get(mondayOf(activity.date));
    if (slot === undefined) continue;
    out[slot].hours[groupOf(activity.cat)] += activity.secs / 3600;
  }
  return out.map((week, i) => {
    const total = GROUPS.reduce((sum, group) => sum + week.hours[group], 0);
    const label =
      i === 0 ? "Jan 1" : i % 4 === 0 || (i === out.length - 1 && i % 4 >= 3) ? formatMonthDay(week.start) : "";
    return { ...week, total, label };
  });
})();

const activeDaySet = new Set(activities.map((activity) => activity.date));

export const gaps = (() => {
  const found: { start: string; days: number }[] = [];
  let gapStart: number | null = null;
  let length = 0;
  for (let ms = utc(DATA_START); ms <= utc(DATA_END); ms += DAY) {
    const date = isoFromUtc(ms);
    if (!activeDaySet.has(date)) {
      if (gapStart === null) gapStart = ms;
      length += 1;
    } else if (gapStart !== null) {
      found.push({ start: isoFromUtc(gapStart), days: length });
      gapStart = null;
      length = 0;
    }
  }
  if (gapStart !== null) found.push({ start: isoFromUtc(gapStart), days: length });
  return found.sort((a, b) => b.days - a.days);
})();

const bike = byCat.get("bike");
const indoorBikes = activities.filter((activity) => activity.cat === "bike" && activity.dist === null).length;
const lift = byCat.get("lift");
const run = byCat.get("run");
const stairs = byCat.get("stairs");
const race = byCat.get("race");

export const yearStats = {
  sessions: activities.length,
  activeDays: activeDaySet.size,
  cardioSessions: activities.length - (lift?.n ?? 0),
  liftSessions: lift?.n ?? 0,
  totalHoursLabel: formatHours(totalSecs),
  runMilesLabel: `${runMiles.toFixed(1)} mi`,
  runCount: run?.n ?? 0,
  bikeMilesLabel: `${bikeMiles.toFixed(1)} mi`,
  bikeCount: bike?.n ?? 0,
  indoorBikesWithoutDistance: indoorBikes,
  swimYardsLabel: `${Math.round(swimYards).toLocaleString("en-US")} yd`,
  swimCount: byCat.get("swim")?.n ?? 0,
  liftHoursLabel: formatHours(lift?.secs ?? 0),
  runsWithoutHr: run?.noHr ?? 0,
  stairsWithoutHr: stairs?.noHr ?? 0,
  racesWithoutHr: race?.noHr ?? 0,
  liftsWithoutHr: lift?.noHr ?? 0,
  firstDate: activities[0]?.date ?? DATA_START,
  lastDate: activities[activities.length - 1]?.date ?? DATA_END,
  peakRunMonth: monthlyRuns.reduce((best, month) => (month.miles > best.miles ? month : best), monthlyRuns[0]),
  emptyWeeks: weeks.filter((week) => week.total === 0).map((week) => week.start),
  mayWorkouts: monthAll[4],
  mayLifts: activities.filter((activity) => activity.date.startsWith("2026-05") && activity.cat === "lift").length,
  mayRuns: monthRuns[4],
};

export function activitiesOn(date: string) {
  return activities.filter((activity) => activity.date === date);
}
