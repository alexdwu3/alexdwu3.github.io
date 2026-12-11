import fs from "node:fs";
import path from "node:path";

const SHOW = process.env.NEXT_PUBLIC_SHOW_STRAVA_LINKS === "true";

/**
 * Strava links stay off unless NEXT_PUBLIC_SHOW_STRAVA_LINKS=true and
 * src/data/private/strava-ids.json exists. That file is gitignored.
 * Ids never ship in the client bundle while the flag is off, because this
 * function returns the rows unchanged before it reads anything.
 */
export function attachStrava<T extends { id: string }>(rows: T[]): (T & { url?: string })[] {
  if (!SHOW) return rows;
  const file = path.join(process.cwd(), "src/data/private/strava-ids.json");
  if (!fs.existsSync(file)) return rows;
  const ids = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, string>;
  return rows.map((row) => {
    const id = ids[row.id];
    return id ? { ...row, url: `https://www.strava.com/activities/${id}` } : row;
  });
}
