import { TopTrack } from "@/components/TopTrack";
import { AboutSection, AgenticIntro, ExperienceSection, TrainingSection, WorkSection } from "@/components/home/HomeSections";
import { site } from "@/lib/site";

export function HomeV1() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:items-center">
        <div>
          <h1 className="max-w-3xl text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl md:leading-[1.05]">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{site.support}</p>
        </div>
        <TopTrack />
      </section>

      <AgenticIntro />
      <WorkSection />
      <TrainingSection />
      <ExperienceSection />
      <AboutSection showDjPhoto />
    </>
  );
}
