import { TrackWaveform } from "@/components/TrackWaveform";
import topTrack from "@/data/top-track.json";

const PERIOD_LABEL: Record<string, string> = {
  LAST_30_DAYS: "Last 30 days",
};

if (topTrack.bars.length !== topTrack.bands.length) {
  throw new Error("Top track waveform bars and bands are different lengths.");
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
      className={`min-w-0 rounded-3xl border border-line bg-panel px-5 py-5 sm:px-6 ${className}`}
    >
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Top track · {periodLabel}</p>
      <p className="mt-3 text-xl tracking-tight">
        <a
          {...lastfm}
          className="text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-line"
        >
          {track.title}
        </a>
      </p>
      <p className="mt-1 text-sm leading-6 text-muted">
        {track.artist}
        <span className="text-meta"> · {track.album}</span>
      </p>
      <TrackWaveform bars={topTrack.bars} title={track.title} artist={track.artist} />
      <p className="mt-5">
        <a
          {...lastfm}
          className="font-mono text-[11px] tracking-[0.08em] text-meta transition-colors duration-200 hover:text-ink"
        >
          {track.scrobbles} plays · Last.fm ↗
        </a>
      </p>
    </section>
  );
}
