import Link from "next/link";
import { PipelineStepper } from "@/components/PipelineStepper";
import { Waveform } from "@/components/Waveform";
import { WorkoutPreview } from "@/components/workouts/WorkoutPreview";
import { caseStudies, education, experience, skillGroups } from "@/content/resume";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:items-end">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-meta uppercase">
            {site.location} · open to {site.openTo}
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
        <div className="rounded-3xl border border-line bg-panel p-4">
          <div className="flex items-center justify-between gap-3 px-1 pb-3">
            <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Waveform</p>
            <p className="font-mono text-[11px] text-meta">Decorative</p>
          </div>
          <Waveform className="h-28 w-full" />
        </div>
      </section>

      <section id="work" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">01 — Featured</p>
          <h2 className="mt-3 max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Two tools, built and used.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            The resume covers platform work at AT&T. These show the other half: a buying rule for a DJ library, and the
            product rules behind personal dashboards. Grok Bot is the platform those dashboards run on. Alex did not
            create it.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {caseStudies.map((study) => (
              <Link
                key={study.href}
                href={study.href}
                className="group flex h-full flex-col rounded-3xl border border-line bg-panel p-6 transition-colors duration-200 hover:border-low hover:bg-panel-2"
              >
                <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">{study.eyebrow}</p>
                <h3 className="mt-4 text-2xl tracking-tight text-ink">{study.title}</h3>
                <p className="mt-3 flex-1 text-base leading-7 text-muted">{study.problem}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {study.skills.map((skill) => (
                    <li key={skill} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] tracking-[0.08em] text-meta uppercase">
                      {skill}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-low">Read the case study</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="lab" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">02 — Lab</p>
          <h2 className="mt-3 max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Walk the crate pipeline.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            The 3-play rule and the 250 kbps floor are the real filter. The six rows are samples, so the interaction can
            be shown without pretending they are purchased tracks.
          </p>
          <div className="mt-8">
            <PipelineStepper />
          </div>
        </div>
      </section>

      <section id="training" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">03 — 2026 training</p>
          <h2 className="mt-3 max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Yearly workout breakdown.</h2>
          <div className="mt-8">
            <WorkoutPreview />
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">04 — Experience</p>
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
          <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">05 — About</p>
          <h2 className="mt-3 max-w-2xl text-3xl tracking-tight text-ink md:text-4xl">Currently building, training, and playing.</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-muted">
            <p>
              Alex Wu is a senior software engineer at AT&T. He leads a team of three and designs developer-facing
              products: a release-management portal, self-service onboarding, and the first internal adoption of a new
              CI/CD platform.
            </p>
            <p>
              He is aiming at UX-heavy product engineering and design-engineering roles in NYC or remote. This site
              is the part a resume bullet cannot show: the decisions, the interaction, and the tools he actually uses.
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
