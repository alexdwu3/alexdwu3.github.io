export const CATS = [
  "run",
  "bike",
  "swim",
  "lift",
  "stairs",
  "row",
  "cardio",
  "pickleball",
  "walk",
  "race",
] as const;

export type Cat = (typeof CATS)[number];

export const GROUPS = ["run", "bike", "swim", "lift", "other"] as const;
export type Group = (typeof GROUPS)[number];

export const CAT_NAME: Record<Cat, string> = {
  run: "Run",
  bike: "Bike",
  swim: "Swim",
  lift: "Strength",
  stairs: "Stair stepper",
  row: "Indoor rowing",
  cardio: "Cardio",
  pickleball: "Pickleball",
  walk: "Walk",
  race: "Multisport",
};

export const GROUP_NAME: Record<Group, string> = {
  run: "Run",
  bike: "Bike",
  swim: "Swim",
  lift: "Strength",
  other: "Other",
};

export const GROUP_COLOR: Record<Group, string> = {
  run: "#5b93ff",
  bike: "#f0b429",
  swim: "#3dcec0",
  lift: "#c084fc",
  other: "#a8adb8",
};

export const DATA_START = "2026-01-01";
export const DATA_END = "2026-12-09";

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DOW_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const ZONES = ["Below 124", "Z1 124–150", "Z2 151–168", "Z3 169–178", "Z4 179–188", "Z5 >188"];

export const LEVEL_OPACITY = [0.38, 0.58, 0.8, 1];
export const LEVEL_NAME = ["Under 30 min", "30–60 min", "1–2 h", "2 h or more"];

export type Activity = {
  id: string;
  date: string;
  time: string;
  cat: Cat;
  name: string;
  secs: number;
  dist: number | null;
  avg: number | null;
  max: number | null;
};

export type SetType = "normal" | "warmup" | "failure" | "drop";

export type LiftSet = {
  type: SetType;
  w: number | null;
  reps: number | null;
  dur: number | null;
  dist: string | null;
};

export type LiftExercise = { name: string; sets: LiftSet[] };

export type LiftSession = {
  id: string;
  date: string;
  name: string;
  min: number;
  avg: number | null;
  exercises: LiftExercise[];
};

export function groupOf(cat: Cat): Group {
  if (cat === "run" || cat === "bike" || cat === "swim" || cat === "lift") return cat;
  return "other";
}

export function utc(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function isoFromUtc(ms: number) {
  return new Date(ms).toISOString().slice(0, 10);
}

export function mondayOf(date: string) {
  const ms = utc(date);
  const dow = (new Date(ms).getUTCDay() + 6) % 7;
  return isoFromUtc(ms - dow * 86400000);
}

export function formatMonthDay(date: string) {
  const dt = new Date(utc(date));
  return `${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}`;
}

export function formatFullDate(date: string) {
  const dt = new Date(utc(date));
  return `${DOW[dt.getUTCDay()]}, ${formatMonthDay(date)}`;
}

export function formatLongDate(date: string) {
  const dt = new Date(utc(date));
  return `${DOW_LONG[dt.getUTCDay()]}, ${MONTHS_LONG[dt.getUTCMonth()]} ${dt.getUTCDate()}`;
}

export function formatDuration(secs: number) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

export function formatClock(time: string) {
  if (time === "") return "—";
  const [h, m] = time.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${ap}`;
}

export function formatDistance(cat: Cat, dist: number | null) {
  if (dist === null) return "—";
  if (cat === "swim") return `${dist.toLocaleString("en-US")} yd`;
  return `${dist.toFixed(2)} mi`;
}

export function formatHours(secs: number) {
  const hours = Math.round((secs / 3600) * 10) / 10;
  return `${hours.toLocaleString("en-US")} h`;
}

export function formatOneDecimal(n: number) {
  return (Math.round(n * 10) / 10).toLocaleString("en-US");
}

export function zoneIndex(hr: number) {
  if (hr < 124) return 0;
  if (hr <= 150) return 1;
  if (hr <= 168) return 2;
  if (hr <= 178) return 3;
  if (hr <= 188) return 4;
  return 5;
}

export function levelOf(hours: number) {
  if (hours < 0.5) return 0;
  if (hours < 1) return 1;
  if (hours < 2) return 2;
  return 3;
}

export function formatSet(set: LiftSet) {
  const parts: string[] = [];
  if (set.w !== null && set.w > 0) parts.push(`${set.w} lb`);
  else if (set.w === 0) parts.push("0 lb");
  if (set.reps !== null) parts.push(`${parts.length ? "× " : ""}${set.reps}`);
  if (set.dur !== null) {
    parts.push(set.dur >= 60 && set.dur % 60 === 0 ? `${set.dur / 60} min` : `${set.dur} s`);
  }
  if (set.dist !== null) parts.push(set.dist);
  let out = parts.length ? parts.join(" ") : "—";
  if (set.w === null && set.reps !== null && set.dur === null && set.dist === null) {
    out = `BW × ${set.reps}`;
  }
  if (set.w === 0 && set.reps !== null) out = `0 lb × ${set.reps} (bodyweight)`;
  if (set.type === "warmup") out += " (warm-up)";
  if (set.type === "failure") out += " (failure)";
  if (set.type === "drop") out += " (drop)";
  return out;
}
