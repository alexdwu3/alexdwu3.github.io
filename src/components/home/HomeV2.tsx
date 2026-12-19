import { DjPhoto } from "@/components/DjPhoto";
import { TopTrack } from "@/components/TopTrack";
import { AboutSection, ExperienceSection, TrainingSection, WorkSection } from "@/components/home/HomeSections";
import { site } from "@/lib/site";

export function HomeV2() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-6 px-5 pt-5 pb-4 sm:px-8 md:gap-8 md:pt-6 md:pb-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:items-start lg:gap-10">
        <DjPhoto
          className="min-w-0"
          caption="35mm · Jul 4, 2026"
          sizes="(min-width: 1024px) 640px, 100vw"
          priority
        />
        <div className="flex min-w-0 flex-col gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">2026</p>
            <h1 className="mt-3 max-w-xl text-[1.85rem] font-medium tracking-tight text-ink sm:text-4xl sm:leading-[1.12]">
              {site.headlineV2}
            </h1>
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
