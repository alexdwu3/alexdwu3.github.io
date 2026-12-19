import {
  DEFAULT_GALLERY_LAYOUT,
  parseGalleryLayout,
  type GalleryLayout,
} from "@/lib/gallery";

export const GALLERY_LAYOUT_EVENT = "alexdwu3-gallery-layout";

export function readGalleryLayout(): GalleryLayout {
  if (typeof window === "undefined") return DEFAULT_GALLERY_LAYOUT;
  return parseGalleryLayout(new URLSearchParams(window.location.search).get("layout")) ?? DEFAULT_GALLERY_LAYOUT;
}

export function writeGalleryLayout(layout: GalleryLayout) {
  const url = new URL(window.location.href);
  if (layout === DEFAULT_GALLERY_LAYOUT) url.searchParams.delete("layout");
  else url.searchParams.set("layout", layout);
  window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new Event(GALLERY_LAYOUT_EVENT));
}

export function subscribeGalleryLayout(onStoreChange: () => void) {
  const onChange = () => onStoreChange();
  window.addEventListener("popstate", onChange);
  window.addEventListener(GALLERY_LAYOUT_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(GALLERY_LAYOUT_EVENT, onChange);
  };
}

export function getGalleryLayoutServerSnapshot(): GalleryLayout {
  return DEFAULT_GALLERY_LAYOUT;
}
