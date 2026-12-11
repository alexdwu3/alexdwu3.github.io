import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-24 sm:px-8">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">404</p>
      <h1 className="text-4xl tracking-tight text-ink">Nothing at this address.</h1>
      <p className="max-w-xl text-muted">That path is not part of the site.</p>
      <Link href="/" className="inline-flex min-h-11 w-fit items-center rounded-full bg-ink px-5 text-sm text-canvas">
        Back home
      </Link>
    </div>
  );
}
