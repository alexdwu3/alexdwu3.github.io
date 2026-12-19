import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const cities =
  /alpharetta|brookhaven|chamblee|roswell|smyrna|forsyth|bartow|sevier|tyrone|granada|daytona|miami|pine mountain|cobb county|new york|los angeles/i;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "private") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx?|json|mjs|md)$/.test(entry.name) && entry.name !== "check-privacy.mjs") out.push(full);
  }
  return out;
}

const dataFiles = ["src/data/activities.json", "src/data/lifts.json"].map((file) => path.join(root, file));
const failures = [];
for (const file of dataFiles) {
  const text = fs.readFileSync(file, "utf8");
  if (cities.test(text)) failures.push(`${path.relative(root, file)} contains a place name that should stay off the public site`);
  if (/strava\.com/i.test(text)) failures.push(`${path.relative(root, file)} contains a Strava URL`);
}
for (const file of walk(path.join(root, "src"))) {
  if (!file.endsWith("attach-strava.ts") && !file.endsWith("strava-ids.example.json") && /strava\.com\/activities/i.test(fs.readFileSync(file, "utf8"))) {
    failures.push(`${path.relative(root, file)} contains a Strava activity URL`);
  }
}

const activities = JSON.parse(fs.readFileSync(path.join(root, "src/data/activities.json"), "utf8"));
const lifts = JSON.parse(fs.readFileSync(path.join(root, "src/data/lifts.json"), "utf8"));
if (activities.length !== 272) failures.push(`expected 272 activities, found ${activities.length}`);
if (lifts.length !== 59) failures.push(`expected 59 lifts, found ${lifts.length}`);
const sets = lifts.reduce((sum, session) => sum + session.exercises.reduce((inner, exercise) => inner + exercise.sets.length, 0), 0);
if (sets !== 880) failures.push(`expected 880 sets, found ${sets}`);
const september = activities
  .filter((activity) => activity.cat === "run" && activity.date.startsWith("2026-09"))
  .reduce((sum, activity) => sum + (activity.dist ?? 0), 0);
if (september.toFixed(1) !== "93.1") failures.push(`expected 93.1 September miles, found ${september}`);
if (activities.some((activity) => activity.url) || lifts.some((session) => session.url || session.id?.length > 24 && /^\d+$/.test(session.id))) {
  failures.push("public workout JSON includes a url or a raw Strava id");
}

const galleryPath = path.join(root, "src/data/gallery.json");
if (fs.existsSync(galleryPath)) {
  const galleryText = fs.readFileSync(galleryPath, "utf8");
  const gallery = JSON.parse(galleryText);
  if (!Array.isArray(gallery)) failures.push("gallery.json should be an array of photos");
  if (/icloud\.com|downloadURL|GPS|latitude|longitude|locationEnc/i.test(galleryText)) {
    failures.push("gallery.json includes an iCloud URL, download URL, or location field");
  }
  for (const photo of gallery) {
    const allowed = new Set([
      "aspectRatio",
      "caption",
      "date",
      "height",
      "id",
      "sharpness",
      "sourceHeight",
      "sourceWidth",
      "src",
      "tier",
      "width",
    ]);
    const keys = Object.keys(photo);
    if (keys.some((key) => !allowed.has(key))) {
      failures.push(`gallery.json photo ${photo.id ?? "?"} has unexpected fields`);
    }
    for (const required of ["aspectRatio", "caption", "date", "height", "id", "sourceHeight", "sourceWidth", "src", "width"]) {
      if (!(required in photo)) failures.push(`gallery.json photo ${photo.id ?? "?"} is missing ${required}`);
    }
    if (typeof photo.sourceWidth !== "number" || typeof photo.sourceHeight !== "number") {
      failures.push(`gallery.json photo ${photo.id ?? "?"} is missing source dimensions`);
    }
    if ("sharpness" in photo && typeof photo.sharpness !== "number") {
      failures.push(`gallery.json photo ${photo.id ?? "?"} has an invalid sharpness`);
    }
    if ("tier" in photo && photo.tier !== "featured" && photo.tier !== "standard" && photo.tier !== "compact") {
      failures.push(`gallery.json photo ${photo.id ?? "?"} has an invalid tier`);
    }
    if (typeof photo.src !== "string" || !photo.src.startsWith("/gallery/") || !photo.src.endsWith(".webp")) {
      failures.push(`gallery.json photo ${photo.id ?? "?"} has an unexpected src`);
    }
  }
}

const topTrack = JSON.parse(fs.readFileSync(path.join(root, "src/data/top-track.json"), "utf8"));
const topTrackText = JSON.stringify(topTrack);
if (topTrack.bars?.length !== 360 || topTrack.bands?.length !== 360) {
  failures.push(
    `top-track.json should contain 360 waveform bars and 360 frequency bands, found ${topTrack.bars?.length ?? 0} bars and ${topTrack.bands?.length ?? 0} bands`,
  );
}
if (/previewFile|artworkUrl|\/tmp\//.test(topTrackText)) {
  failures.push("top-track.json includes a preview path, signed url, or artwork url");
}
if ("previewUrl" in topTrack && topTrack.previewUrl !== null) {
  if (typeof topTrack.previewUrl !== "string" || !/^https:\/\//.test(topTrack.previewUrl)) {
    failures.push("top-track.json previewUrl must be null or an https URL");
  } else if (/[?&](hdnea|Signature|X-Amz-Signature|token)=/i.test(topTrack.previewUrl)) {
    failures.push("top-track.json previewUrl looks signed or temporary");
  }
}
if (
  topTrack.track?.title !== "Highway Patrol" ||
  topTrack.track?.artist !== "Yung Lean" ||
  topTrack.track?.scrobbles !== 30 ||
  topTrack.track?.lastfmUrl !== "https://www.last.fm/music/Yung+Lean/_/Highway+Patrol"
) {
  failures.push("top-track.json does not match the fetched Last.fm top track");
}
if (topTrack.bands?.some((band) => typeof band.low !== "number" || typeof band.mid !== "number" || typeof band.high !== "number")) {
  failures.push("top-track.json bands are missing low, mid, or high energy");
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("privacy and workout totals ok");
