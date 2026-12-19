import { DjPhoto } from "@/components/DjPhoto";
import { TopTrack } from "@/components/TopTrack";
import { AgenticHeroLink } from "@/components/home/AgenticHeroLink";
import { AboutSection, ExperienceSection, TrainingSection, WorkSection } from "@/components/home/HomeSections";
import { site } from "@/lib/site";

export function HomeV2() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-6 px-5 pt-5 pb-4 sm:px-8 md:gap-8 md:pt-6 md:pb-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:items-stretch lg:gap-10">
        <DjPhoto
          className="min-w-0"
          caption="35mm · Jul 4, 2026"
          sizes="(min-width: 1024px) 640px, 100vw"
          priority
        />
        <div className="flex min-w-0 flex-col justify-between gap-8 lg:min-h-full lg:gap-10">
          <div className="min-w-0">
            <h1 className="text-[2.75rem] font-medium tracking-tight text-ink sm:text-5xl sm:leading-[1.05] lg:text-[3.35rem]">
              {site.name}
            </h1>
            <p className="mt-4 max-w-md text-lg leading-7 text-ink sm:mt-5 sm:text-xl sm:leading-8">
              Product engineer crafting crisp interfaces and AI-native tools.
            </p>
            <p className="mt-3 max-w-md text-base leading-7 text-muted">
              Senior Software Engineer at AT&amp;T, leading a team of 5.
            </p>
            <p className="mt-5">
              <AgenticHeroLink />
            </p>
          </div>
          <TopTrack compact />
        </div>
      </section>

      <WorkSection tightTop />
      <TrainingSection />
      <ExperienceSection />
      <AboutSection showDjPhoto={false} />
    </>
  );
}
