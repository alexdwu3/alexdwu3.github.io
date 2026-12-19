"use client";

import { useSyncExternalStore } from "react";
import { PhotoGallery } from "@/components/PhotoGallery";
import { GALLERY_LAYOUTS, type GalleryPhoto } from "@/lib/gallery";
import {
  getGalleryLayoutServerSnapshot,
  readGalleryLayout,
  subscribeGalleryLayout,
  writeGalleryLayout,
} from "@/lib/gallery-layout";

export function GalleryExperience({ photos }: { photos: GalleryPhoto[] }) {
  const layout = useSyncExternalStore(
    subscribeGalleryLayout,
    readGalleryLayout,
    getGalleryLayoutServerSnapshot,
  );
  const active = GALLERY_LAYOUTS.find((option) => option.id === layout) ?? GALLERY_LAYOUTS[0];

  return (
    <>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Layout</p>
          <p className="mt-1 text-sm text-muted">{active.hint}</p>
        </div>
        <div
          role="group"
          aria-label="Gallery layout"
          className="inline-flex flex-wrap items-center rounded-full border border-line/90 bg-panel/80 p-1"
        >
          {GALLERY_LAYOUTS.map((option) => {
            const selected = layout === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => writeGalleryLayout(option.id)}
                className={`min-h-8 rounded-full px-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-200 ${
                  selected ? "bg-ink text-canvas" : "text-meta hover:text-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
      <PhotoGallery photos={photos} layout={layout} />
    </>
  );
}
