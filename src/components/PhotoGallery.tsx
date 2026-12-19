"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  formatGalleryDate,
  galleryGridClass,
  planEditorialTiles,
  planMagazineLayout,
  planMosaicTiles,
  type GalleryLayout,
  type GalleryPhoto,
  type GalleryTilePlan,
} from "@/lib/gallery";

type PhotoGalleryProps = {
  photos: GalleryPhoto[];
  layout: GalleryLayout;
};

function GalleryTile({
  tile,
  onOpen,
}: {
  tile: GalleryTilePlan;
  onOpen: (index: number, trigger: HTMLButtonElement) => void;
}) {
  const { photo, index, compact } = tile;
  const dateLabel = formatGalleryDate(photo.date);
  return (
    <button
      type="button"
      onClick={(event) => onOpen(index, event.currentTarget)}
      className={`group block overflow-hidden rounded-3xl border border-line bg-panel text-left transition-colors duration-200 hover:border-low ${
        compact ? "w-fit max-w-full" : "w-full"
      }`}
    >
      <Image
        src={photo.src}
        alt={photo.caption || (dateLabel ? `Photo from ${dateLabel}` : "Gallery photo")}
        width={photo.width}
        height={photo.height}
        sizes={tile.sizes}
        className={`${tile.imageClassName} transition duration-300 group-hover:brightness-110`}
      />
      {(photo.caption || dateLabel) && (
        <span className={`block border-t border-line ${compact ? "px-3 py-2" : "px-4 py-3"}`}>
          {photo.caption ? <span className="block text-sm leading-6 text-ink">{photo.caption}</span> : null}
          {dateLabel ? (
            <span className="mt-1 block font-mono text-[11px] tracking-[0.12em] text-meta uppercase">{dateLabel}</span>
          ) : null}
        </span>
      )}
    </button>
  );
}

export function PhotoGallery({ photos, layout }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const active = activeIndex === null ? null : photos[activeIndex];

  const close = useCallback(() => {
    setActiveIndex(null);
    lastTriggerRef.current?.focus();
  }, []);

  const showRelative = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null || photos.length === 0) return current;
        return (current + delta + photos.length) % photos.length;
      });
    },
    [photos.length],
  );

  const openPhoto = useCallback((index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showRelative(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showRelative(-1);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button")];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showRelative]);

  if (photos.length === 0) {
    return (
      <div className="rounded-3xl border border-line bg-panel px-6 py-16 text-center">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Empty album</p>
        <p className="mt-3 text-lg text-ink">No photos in the gallery yet.</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
          New pictures will appear here after the shared album is updated and the next sync runs.
        </p>
      </div>
    );
  }

  const magazine = layout === "magazine" ? planMagazineLayout(photos) : null;
  const tiles = layout === "mosaic" ? planMosaicTiles(photos) : planEditorialTiles(photos);

  return (
    <>
      {magazine ? (
        <div>
          {magazine.lead ? (
            <div className="mb-6 md:mb-8">
              <GalleryTile tile={magazine.lead} onOpen={openPhoto} />
            </div>
          ) : null}
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
            <ul className="flex flex-col gap-6 md:col-span-7">
              {magazine.left.map((tile) => (
                <li key={tile.photo.id}>
                  <GalleryTile tile={tile} onOpen={openPhoto} />
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-6 md:col-span-5 md:pt-12">
              {magazine.right.map((tile) => (
                <li key={tile.photo.id} className={tile.compact ? "flex justify-end" : undefined}>
                  <GalleryTile tile={tile} onOpen={openPhoto} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <ul className={galleryGridClass(layout)}>
          {tiles.map((tile) => (
            <li key={tile.photo.id} className={tile.className}>
              <GalleryTile tile={tile} onOpen={openPhoto} />
            </li>
          ))}
        </ul>
      )}

      {active && activeIndex !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={close}
        >
          <div
            ref={dialogRef}
            className="relative flex max-h-full w-full max-w-6xl flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p id={titleId} className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">
                {activeIndex + 1} / {photos.length}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-mono text-[11px] tracking-[0.14em] text-ink uppercase transition-colors duration-200 hover:border-low hover:bg-panel"
              >
                Close
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <Image
                src={active.src}
                alt={active.caption || (formatGalleryDate(active.date) ? `Photo from ${formatGalleryDate(active.date)}` : "Gallery photo")}
                width={active.width}
                height={active.height}
                sizes="100vw"
                priority
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                {active.caption ? <p className="text-base leading-7 text-ink">{active.caption}</p> : null}
                {formatGalleryDate(active.date) ? (
                  <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
                    {formatGalleryDate(active.date)}
                  </p>
                ) : null}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => showRelative(-1)}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-mono text-[11px] tracking-[0.14em] text-ink uppercase transition-colors duration-200 hover:border-low hover:bg-panel"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => showRelative(1)}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-mono text-[11px] tracking-[0.14em] text-ink uppercase transition-colors duration-200 hover:border-low hover:bg-panel"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
