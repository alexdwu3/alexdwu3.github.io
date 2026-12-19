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
    <div
      role="group"
      aria-label="Homepage layout version"
      className="inline-flex items-center rounded-full border border-line/90 bg-panel/80 p-1"
    >
      {OPTIONS.map((option) => {
        const selected = version === option.version;
        return (
          <button
            key={option.version}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.version)}
            className={`min-h-8 min-w-10 rounded-full px-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-200 ${
              selected ? "bg-ink text-canvas" : "text-meta hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
