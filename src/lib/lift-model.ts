import {
  DATA_END,
  type LiftSession,
  type LiftSet,
  formatFullDate,
  formatMonthDay,
  isoFromUtc,
  mondayOf,
  utc,
} from "@/lib/workout-format";

export const FAMILIES = ["deadlift", "bench", "pullup", "ohp", "squat", "row"] as const;
export type Family = (typeof FAMILIES)[number];

export const FAMILY_NAME: Record<Family, string> = {
  squat: "Squat",
  bench: "Bench and incline press",
  deadlift: "Deadlift (trap bar)",
  pullup: "Pull-up",
  ohp: "Overhead press (DB)",
  row: "Row (seated cable)",
};

const VARIANT: Record<string, { family: Family; label: string }> = {
  "Assisted Pistol Squats": { family: "squat", label: "Assisted pistol squat" },
  "Squat (Bodyweight)": { family: "squat", label: "Bodyweight squat" },
  "Squat (Barbell)": { family: "squat", label: "Barbell squat" },
  "Bulgarian Split Squat": { family: "squat", label: "Bulgarian split squat" },
  "Bulgarian Split Squat (Barbell)": { family: "squat", label: "Bulgarian split squat" },
  "Jump Squat": { family: "squat", label: "Jump squat" },
  "Landmine Squat and Press": { family: "squat", label: "Landmine squat and press" },
  "Incline Bench Press (Dumbbell)": { family: "bench", label: "Incline DB press" },
  "Bench Press (Barbell)": { family: "bench", label: "Barbell bench" },
  "Incline Bench Press (Smith Machine)": { family: "bench", label: "Smith incline press" },
  "Deadlift (Trap bar)": { family: "deadlift", label: "Trap bar deadlift" },
  "Pull Up": { family: "pullup", label: "Pull-up" },
  "Pull Up (Weighted)": { family: "pullup", label: "Weighted pull-up" },
  "Chin Up": { family: "pullup", label: "Chin-up" },
  "Shoulder Press (Dumbbell)": { family: "ohp", label: "DB shoulder press" },
  "Seated Cable Row - V Grip (Cable)": { family: "row", label: "Seated cable row" },
};

export type TopSet = {
  date: string;
  variant: string;
  weight: number;
  reps: number | null;
  failure: boolean;
  sessionId: string;
};

const working = (set: LiftSet) => set.type === "normal" || set.type === "failure";

export function sessionTops(lifts: LiftSession[]): Record<Family, TopSet[]> {
  const out: Record<Family, TopSet[]> = {
    squat: [],
    bench: [],
    deadlift: [],
    pullup: [],
    ohp: [],
    row: [],
  };
  for (const session of lifts) {
    const per = new Map<string, { family: Family; sets: LiftSet[] }>();
    for (const exercise of session.exercises) {
      const variant = VARIANT[exercise.name];
      if (!variant) continue;
      const current = per.get(variant.label) ?? { family: variant.family, sets: [] };
      current.sets.push(...exercise.sets.filter(working));
      per.set(variant.label, current);
    }
    for (const [label, variant] of per) {
      if (variant.sets.length === 0) continue;
      const weighted = variant.sets.filter((set) => set.w !== null && set.w > 0);
      if (weighted.length > 0) {
        let best = weighted[0];
        for (const set of weighted) {
          const betterWeight = (set.w ?? 0) > (best.w ?? 0);
          const sameWeightMoreReps = set.w === best.w && (set.reps ?? 0) > (best.reps ?? 0);
          if (betterWeight || sameWeightMoreReps) best = set;
        }
        out[variant.family].push({
          date: session.date,
          variant: label,
          weight: best.w ?? 0,
          reps: best.reps,
          failure: best.type === "failure",
          sessionId: session.id,
        });
      } else {
        let reps: number | null = null;
        let failure = false;
        for (const set of variant.sets) {
          if (set.reps !== null && (reps === null || set.reps > reps)) {
            reps = set.reps;
            failure = set.type === "failure";
          }
        }
        out[variant.family].push({
          date: session.date,
          variant: label,
          weight: 0,
          reps,
          failure,
          sessionId: session.id,
        });
      }
    }
  }
  return out;
}

export function bestTops(rows: TopSet[]) {
  const byVariant = new Map<string, TopSet[]>();
  for (const row of rows) {
    const list = byVariant.get(row.variant) ?? [];
    list.push(row);
    byVariant.set(row.variant, list);
  }
  return [...byVariant.entries()]
    .map(([variant, list]) => {
      let best = list[0];
      for (const row of list) {
        const betterWeight = row.weight > best.weight;
        const sameWeightMoreReps = row.weight === best.weight && (row.reps ?? -1) > (best.reps ?? -1);
        if (betterWeight || sameWeightMoreReps) best = row;
      }
      const ties = list.filter((row) => row.weight === best.weight && row.reps === best.reps);
      return { variant, best, ties };
    })
    .sort((a, b) => b.best.weight - a.best.weight || (b.best.reps ?? 0) - (a.best.reps ?? 0));
}

export function topSetLabel(row: Pick<TopSet, "weight" | "reps" | "failure">) {
  const base = row.weight > 0 ? `${row.weight} lb${row.reps !== null ? ` × ${row.reps}` : ""}` : `BW${row.reps !== null ? ` × ${row.reps}` : ""}`;
  return row.failure ? `${base} (failure)` : base;
}

export function tieDates(best: TopSet, ties: TopSet[]) {
  const rest = ties.filter((row) => row.date !== best.date).map((row) => formatMonthDay(row.date));
  const lead = formatFullDate(best.date);
  return rest.length ? `${lead} (also ${rest.join(", ")})` : lead;
}

export function liftSetCounts(lifts: LiftSession[]) {
  const counts = { sessions: lifts.length, exercises: 0, sets: 0, normal: 0, warmup: 0, failure: 0, drop: 0 };
  for (const session of lifts) {
    counts.exercises += session.exercises.length;
    for (const exercise of session.exercises) {
      for (const set of exercise.sets) {
        counts.sets += 1;
        counts[set.type] += 1;
      }
    }
  }
  return counts;
}

export function liftWeeks(lifts: LiftSession[]) {
  const out: { start: string; label: string; count: number }[] = [];
  let cursor = utc("2025-12-29");
  const end = utc(mondayOf(DATA_END));
  const index = new Map<string, number>();
  while (cursor <= end) {
    const start = isoFromUtc(cursor);
    index.set(start, out.length);
    out.push({ start, label: "", count: 0 });
    cursor += 7 * 86400000;
  }
  for (const session of lifts) {
    const slot = index.get(mondayOf(session.date));
    if (slot !== undefined) out[slot].count += 1;
  }
  return out.map((week, i) => ({
    ...week,
    label: i === 0 ? "Jan 1" : i % 4 === 0 || (i === out.length - 1 && i % 4 >= 3) ? formatMonthDay(week.start) : "",
  }));
}

export function monthlyLifts(lifts: LiftSession[]) {
  const sessions = Array.from({ length: 12 }, () => 0);
  const hours = Array.from({ length: 12 }, () => 0);
  for (const session of lifts) {
    const month = Number(session.date.slice(5, 7)) - 1;
    sessions[month] += 1;
    hours[month] += session.min / 60;
  }
  return { sessions, hours };
}
