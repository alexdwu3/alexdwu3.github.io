import rawLifts from "@/data/lifts.json";
import {
  type Family,
  FAMILIES,
  FAMILY_NAME,
  type TopSet,
  bestTops,
  liftSetCounts,
  liftWeeks,
  sessionTops,
  topSetLabel,
} from "@/lib/lift-model";
import type { LiftSession } from "@/lib/workout-format";

export const lifts = rawLifts as LiftSession[];
export const setCounts = liftSetCounts(lifts);
export const tops = sessionTops(lifts);
export const bests = FAMILIES.flatMap((family) =>
  bestTops(tops[family]).map((row) => ({ family, familyName: FAMILY_NAME[family], ...row })),
);
export const liftWeekCounts = liftWeeks(lifts);

export function topsFor(family: Family): TopSet[] {
  return tops[family];
}

export { topSetLabel };
