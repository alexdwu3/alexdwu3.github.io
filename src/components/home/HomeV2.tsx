import { DjPhoto } from "@/components/DjPhoto";
import { TopTrack } from "@/components/TopTrack";
import { AboutSection, ExperienceSection, TrainingSection, WorkSection } from "@/components/home/HomeSections";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { TypewriterHeading } from "@/components/home/TypewriterHeading";
import { site } from "@/lib/site";

export function HomeV2() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-6 px-5 pt-5 pb-4 sm:px-8 md:gap-8 md:pt-6 md:pb-5 lg:grid-cols-[minmax(0,1.94fr)_minmax(300px,1fr)] lg:items-start lg:gap-8">
        <DjPhoto
          className="min-w-0"
          caption="35mm · Jul 4, 2026"
          sizes="(min-width: 1024px) 680px, 100vw"
          priority
        />
        <div className="flex min-w-0 flex-col gap-6 lg:h-full lg:justify-between lg:gap-5">
          <div className="min-w-0">
            <h1 className="text-[2.5rem] font-medium tracking-tight text-ink sm:text-5xl sm:leading-[1.05] lg:text-[2.85rem]">
              {site.fullName}
            </h1>
            <p className="mt-3 max-w-md text-lg leading-7 text-ink sm:mt-4 sm:text-xl sm:leading-8">
              Product Engineer crafting crisp interfaces and AI-native tools.
            </p>
            <p className="mt-3 max-w-md text-base leading-7 text-muted">
              Senior Software Engineer at AT&amp;T, leading a team of 5 engineers.
            </p>
          </div>
          <TopTrack compact />
        </div>
      </section>

      <section id="work" className="scroll-mt-28 md:scroll-mt-24">
        <ScrollReveal>
          <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-6 sm:px-8 md:pt-16 md:pb-8">
            <TypewriterHeading
              text="Projects I want to highlight"
              className="max-w-2xl text-3xl tracking-tight text-ink md:text-4xl"
            />
            <nav aria-label="Projects" className="mt-6">
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-sm">
                <a href="#att" className="text-low underline decoration-line underline-offset-4">
                  Current work project
                </a>
                <span aria-hidden="true" className="text-meta">
                  /
                </span>
                <a href="#dj-library" className="text-low underline decoration-line underline-offset-4">
                  DJ Library
                </a>
                <span aria-hidden="true" className="text-meta">
                  /
                </span>
                <a href="#training" className="text-low underline decoration-line underline-offset-4">
                  Training
                </a>
              </p>
            </nav>
          </div>
        </ScrollReveal>
      </section>

      <WorkSection />
      <TrainingSection />
      <ExperienceSection />
      <AboutSection />
    </>
  );
}
