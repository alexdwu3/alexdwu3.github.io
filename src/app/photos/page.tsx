import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery",
  description: "The photo gallery lives at /gallery.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/gallery" },
};

export default function PhotosRedirect() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-24 sm:px-8">
      <meta httpEquiv="refresh" content="0; url=/gallery/" />
      <script
        dangerouslySetInnerHTML={{
          __html: 'location.replace("/gallery/")',
        }}
      />
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Shared album</p>
      <h1 className="text-4xl tracking-tight text-ink">Gallery</h1>
      <p className="max-w-xl text-muted">
        This address now lives at{" "}
        <Link href="/gallery" className="text-low underline decoration-line underline-offset-4">
          /gallery
        </Link>
        .
      </p>
    </div>
  );
}
