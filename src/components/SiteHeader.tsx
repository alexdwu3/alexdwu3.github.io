"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

const links = [
  { href: "/#work", label: "Work", section: "work", match: "/work" },
  { href: "/workouts", label: "Workouts", section: "training", match: "/workouts" },
  { href: "/photos", label: "Photos", section: "photos", match: "/photos" },
  { href: "/#experience", label: "Experience", section: "experience", match: null },
  { href: "/#about", label: "About", section: "about", match: "/about" },
] as const;

function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

function pathMatches(pathname: string, match: string) {
  const path = normalizePath(pathname);
  return path === match || path.startsWith(`${match}/`);
}

let activeSection: string | null = null;
const listeners = new Set<() => void>();

function activationMarker() {
  const header = document.getElementById("site-header");
  const headerHeight = header?.offsetHeight ?? 0;
  const sample = document.getElementById(links[0].section);
  const scrollMargin = sample ? Number.parseFloat(getComputedStyle(sample).scrollMarginTop) || 0 : 0;
  // Stay below the sticky header, and past the anchor scroll-margin so a clicked section counts as active.
  return Math.max(headerHeight + 12, scrollMargin + 8);
}

function computeActiveSection() {
  if (typeof document === "undefined") return null;
  if (normalizePath(window.location.pathname) !== "/") return null;
  if (window.scrollY <= 4) return null;

  const marker = activationMarker();
  let current: string | null = null;
  for (const link of links) {
    const section = document.getElementById(link.section);
    if (section && section.getBoundingClientRect().top <= marker) current = link.section;
  }

  const doc = document.documentElement;
  const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
  if (atBottom) {
    const last = links[links.length - 1];
    const section = document.getElementById(last.section);
    if (section && section.getBoundingClientRect().top < window.innerHeight * 0.7) return last.section;
  }

  return current;
}

function emitActiveSection() {
  const next = computeActiveSection();
  if (Object.is(next, activeSection)) return;
  activeSection = next;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(emitActiveSection);
  };
  schedule();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  return () => {
    listeners.delete(listener);
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", schedule);
  };
}

function getSnapshot() {
  return activeSection;
}

function getServerSnapshot() {
  return null;
}

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = normalizePath(pathname) === "/";
  const section = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const frame = requestAnimationFrame(emitActiveSection);
    const timeout = window.setTimeout(emitActiveSection, 200);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [pathname]);

  return (
    <header id="site-header" className="sticky top-0 z-40 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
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
            const current = onHome ? section === link.section : link.match !== null && pathMatches(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? (onHome ? "location" : "page") : undefined}
                className={`relative rounded-sm font-mono text-[11px] tracking-[0.14em] uppercase transition-colors duration-200 ${
                  current ? "text-ink" : "text-meta hover:text-ink"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-1 left-0 h-px origin-left bg-ink transition-transform duration-200 ${
                    current ? "scale-x-100" : "scale-x-0"
                  }`}
                />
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
