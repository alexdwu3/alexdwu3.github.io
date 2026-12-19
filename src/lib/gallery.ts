import gallery from "@/data/gallery.json";

export type GalleryTier = "featured" | "standard" | "compact";

export type GalleryPhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  sourceWidth: number;
  sourceHeight: number;
  aspectRatio: number;
  date: string | null;
  caption: string | null;
  sharpness?: number;
  tier?: GalleryTier;
};

export const photos = gallery as GalleryPhoto[];

export function formatGalleryDate(date: string | null) {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function sourceMaxEdge(photo: GalleryPhoto) {
  return Math.max(photo.sourceWidth || photo.width, photo.sourceHeight || photo.height);
}

function sourcePixels(photo: GalleryPhoto) {
  return (photo.sourceWidth || photo.width) * (photo.sourceHeight || photo.height);
}

function isPhoneLikePortrait(photo: GalleryPhoto) {
  return photo.aspectRatio >= 0.7 && photo.aspectRatio <= 0.82;
}

/**
 * Compact stills are portrait phone snaps and other lower-prominence frames.
 * Featured tiles are the sharpest, highest-resolution landscape film scans.
 * An optional `tier` on the photo overrides the automatic score.
 */
export function galleryPhotoTier(photo: GalleryPhoto, album: GalleryPhoto[] = photos): GalleryTier {
  if (photo.tier === "featured" || photo.tier === "standard" || photo.tier === "compact") {
    return photo.tier;
  }

  const portrait = photo.aspectRatio < 0.95;
  if (portrait) {
    const featured = album.filter((item) => item.aspectRatio >= 0.95);
    const medianEdge =
      featured
        .map(sourceMaxEdge)
        .sort((a, b) => a - b)[Math.floor(featured.length / 2)] ?? 0;
    const modestSource = sourceMaxEdge(photo) <= Math.max(2200, medianEdge * 1.15);
    if (isPhoneLikePortrait(photo) || modestSource || photo.aspectRatio < 0.85) return "compact";
  }

  const landscape = photo.aspectRatio >= 1;
  const highRes = sourceMaxEdge(photo) >= 1800 && sourcePixels(photo) >= 2_200_000;
  const verySharp = photo.sharpness != null && photo.sharpness >= 180;
  const sharpEnough = photo.sharpness == null ? sourcePixels(photo) >= 2_400_000 : photo.sharpness >= 120;
  if (landscape && (verySharp || (highRes && sharpEnough))) return "featured";
  return "standard";
}

export function galleryTileClass(tier: GalleryTier) {
  if (tier === "compact") return "flex justify-start";
  if (tier === "featured") return "w-full";
  return "w-full";
}

export function galleryImageClass(tier: GalleryTier) {
  if (tier === "compact") {
    return "mx-auto h-auto max-h-44 w-auto max-w-[10.5rem] object-contain sm:max-h-48 sm:max-w-[11.5rem]";
  }
  return "h-auto w-full";
}

export function galleryTileSizes(tier: GalleryTier) {
  if (tier === "compact") return "(min-width: 640px) 184px, 168px";
  if (tier === "featured") return "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";
  return "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";
}
