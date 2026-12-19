"use client";

import type { HomeVersion } from "@/lib/home-version";

const OPTIONS: { version: HomeVersion; label: string }[] = [
  { version: 1, label: "V1" },
  { version: 2, label: "V2" },
];

export function VersionToggle({
  version,
  onChange,
}: {
  version: HomeVersion;
  onChange: (version: HomeVersion) => void;
}) {
  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <div
        role="group"
        aria-label="Homepage layout version"
        className="pointer-events-auto inline-flex items-center rounded-full border border-line/90 bg-canvas/80 p-1 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
      >
        {OPTIONS.map((option) => {
          const selected = version === option.version;
          return (
            <button
              key={option.version}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.version)}
              className={`min-h-9 min-w-11 rounded-full px-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-200 ${
                selected ? "bg-ink text-canvas" : "text-meta hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
