import Link from "next/link";
import { DjPhoto } from "@/components/DjPhoto";
import { PipelineStepper } from "@/components/PipelineStepper";
import { TopTrack } from "@/components/TopTrack";
import { WorkoutPreview } from "@/components/workouts/WorkoutPreview";
import { education, experience, skillGroups } from "@/content/resume";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:items-end">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-meta uppercase">
            {site.location}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl md:leading-[1.05]">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{site.support}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm text-canvas transition-colors duration-200 hover:bg-white"
            >
              Email
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-ink transition-colors duration-200 hover:border-low hover:bg-panel"
            >
              Resume
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-ink transition-colors duration-200 hover:border-low hover:bg-panel"
            >
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-ink transition-colors duration-200 hover:border-low hover:bg-panel"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <TopTrack />
      </section>

      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 className="max-w-3xl text-3xl tracking-tight text-ink md:text-4xl">
            How I&apos;ve been running things agentically.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            The DJ crate, and this year of training.
          </p>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">01 — Lab</p>
          <h2 className="mt-3 max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Building my DJ crate.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            I wanted to build a DJ library, but doing it by hand was taking forever. I wanted the crates full of songs I
            actually love, so practicing and playing out stays fun. These are a few of those songs, on the way from
            Spotify to a USB I can plug into the CDJs.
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
      </section>

      <section id="training" className="scroll-mt-24 border-t border-line">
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

      <section id="about" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">04 — About</p>
          <h2 className="mt-3 max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Currently building, training, and playing.</h2>
          <DjPhoto
            className="mt-8 max-w-3xl"
            caption="35mm · Jul 4, 2026"
            sizes="(min-width: 768px) 768px, 100vw"
          />
          <div className="mt-8 max-w-2xl space-y-4 text-base leading-7 text-muted">
            <p>
              I am a senior software engineer at AT&T. I lead a team of three and design developer-facing products: a
              release-management portal, self-service onboarding, and the first internal adoption of a new CI/CD platform.
            </p>
            <p>
              This site is the part a resume bullet cannot show: the decisions, the interaction, and the tools I actually
              use.
            </p>
          </div>
          <p className="mt-8 max-w-2xl rounded-2xl border border-line bg-panel px-4 py-4 font-mono text-sm leading-6 text-ink">
            <span className="text-meta">NOW </span>
            DJing open decks · endurance training · AI-native tools
          </p>
        </div>
      </section>
    </>
  );
}
