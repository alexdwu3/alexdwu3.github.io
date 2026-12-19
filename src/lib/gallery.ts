import gallery from "@/data/gallery.json";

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
};

export type GalleryLayout = "editorial" | "magazine" | "mosaic";

export type GalleryTilePlan = {
  photo: GalleryPhoto;
  index: number;
  compact: boolean;
  className: string;
  imageClassName: string;
  sizes: string;
};

export type MagazinePlan = {
  lead: GalleryTilePlan | null;
  left: GalleryTilePlan[];
  right: GalleryTilePlan[];
};

export const photos = gallery as GalleryPhoto[];

export const DEFAULT_GALLERY_LAYOUT: GalleryLayout = "editorial";

export const GALLERY_LAYOUTS: { id: GalleryLayout; label: string; hint: string }[] = [
  { id: "editorial", label: "Editorial", hint: "Asymmetric hero and varied frames" },
  { id: "magazine", label: "Magazine", hint: "Lead wide frame with offset rhythm" },
  { id: "mosaic", label: "Mosaic", hint: "Dense grid with mixed spans" },
];

const FEATURED_IMAGE = "h-auto w-full";
const COMPACT_IMAGE =
  "mx-auto h-auto max-h-52 w-auto max-w-[11.5rem] object-contain sm:max-h-56 sm:max-w-[13rem] md:max-h-60 md:max-w-[13.5rem]";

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

export function parseGalleryLayout(value: string | null | undefined): GalleryLayout | null {
  if (value === "editorial" || value === "magazine" || value === "mosaic") return value;
  return null;
}

function sourceMaxEdge(photo: GalleryPhoto) {
  return Math.max(photo.sourceWidth || photo.width, photo.sourceHeight || photo.height);
}

function sourcePixels(photo: GalleryPhoto) {
  return (photo.sourceWidth || photo.width) * (photo.sourceHeight || photo.height);
}

/**
 * Compact tiles are reserved for lower-prominence stills: portrait frames, and
 * especially phone-like portrait snaps. Landscape film frames stay featured.
 */
export function isCompactGalleryPhoto(photo: GalleryPhoto, album: GalleryPhoto[] = photos) {
  const portrait = photo.aspectRatio < 0.95;
  if (!portrait) return false;

  const featured = album.filter((item) => item.aspectRatio >= 0.95);
  if (featured.length === 0) return photo.aspectRatio < 0.85;

  const featuredEdges = featured.map(sourceMaxEdge).sort((a, b) => a - b);
  const featuredPixels = featured.map(sourcePixels).sort((a, b) => a - b);
  const medianEdge = featuredEdges[Math.floor(featuredEdges.length / 2)] ?? 0;
  const medianPixels = featuredPixels[Math.floor(featuredPixels.length / 2)] ?? 0;
  const phoneLikeAspect = photo.aspectRatio >= 0.7 && photo.aspectRatio <= 0.82;
  const modestSource = sourceMaxEdge(photo) <= Math.max(2200, medianEdge * 1.15);
  const modestPixels = sourcePixels(photo) <= medianPixels * 1.35;

  return phoneLikeAspect || modestSource || modestPixels || photo.aspectRatio < 0.85;
}

function tile(
  photo: GalleryPhoto,
  index: number,
  compact: boolean,
  className: string,
  sizes: string,
): GalleryTilePlan {
  return {
    photo,
    index,
    compact,
    className,
    imageClassName: compact ? COMPACT_IMAGE : FEATURED_IMAGE,
    sizes,
  };
}

function indexedAlbum(album: GalleryPhoto[]) {
  return album.map((photo, index) => ({
    photo,
    index,
    compact: isCompactGalleryPhoto(photo, album),
  }));
}

export function planEditorialTiles(album: GalleryPhoto[]): GalleryTilePlan[] {
  const items = indexedAlbum(album);
  const featuredPattern = [
    "col-span-1 md:col-span-12",
    "col-span-1 md:col-span-7",
    "col-span-1 md:col-span-5",
    "col-span-1 md:col-span-5",
    "col-span-1 md:col-span-7",
    "col-span-1 md:col-span-8",
  ];
  let featuredIndex = 0;
  return items.map((item, position) => {
    if (item.compact) {
      return tile(
        item.photo,
        item.index,
        true,
        "col-span-1 justify-self-start md:col-span-4 md:self-end",
        "(min-width: 768px) 220px, 180px",
      );
    }
    const previousIsCompact = items[position - 1]?.compact;
    const className =
      previousIsCompact && featuredIndex > 0
        ? "col-span-1 md:col-span-8"
        : featuredPattern[featuredIndex % featuredPattern.length];
    const sizes =
      className.includes("col-span-12") || className.includes("col-span-8")
        ? "(min-width: 768px) 70vw, 100vw"
        : "(min-width: 768px) 50vw, 100vw";
    featuredIndex += 1;
    return tile(item.photo, item.index, false, className, sizes);
  });
}

export function planMosaicTiles(album: GalleryPhoto[]): GalleryTilePlan[] {
  const items = indexedAlbum(album);
  const featured = items.filter((item) => !item.compact);
  const compact = items.filter((item) => item.compact);
  const ordered = [...featured];
  if (compact.length > 0 && ordered.length > 1) {
    ordered.splice(2, 0, ...compact);
  } else {
    ordered.push(...compact);
  }

  let featuredIndex = 0;
  return ordered.map((item) => {
    if (item.compact) {
      return tile(
        item.photo,
        item.index,
        true,
        "col-span-1 justify-self-start md:col-span-2 md:self-end",
        "(min-width: 768px) 220px, 180px",
      );
    }
    let className = "col-span-2 md:col-span-3";
    let sizes = "(min-width: 768px) 45vw, 100vw";
    if (featuredIndex === 0) {
      className = "col-span-2 md:col-span-6";
      sizes = "(min-width: 768px) 90vw, 100vw";
    } else if (featuredIndex === 1) {
      className = "col-span-2 md:col-span-4";
      sizes = "(min-width: 768px) 60vw, 100vw";
    }
    featuredIndex += 1;
    return tile(item.photo, item.index, false, className, sizes);
  });
}

export function planMagazineLayout(album: GalleryPhoto[]): MagazinePlan {
  const items = indexedAlbum(album);
  const featured = items.filter((item) => !item.compact);
  const compact = items.filter((item) => item.compact);
  const leadItem = featured[0] ?? null;
  const rest = featured.slice(1);
  const left = rest.filter((_, index) => index % 2 === 0);
  const right = rest.filter((_, index) => index % 2 === 1);

  return {
    lead: leadItem
      ? tile(leadItem.photo, leadItem.index, false, "w-full", "(min-width: 768px) 90vw, 100vw")
      : null,
    left: left.map((item) =>
      tile(item.photo, item.index, false, "w-full", "(min-width: 768px) 55vw, 100vw"),
    ),
    right: [
      ...right.map((item) =>
        tile(item.photo, item.index, false, "w-full", "(min-width: 768px) 38vw, 100vw"),
      ),
      ...compact.map((item) =>
        tile(
          item.photo,
          item.index,
          true,
          "w-fit max-w-full justify-self-end",
          "(min-width: 768px) 220px, 180px",
        ),
      ),
    ],
  };
}

export function planGalleryTiles(album: GalleryPhoto[], layout: GalleryLayout): GalleryTilePlan[] {
  if (layout === "mosaic") return planMosaicTiles(album);
  if (layout === "magazine") {
    const magazine = planMagazineLayout(album);
    return [...(magazine.lead ? [magazine.lead] : []), ...magazine.left, ...magazine.right];
  }
  return planEditorialTiles(album);
}

export function galleryGridClass(layout: GalleryLayout) {
  if (layout === "mosaic") {
    return "grid grid-cols-2 items-start gap-3 [grid-auto-flow:dense] md:grid-cols-6 md:gap-4";
  }
  return "grid grid-cols-1 items-start gap-4 md:grid-cols-12 md:gap-5";
}
