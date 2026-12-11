import type { Metadata } from "next";
import Link from "next/link";
import { PipelineStepper } from "@/components/PipelineStepper";
import { Waveform } from "@/components/Waveform";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "DJ Crate Pipeline",
  description:
    "How Alex Wu turns about 8,000 Spotify Liked tracks into a Rekordbox USB library with a 3-play rule and a 250 kbps quality floor.",
  alternates: { canonical: "/work/dj-crate" },
};

const flow = [
  { title: "Liked songs", detail: "About 8,000 Spotify Liked tracks, plus streaming history." },
  { title: "3-play filter", detail: "Plays of 30 seconds or more. Three or more go to the buy pile, most-played first." },
  { title: "Notion triage", detail: "An acquire list. Tracks already owned are not bought again." },
  { title: "Purchase", detail: "Bought in sessions, against a finite budget. Never automatic." },
  { title: "Quality floor", detail: "250 kbps or higher. Lower files do not enter the library." },
  { title: "Rekordbox and USB", detail: "Analyze, cue, and export. auxjack-the-ripper is the public tooling repo." },
];

export default function DjCratePage() {
  return (
    <article className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">
        <Link href="/#work" className="hover:text-ink">
          Work
        </Link>
        <span> / 01</span>
      </p>
      <div className="mt-6 grid items-end gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(200px,0.7fr)]">
        <div>
          <h1 className="max-w-3xl text-4xl tracking-tight text-ink md:text-5xl">DJ Crate Pipeline</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            A buying rule for a large Spotify library: what gets purchased, what waits, and what is good enough to DJ with.
          </p>
        </div>
        <div className="rounded-3xl border border-line bg-panel p-4">
          <Waveform bars={36} className="h-16 w-full" />
        </div>
      </div>

      <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Problem</h2>
        <p className="max-w-3xl text-base leading-7 text-muted">
          About 8,000 liked songs, a finite budget, and crates that get bought in sessions rather than all at once. The
          annoying part is re-buying tracks that are already owned, and filling a USB with files that are not worth playing.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Constraints</h2>
        <ul className="max-w-3xl space-y-3 text-base leading-7 text-muted">
          <li className="border-l border-line pl-4">Spotify liked songs and streaming history are the source. A play counts at 30 seconds or more.</li>
          <li className="border-l border-line pl-4">Notion is the triage list between “want” and “bought.”</li>
          <li className="border-l border-line pl-4">Purchases happen in sessions. The pipeline does not check out on its own.</li>
          <li className="border-l border-line pl-4">Rekordbox is where analysis and the USB export happen.</li>
        </ul>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Approach</h2>
        <div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {flow.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-line bg-panel p-4">
                <p className="font-mono text-[11px] tracking-[0.14em] text-meta">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-7 text-muted">
            <p>
              The 3-play rule is a taste filter with a budget attached. Hearing a track twice is not enough to spend money
              on it. Three qualifying plays, ranked most-played first, is the line where it moves from curiosity to crate.
              Everything under that line stays in a test bucket.
            </p>
            <p>
              The quality floor is the other half. A file under 250 kbps can be cheap and still sound wrong on a system.
              250 kbps or higher is the minimum that gets analyzed into Rekordbox and exported to USB.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Result</h2>
        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted">
          <p>
            What is fixed is the rule, not a published purchase total. Tracks with at least three plays of 30 seconds or
            more go to the buy pile, most-played first. Fewer than three wait. Files under 250 kbps do not enter the USB
            library. Tracks already owned are not bought again.
          </p>
          <p>
            Library size and dollars spent are not listed here. Those counts are still Alex’s to confirm, and this page
            does not invent them.
          </p>
          <p>
            The public repo for the library tooling is{" "}
            <a href={site.auxjack} className="text-low underline decoration-line underline-offset-4" target="_blank" rel="noreferrer">
              auxjack-the-ripper
            </a>
            .
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Craft</h2>
        <div>
          <p className="max-w-3xl text-base leading-7 text-muted">
            Step through the same funnel. Samples show how the rule treats play count, ownership, and bitrate. They are
            not tracks from the library.
          </p>
          <div className="mt-6">
            <PipelineStepper />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 border-b border-line pb-12 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">How AI was used</h2>
        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted">
          <p>
            Agents help draft filters, the shape of the Notion acquire list, and changes to the tooling. Alex sets the
            3-play rule and the quality floor, and he is the one who decides a track gets purchased.
          </p>
          <p>Nothing in this pipeline buys music on its own.</p>
        </div>
      </div>
    </article>
  );
}
