"use client";

export function AgenticHeroLink() {
  return (
    <a
      href="#work"
      className="inline-flex min-h-11 items-center text-sm text-low underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-ink"
      onClick={(event) => {
        const target = document.getElementById("work");
        if (!target) return;
        event.preventDefault();
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        const url = `${window.location.pathname}${window.location.search}#work`;
        window.history.replaceState(window.history.state, "", url);
      }}
    >
      How I run things agentically →
    </a>
  );
}
