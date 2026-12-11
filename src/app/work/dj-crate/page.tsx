import type { Metadata } from "next";
import Link from "next/link";
import { DjPhoto } from "@/components/DjPhoto";
import { PipelineStepper } from "@/components/PipelineStepper";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "DJ Crate Pipeline",
  description:
    "I only started DJing in 2026. This workflow bridges Spotify discovery into Rekordbox USB crates so I can practice and play instead of fighting library prep.",
  alternates: { canonical: "/work/dj-crate" },
};

const flow = [
  { title: "Liked songs", detail: "About 8,000 Spotify liked tracks, plus my streaming history." },
  { title: "3-play filter", detail: "A play counts at 30 seconds or more. Three or more go to the buy pile, most-played first." },
  { title: "Notion triage", detail: "My acquire list. If I already own a track, I do not buy it again." },
  { title: "Purchase", detail: "I buy in sessions, against a finite budget. Never automatic." },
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
      <h1 className="mt-6 max-w-3xl text-4xl tracking-tight text-ink md:text-5xl">DJ Crate Pipeline</h1>
      <DjPhoto
        className="mt-8 max-w-3xl"
        caption="35mm · Jul 4, 2026"
        sizes="(min-width: 768px) 768px, 100vw"
        priority
      />
      <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">
        I only started DJing earlier this year. The sets got better once the week stopped disappearing into library prep.
      </p>

      <div className="mt-8 max-w-3xl space-y-4 text-base leading-7 text-muted">
        <p>
          About 8,000 Spotify liked songs, a finite budget, and CDJs that need a USB ready to play. The slow part was
          choosing what to buy, not buying a track I already owned, and showing up still stuck in prep.
        </p>
        <p>
          I built a workflow that bridges what I find on Spotify into curated Rekordbox crates. I also worked through the
          drift between GoPro video and Rekordbox audio, so a filmed set lined up when I watched it back. That is what
          let me learn fast. Tracks were easy to reach, and the hours went into practicing and playing on CDJs instead of
          fighting the library by hand.
        </p>
      </div>

      <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">The rule</h2>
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
              The 3-play rule is a taste filter with a budget attached. Hearing a track twice is not enough for me to
              spend money on it. Three qualifying plays, most-played first, is where it moves from curiosity to the crate.
              Everything under that line stays in a test bucket.
            </p>
            <p>
              The quality floor is the other half. A file under 250 kbps can be cheap and still sound wrong on a system.
              250 kbps or higher is what I analyze in Rekordbox and export to USB. Notion sits between want and bought, so
              a track I already own is not purchased again. I buy in sessions. Nothing in this pipeline buys music on its
              own.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">What I publish</h2>
        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted">
          <p>
            What is fixed is the rule, not a purchase total. Tracks with at least three plays of 30 seconds or more go to
            the buy pile, most-played first. Fewer than three wait. Files under 250 kbps do not enter the USB library.
          </p>
          <p>
            Library size and dollars spent are not listed here. I have not confirmed those counts for this page, and I am
            not going to invent them.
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
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Try the rule</h2>
        <div>
          <p className="max-w-3xl text-base leading-7 text-muted">
            The same songs, walked from a like to a crate. Building the library by hand was the slow part. This is the
            flow that keeps it full of tracks I actually want to play.
          </p>
          <div className="mt-6">
            <PipelineStepper />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-10 border-b border-line pb-12 lg:grid-cols-[180px_minmax(0,1fr)]">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">How I use AI</h2>
        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted">
          <p>
            Agents help me draft filters, the shape of the Notion acquire list, and changes to the tooling. I set the
            3-play rule and the quality floor, and I am the one who decides a track gets purchased.
          </p>
          <p>Nothing in this pipeline buys music on its own.</p>
        </div>
      </div>
    </article>
  );
}
