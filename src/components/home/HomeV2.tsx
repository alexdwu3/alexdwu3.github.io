import { DjPhoto } from "@/components/DjPhoto";
import { TopTrack } from "@/components/TopTrack";
import { AboutSection, ExperienceSection, TrainingSection, WorkSection } from "@/components/home/HomeSections";
import { ScrollReveal } from "@/components/home/ScrollReveal";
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

      <section id="agentic" className="scroll-mt-32 border-t border-line sm:scroll-mt-24">
        <ScrollReveal>
          <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 className="max-w-3xl text-3xl tracking-tight text-ink md:text-4xl">How I run things agentically.</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">The DJ crate, and this year of training.</p>
          </div>
        </ScrollReveal>
      </section>

      <WorkSection />
      <TrainingSection />
      <ExperienceSection />
      <AboutSection showDjPhoto={false} />
    </>
  );
}
