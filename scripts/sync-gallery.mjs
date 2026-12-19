#!/usr/bin/env node
/**
 * Sync the public photo gallery from Alex's iCloud Shared Album.
 *
 * Downloads originals (or JPEG derivatives), writes metadata-stripped WebP files
 * into public/gallery/, and updates src/data/gallery.json. On any fetch or
 * processing failure the existing gallery is left untouched.
 */

import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import convert from "heic-convert";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const GALLERY_DIR = path.join(ROOT, "public", "gallery");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "gallery.json");
const ALBUM_SHORT_GUID = process.env.ALBUM_SHORT_GUID || "01caDfzLuObUG96it8R_snsvg";

const RESOLVE_URL =
  "https://ckdatabasews.icloud.com/database/1/com.apple.photos.cloud/production/public/records/resolve?remapEnums=true";
const MAX_EDGE = 2000;
const WEBP_QUALITY = 84;
const MAX_ZONE_PAGES = 50;
const REQUEST_HEADERS = {
  "Content-Type": "text/plain",
  Origin: "https://www.icloud.com",
  Referer: "https://www.icloud.com/",
  "User-Agent": "alexdwu3-gallery-sync/1.0",
};

function fail(message) {
  console.error(`sync-gallery: ${message}`);
  console.error("sync-gallery: existing public/gallery and src/data/gallery.json were left unchanged");
  process.exit(1);
}

function fieldValue(fields, key) {
  return fields?.[key]?.value;
}

function decodeCloudKitString(field) {
  if (!field || field.value == null) return null;
  const raw = field.value;
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (field.type === "ENCRYPTED_BYTES" || field.type === "BYTES") {
    try {
      const decoded = Buffer.from(trimmed, "base64").toString("utf8").trim();
      return decoded || null;
    } catch {
      return trimmed;
    }
  }
  return trimmed;
}

function isVideoType(itemType) {
  const value = String(itemType || "").toLowerCase();
  return value.includes("movie") || value.includes("video") || value.includes("quicktime");
}

function isHeicBuffer(buffer, fileType) {
  if (fileType && /hei[cf]|heif/i.test(String(fileType))) return true;
  if (buffer.length >= 12 && buffer.toString("ascii", 4, 8) === "ftyp") {
    const brand = buffer.toString("ascii", 8, 12).toLowerCase();
    return ["heic", "heif", "heix", "mif1", "msf1", "heim", "heis"].includes(brand);
  }
  return false;
}

function resourceUrl(fields, key, filename) {
  const resource = fieldValue(fields, key);
  const downloadURL = resource?.downloadURL;
  if (!downloadURL || typeof downloadURL !== "string") return null;
  return downloadURL.replaceAll("${f}", encodeURIComponent(filename));
}

function localDate(timestampMs, offsetSeconds) {
  if (typeof timestampMs !== "number" || !Number.isFinite(timestampMs)) return null;
  const offset = typeof offsetSeconds === "number" && Number.isFinite(offsetSeconds) ? offsetSeconds : 0;
  const shifted = new Date(timestampMs + offset * 1000);
  const year = shifted.getUTCFullYear();
  const month = String(shifted.getUTCMonth() + 1).padStart(2, "0");
  const day = String(shifted.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function safeId(recordName) {
  return String(recordName).replace(/[^A-Za-z0-9._-]+/g, "-");
}

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: REQUEST_HEADERS,
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${new URL(url).host}`);
  }
  return response.json();
}

async function downloadBuffer(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": REQUEST_HEADERS["User-Agent"] },
  });
  if (!response.ok) {
    throw new Error(`download failed with HTTP ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function resolveAlbum() {
  const payload = await postJson(RESOLVE_URL, { shortGUIDs: [{ value: ALBUM_SHORT_GUID }] });
  const result = payload?.results?.[0];
  if (!result) throw new Error("album resolve returned no results");
  if (result.reason || result.serverErrorCode) {
    throw new Error(`album resolve failed: ${result.reason || result.serverErrorCode}`);
  }

  const zoneID = result.zoneID;
  const access = result.anonymousPublicAccess;
  if (!zoneID?.zoneName) throw new Error("album resolve did not return a zoneID");
  if (!access?.token || !access?.databasePartition) {
    throw new Error("anonymous public access is unavailable for this album");
  }

  const shareFields = result.share?.fields;
  if (!shareFields || typeof shareFields !== "object") {
    throw new Error("album resolve did not return share fields");
  }

  let partition = String(access.databasePartition).replace(/\/$/, "");
  if (!/^https?:\/\//i.test(partition)) partition = `https://${partition}`;

  return { zoneID, token: access.token, partition };
}

async function fetchZoneRecords(partition, token, zoneID) {
  const records = [];
  let syncToken;
  for (let page = 0; page < MAX_ZONE_PAGES; page += 1) {
    const zoneRequest = { zoneID };
    if (syncToken) zoneRequest.syncToken = syncToken;
    const url =
      `${partition}/database/1/com.apple.photos.cloud/production/shared/changes/zone` +
      `?remapEnums=true&publicAccessAuthToken=${encodeURIComponent(token)}`;
    const payload = await postJson(url, { zones: [zoneRequest] });
    const zone = payload?.zones?.[0];
    if (!zone) throw new Error("zone changes returned no zone payload");
    if (zone.reason || zone.serverErrorCode) {
      throw new Error(`zone fetch failed: ${zone.reason || zone.serverErrorCode}`);
    }
    records.push(...(zone.records || []));
    if (!zone.moreComing) return records;
    if (!zone.syncToken) throw new Error("zone changes indicated moreComing without a syncToken");
    syncToken = zone.syncToken;
  }
  throw new Error(`zone fetch exceeded ${MAX_ZONE_PAGES} pages`);
}

function collectPhotos(records) {
  const masters = new Map();
  const assets = [];
  const posts = new Map();
  const commentsByAsset = new Map();

  for (const record of records) {
    if (!record || record.deleted) continue;
    const type = record.recordType;
    if (type === "CPLMaster") masters.set(record.recordName, record);
    else if (type === "CPLAsset") assets.push(record);
    else if (type === "CPLPost") posts.set(record.recordName, record);
    else if (type === "CPLTextComment" || type === "CPLComment") {
      const fields = record.fields || {};
      const assetRef =
        fieldValue(fields, "assetRef")?.recordName ||
        fieldValue(fields, "asset")?.recordName ||
        fieldValue(fields, "parentRef")?.recordName;
      const text =
        decodeCloudKitString(fields.commentText) ||
        decodeCloudKitString(fields.text) ||
        decodeCloudKitString(fields.caption) ||
        decodeCloudKitString(fields.comment);
      if (assetRef && text) {
        const list = commentsByAsset.get(assetRef) || [];
        list.push(text);
        commentsByAsset.set(assetRef, list);
      }
    }
  }

  const photos = [];
  for (const asset of assets) {
    const fields = asset.fields || {};
    if (fieldValue(fields, "isHidden")) continue;
    const masterName = fieldValue(fields, "masterRef")?.recordName;
    const master = masterName ? masters.get(masterName) : null;
    if (!master || master.deleted) continue;
    const masterFields = master.fields || {};
    if (isVideoType(fieldValue(masterFields, "itemType")) || isVideoType(fieldValue(masterFields, "resOriginalFileType"))) {
      continue;
    }

    const post = posts.get(fieldValue(fields, "assetBatchId"));
    const captionParts = [];
    const postCaption = decodeCloudKitString(post?.fields?.caption);
    const assetCaption = decodeCloudKitString(fields.captionEnc) || decodeCloudKitString(fields.caption);
    if (postCaption) captionParts.push(postCaption);
    else if (assetCaption) captionParts.push(assetCaption);
    for (const comment of commentsByAsset.get(asset.recordName) || []) {
      if (!captionParts.includes(comment)) captionParts.push(comment);
    }

    const timestamp =
      fieldValue(masterFields, "originalCreationDate") ||
      fieldValue(fields, "assetDate") ||
      fieldValue(fields, "addedDate");

    photos.push({
      id: safeId(asset.recordName),
      date: localDate(timestamp, fieldValue(fields, "timeZoneOffset")),
      sortTime: typeof timestamp === "number" ? timestamp : 0,
      caption: captionParts.length ? captionParts.join(" · ") : null,
      masterFields,
    });
  }

  photos.sort((a, b) => b.sortTime - a.sortTime || a.id.localeCompare(b.id));
  return photos;
}

function candidateSources(masterFields) {
  const originalType = fieldValue(masterFields, "resOriginalFileType") || fieldValue(masterFields, "itemType");
  const originalName = /hei[cf]|heif/i.test(String(originalType || "")) ? "photo.heic" : "photo.jpg";
  return [
    { key: "resOriginalRes", type: originalType, filename: originalName },
    { key: "resJPEGFullRes", type: fieldValue(masterFields, "resJPEGFullFileType") || "public.jpeg", filename: "photo.jpg" },
    { key: "resJPEGMedRes", type: fieldValue(masterFields, "resJPEGMedFileType") || "public.jpeg", filename: "photo.jpg" },
    { key: "resJPEGThumbRes", type: fieldValue(masterFields, "resJPEGThumbFileType") || "public.jpeg", filename: "photo.jpg" },
  ]
    .map((candidate) => ({
      ...candidate,
      url: resourceUrl(masterFields, candidate.key, candidate.filename),
    }))
    .filter((candidate) => candidate.url);
}

async function measureSharpness(buffer) {
  const { data, info } = await sharp(buffer).greyscale().raw().toBuffer({ resolveWithObject: true });
  let sum = 0;
  let sumSq = 0;
  let count = 0;
  for (let y = 1; y < info.height - 1; y += 2) {
    for (let x = 1; x < info.width - 1; x += 2) {
      const i = y * info.width + x;
      const lap = Math.abs(4 * data[i] - data[i - 1] - data[i + 1] - data[i - info.width] - data[i + info.width]);
      sum += lap;
      sumSq += lap * lap;
      count += 1;
    }
  }
  if (!count) return 0;
  const mean = sum / count;
  return Number((sumSq / count - mean * mean).toFixed(1));
}

async function decodeToRaster(buffer, fileType) {
  if (isHeicBuffer(buffer, fileType)) {
    try {
      return Buffer.from(await convert({ buffer, format: "JPEG", quality: 1 }));
    } catch (error) {
      try {
        await sharp(buffer, { failOn: "none" }).rotate().toBuffer();
        return buffer;
      } catch {
        throw new Error(`HEIC decode failed: ${error instanceof Error ? error.message : error}`);
      }
    }
  }
  return buffer;
}

async function processPhoto(photo) {
  const sources = candidateSources(photo.masterFields);
  if (!sources.length) throw new Error(`no downloadable image resources for ${photo.id}`);

  const errors = [];
  for (const source of sources) {
    try {
      const downloaded = await downloadBuffer(source.url);
      const raster = await decodeToRaster(downloaded, source.type);
      const oriented = await sharp(raster, { failOn: "none" }).rotate().toBuffer();
      const sourceMeta = await sharp(oriented).metadata();
      if (!sourceMeta.width || !sourceMeta.height) throw new Error("source image is missing dimensions");

      const output = await sharp(oriented)
        .resize({
          width: MAX_EDGE,
          height: MAX_EDGE,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: WEBP_QUALITY, effort: 5 })
        .toBuffer();

      const meta = await sharp(output).metadata();
      if (!meta.width || !meta.height) throw new Error("processed image is missing dimensions");
      if (meta.exif || meta.icc || meta.xmp || meta.iptc) {
        throw new Error("processed image still contains metadata");
      }

      return {
        id: photo.id,
        src: `/gallery/${photo.id}.webp`,
        width: meta.width,
        height: meta.height,
        sourceWidth: sourceMeta.width,
        sourceHeight: sourceMeta.height,
        aspectRatio: Number((meta.width / meta.height).toFixed(4)),
        sharpness: await measureSharpness(output),
        date: photo.date,
        caption: photo.caption,
        buffer: output,
      };
    } catch (error) {
      errors.push(`${source.key}: ${error instanceof Error ? error.message : error}`);
    }
  }

  throw new Error(`unable to process ${photo.id} (${errors.join("; ")})`);
}

async function readExistingManifest() {
  try {
    return JSON.parse(await fs.readFile(MANIFEST_PATH, "utf8"));
  } catch (error) {
    if (error && error.code === "ENOENT") return [];
    throw error;
  }
}

async function writeGallery(processed) {
  await fs.mkdir(GALLERY_DIR, { recursive: true });
  await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });

  const staging = await fs.mkdtemp(path.join(os.tmpdir(), "gallery-sync-"));
  try {
    for (const photo of processed) {
      const staged = path.join(staging, `${photo.id}.webp`);
      await fs.writeFile(staged, photo.buffer);
      const meta = await sharp(staged).metadata();
      if (meta.exif || meta.icc || meta.xmp || meta.iptc) {
        throw new Error(`${photo.id}.webp still contains metadata after processing`);
      }
    }

    for (const photo of processed) {
      await fs.copyFile(path.join(staging, `${photo.id}.webp`), path.join(GALLERY_DIR, `${photo.id}.webp`));
    }

    const keep = new Set(processed.map((photo) => `${photo.id}.webp`));
    const existing = await fs.readdir(GALLERY_DIR).catch(() => []);
    for (const name of existing) {
      if (name.endsWith(".webp") && !keep.has(name)) {
        await fs.unlink(path.join(GALLERY_DIR, name));
      }
    }

    const manifest = processed.map(({ id, src, width, height, sourceWidth, sourceHeight, aspectRatio, sharpness, date, caption }) => ({
      id,
      src,
      width,
      height,
      sourceWidth,
      sourceHeight,
      aspectRatio,
      sharpness,
      date,
      caption,
    }));
    const json = `${JSON.stringify(manifest, null, 2)}\n`;
    const tempManifest = `${MANIFEST_PATH}.tmp`;
    await fs.writeFile(tempManifest, json);
    await fs.rename(tempManifest, MANIFEST_PATH);
    return manifest;
  } finally {
    await fs.rm(staging, { recursive: true, force: true });
  }
}

async function verifyWrittenGallery(manifest) {
  for (const photo of manifest) {
    const file = path.join(GALLERY_DIR, `${photo.id}.webp`);
    const meta = await sharp(file).metadata();
    if (meta.exif || meta.icc || meta.xmp || meta.iptc) {
      throw new Error(`${photo.id}.webp still contains metadata after write`);
    }
    const hash = createHash("sha256").update(await fs.readFile(file)).digest("hex").slice(0, 12);
    console.log(`  ${photo.id}.webp ${meta.width}x${meta.height} sha256:${hash}`);
  }
}

async function main() {
  console.log(`sync-gallery: resolving album ${ALBUM_SHORT_GUID}`);
  await readExistingManifest();

  let album;
  let records;
  try {
    album = await resolveAlbum();
    records = await fetchZoneRecords(album.partition, album.token, album.zoneID);
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }

  const photos = collectPhotos(records);
  console.log(`sync-gallery: found ${photos.length} photo${photos.length === 1 ? "" : "s"} (${records.length} zone records)`);

  const processed = [];
  try {
    for (const photo of photos) {
      processed.push(await processPhoto(photo));
    }
    const manifest = await writeGallery(processed);
    await verifyWrittenGallery(manifest);
    console.log(`sync-gallery: wrote ${manifest.length} photo${manifest.length === 1 ? "" : "s"}`);
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
  }
}

await main();
