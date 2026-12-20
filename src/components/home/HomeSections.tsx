import Link from "next/link";
import { CaseStudyCards } from "@/components/CaseStudyCards";
import { PipelineStepper } from "@/components/PipelineStepper";
import { WorkoutPreview } from "@/components/workouts/WorkoutPreview";
import { education, experience, skillGroups } from "@/content/resume";

export function WorkSection() {
  return (
    <section id="work" className="scroll-mt-28 border-t border-line md:scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">01 — Work</p>
        <h2 className="mt-3 max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Selected work.</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          A redacted look at the AT&amp;T release-management portal, plus the personal labs I actually use.
        </p>
        <div className="mt-8">
          <CaseStudyCards />
        </div>

        <div id="dj-library" className="mt-16 scroll-mt-28 border-t border-line pt-16 md:scroll-mt-24">
          <h3 className="max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Building my DJ crate.</h3>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            I learned to DJ this year, but I found that the most tedious part was building, organizing, and maintaining a
            library. Here&apos;s how I solved my problem.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            I filter Spotify likes by listening history and DJ&#8209;fit, then dedupe and quality-check those tracks
            against Rekordbox. From there I sort, organize, and maintain the playlists and the library over time.
          </p>
          <p className="mt-4">
            <Link href="/work/dj-crate" className="text-sm text-low underline decoration-line underline-offset-4">
              How this changed the way I practice
            </Link>
          </p>
          <div className="mt-8">
            <PipelineStepper />
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrainingSection() {
  return (
    <section id="training" className="scroll-mt-28 border-t border-line md:scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">02 — 2026 training</p>
        <h2 className="mt-3 max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Yearly workout breakdown.</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          I use an agent to structure and track all my workouts. It pulls my Garmin, Strava, and Hevy lifting data to
          build the weekly plan, and dynamically adjusts sessions based on sleep and HRV.
        </p>
        <div className="mt-8">
          <WorkoutPreview />
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">03 — Experience</p>
        <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Resume snapshot.</h2>
          <a
            href="/resume.pdf"
            className="inline-flex min-h-11 w-fit items-center rounded-full border border-line px-5 text-sm text-ink transition-colors duration-200 hover:border-low hover:bg-panel"
          >
            Download resume
          </a>
        </div>
        <div className="mt-10 flex flex-col gap-12">
          {experience.map((job) => (
            <article key={job.org}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl text-ink">
                  {job.org}
                  <span className="text-meta"> · {job.place}</span>
                </h3>
              </div>
              <div className="mt-6 flex flex-col gap-8">
                {job.roles.map((role) => (
                  <div key={role.title + role.dates}>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="text-base font-medium text-ink">{role.title}</h4>
                      <p className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">{role.dates}</p>
                    </div>
                    <ul className="mt-3 flex flex-col gap-2">
                      {role.bullets.map((bullet) => (
                        <li key={bullet} className="border-l border-line pl-4 text-base leading-7 text-muted">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Education</h3>
            <ul className="mt-4 flex flex-col gap-4">
              {education.map((school) => (
                <li key={school.school}>
                  <p className="text-ink">{school.school}</p>
                  <p className="text-muted">{school.detail}</p>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">{school.dates}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Skills</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {skillGroups.map((group) => (
                <li key={group.label}>
                  <p className="text-sm text-ink">{group.label}</p>
                  <p className="text-muted">{group.items.join(", ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">04 — About</p>
        <div className="mt-3 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <h2 className="max-w-xl text-3xl tracking-tight text-ink md:text-4xl">What&apos;s next.</h2>
          <div className="max-w-2xl space-y-4 text-base leading-7 text-muted">
            <p>
              I am looking for UX-heavy product and design-engineering roles in NYC or remote. I want to own the
              interface people actually use, from the first sketch through a shipped product.
            </p>
            <p>
              I build by bridging sharp interface craft with AI-native tools and rapid shipping: tight visual systems,
              clear interaction, and a short loop from idea to something real.
            </p>
          </div>
        </div>
        <p className="mt-10 max-w-2xl rounded-2xl border border-line bg-panel px-4 py-4 font-mono text-sm leading-6 text-ink">
          <span className="text-meta">NOW </span>
          DJing open decks · endurance training · AI-native tools
        </p>
      </div>
    </section>
  );
}
