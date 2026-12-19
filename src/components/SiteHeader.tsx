"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/#work", label: "Work", section: "work", match: "/work" },
  { href: "/workouts", label: "Workouts", section: "training", match: "/workouts" },
  { href: "/gallery", label: "Gallery", section: "gallery", match: "/gallery" },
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

const contactIconClassName =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-md text-meta transition-colors duration-200 hover:bg-panel hover:text-ink";

function ContactIconLink({
  href,
  label,
  external = false,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className={contactIconClassName}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function EmailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="3.25" y="5.25" width="17.5" height="13.5" rx="2" />
      <path d="m4.5 7.5 7.5 5.25L19.5 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.486 2 12.021c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.866-.013-1.7-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.004.071 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.56 9.56 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.481A10.025 10.025 0 0 0 22 12.021C22 6.486 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[15px]" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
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
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-5 py-3 sm:flex-nowrap sm:px-8">
        <Link href="/" className="group mr-auto inline-flex items-center gap-2.5 rounded-sm sm:mr-0">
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
        <nav
          aria-label="Primary"
          className="order-3 flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-2 sm:order-2 sm:ml-auto sm:w-auto sm:gap-x-4"
        >
          {links.map((link) => {
            const current = onHome
              ? section === link.section
              : link.match !== null &&
                (pathMatches(pathname, link.match) || (link.href === "/gallery" && pathMatches(pathname, "/photos")));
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
        </nav>
        <div className="order-2 flex shrink-0 items-center gap-2 sm:order-3">
          <span aria-hidden="true" className="hidden h-4 w-px shrink-0 bg-line sm:block" />
          <div className="flex items-center">
            <ContactIconLink href={`mailto:${site.email}`} label="Email">
              <EmailIcon />
            </ContactIconLink>
            <ContactIconLink href={site.github} label="GitHub" external>
              <GitHubIcon />
            </ContactIconLink>
            <ContactIconLink href={site.linkedin} label="LinkedIn" external>
              <LinkedInIcon />
            </ContactIconLink>
          </div>
          <a
            href="/resume.pdf"
            className="inline-flex min-h-9 items-center rounded-full border border-line px-3 font-mono text-[11px] tracking-[0.14em] text-ink uppercase transition-colors duration-200 hover:border-low hover:bg-panel"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
