import gallery from "@/data/gallery.json";

export type GalleryPhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  aspectRatio: number;
  date: string | null;
  caption: string | null;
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
