"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#work", label: "Work", match: null },
  { href: "/workouts", label: "Workouts", match: "/workouts" },
  { href: "/#experience", label: "Experience", match: null },
  { href: "/#about", label: "About", match: null },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/" className="group inline-flex items-center gap-2.5 rounded-sm">
          <Image
            src="/images/avatar.png"
            alt=""
            width={128}
            height={128}
            sizes="28px"
            priority
            className="size-7 shrink-0 rounded-md object-cover ring-1 ring-white/30 ring-inset"
          />
          <span className="text-sm font-medium tracking-tight text-ink">Alex Wu</span>
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {links.map((link) => {
            const current = link.match !== null && pathname.startsWith(link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`rounded-sm font-mono text-[11px] tracking-[0.14em] uppercase ${
                  current ? "text-ink" : "text-meta hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="/resume.pdf"
            className="inline-flex min-h-9 items-center rounded-full border border-line px-3 font-mono text-[11px] tracking-[0.14em] text-ink uppercase transition-colors duration-200 hover:border-low hover:bg-panel"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
