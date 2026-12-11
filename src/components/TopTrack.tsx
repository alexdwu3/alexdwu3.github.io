import topTrack from "@/data/top-track.json";

const LOW = "var(--color-low)";
const MID = "var(--color-mid)";
const HIGH = "var(--color-high)";
const CORE = "var(--color-ink)";
const AXIS = "var(--color-line)";

const CENTER = 50;
const REACH = 47;
const PEAK_WIDTH = 1.2;
const CORE_WIDTH = 1.45;

const PERIOD_LABEL: Record<string, string> = {
  LAST_30_DAYS: "Last 30 days",
};

type Band = {
  low: number;
  mid: number;
  high: number;
};

function clamp01(value: number) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function round2(value: number) {
  return Math.round(value * 100) / 100;
}

function pushPair(parts: string[], inner: number, outer: number, x: number) {
  if (outer <= inner + 0.2) return;
  const start = Math.max(0, inner - 0.45);
  parts.push(`M${x} ${round2(CENTER - outer)}L${x} ${round2(CENTER - start)}`);
  parts.push(`M${x} ${round2(CENTER + start)}L${x} ${round2(CENTER + outer)}`);
}

if (topTrack.bars.length !== topTrack.bands.length) {
  throw new Error("Top track waveform bars and bands are different lengths.");
}

function TrackWaveform({ title, artist }: { title: string; artist: string }) {
  const count = topTrack.bars.length;
  const highParts: string[] = [];
  const midParts: string[] = [];
  const lowParts: string[] = [];
  const coreParts: string[] = [];

  topTrack.bars.forEach((amplitude, index) => {
    const band: Band = topTrack.bands[index] ?? { low: 0, mid: 0, high: 0 };
    const peak = clamp01(amplitude);
    const low = clamp01(band.low);
    const mid = clamp01(band.mid);
    const high = clamp01(band.high);
    const total = low + mid + high;
    const lowShare = total > 0 ? low / total : 1 / 3;
    const midShare = total > 0 ? mid / total : 1 / 3;
    const half = Math.max(1.1, peak * REACH);
    const lowOuter = half * lowShare;
    const midOuter = half * (lowShare + midShare);
    const coreOuter = Math.min(half * 0.74, Math.max(half * 0.16, lowOuter * 0.66));
    const x = index + 0.5;

    pushPair(highParts, Math.max(coreOuter, midOuter), half, x);
    pushPair(midParts, Math.max(coreOuter, lowOuter), midOuter, x);
    pushPair(lowParts, coreOuter, lowOuter, x);
    coreParts.push(`M${x} ${round2(CENTER - coreOuter)}L${x} ${round2(CENTER + coreOuter)}`);
  });

  const layers = [
    { d: highParts.join(""), stroke: HIGH, width: PEAK_WIDTH },
    { d: midParts.join(""), stroke: MID, width: PEAK_WIDTH },
    { d: lowParts.join(""), stroke: LOW, width: PEAK_WIDTH },
    { d: coreParts.join(""), stroke: CORE, width: CORE_WIDTH },
  ];

  return (
    <svg
      viewBox={`0 0 ${count} 100`}
      preserveAspectRatio="none"
      overflow="visible"
      role="img"
      aria-label={`${title} by ${artist}. Mirrored sound waveform. Height is loudness around a center line. The bright core is low-frequency energy, green is mid, and orange is the high-frequency tip.`}
      className="track-waveform block h-28 w-full sm:h-32"
    >
      <line
        x1="0"
        x2={count}
        y1={CENTER}
        y2={CENTER}
        stroke={AXIS}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      {layers.map((layer) =>
        layer.d ? (
          <path
            key={layer.stroke}
            d={layer.d}
            fill="none"
            stroke={layer.stroke}
            strokeWidth={layer.width}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="butt"
          />
        ) : null,
      )}
    </svg>
  );
}

export function TopTrack({ className = "" }: { className?: string }) {
  const { track } = topTrack;
  const periodLabel = PERIOD_LABEL[topTrack.period] ?? topTrack.period;
  const lastfm = {
    href: track.lastfmUrl,
    target: "_blank" as const,
    rel: "noopener noreferrer",
  };

  return (
    <section
      aria-label={`${periodLabel} top track`}
      className={`min-w-0 rounded-3xl border border-line bg-panel p-4 ${className}`}
    >
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">
        Top track · {periodLabel}
      </p>
      <p className="mt-3 text-xl tracking-tight">
        <a {...lastfm} className="text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-line">
          {track.title}
        </a>
      </p>
      <p className="mt-1 text-sm leading-6 text-muted">
        {track.artist}
        <span className="text-meta"> · {track.album}</span>
      </p>
      <div className="mt-4">
        <TrackWaveform title={track.title} artist={track.artist} />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <a
          {...lastfm}
          className="font-mono text-[11px] tracking-[0.12em] text-low uppercase underline decoration-line underline-offset-4 hover:text-ink"
        >
          {track.scrobbles} plays · Last.fm
        </a>
        <p className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-meta uppercase" aria-hidden="true">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-[2px] bg-low" />
            Low
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-[2px] bg-mid" />
            Mid
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-[2px] bg-high" />
            High
          </span>
        </p>
      </div>
    </section>
  );
}
