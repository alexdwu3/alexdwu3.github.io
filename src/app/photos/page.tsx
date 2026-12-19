import type { Metadata } from "next";
import { PhotoGallery } from "@/components/PhotoGallery";
import { photos } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Photos",
  description: "A public photo gallery synced from a shared album.",
  alternates: { canonical: "/photos" },
};

export default function PhotosPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Gallery</p>
      <h1 className="mt-4 max-w-3xl text-4xl tracking-tight text-ink md:text-5xl">Photos</h1>
      <p className="mt-5 mb-10 max-w-2xl text-lg leading-8 text-muted">
        A small public album, kept in sync with a shared collection.
      </p>
      <PhotoGallery photos={photos} />
    </div>
  );
}
