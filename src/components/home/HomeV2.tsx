import { DjPhoto } from "@/components/DjPhoto";
import { TopTrack } from "@/components/TopTrack";
import { AboutSection, ExperienceSection, TrainingSection, WorkSection } from "@/components/home/HomeSections";
import { site } from "@/lib/site";

export function HomeV2() {
  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 sm:px-8 md:gap-10 md:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:items-center lg:gap-12 lg:py-20">
        <DjPhoto
          className="min-w-0"
          caption="35mm · Jul 4, 2026"
          sizes="(min-width: 1024px) 640px, 100vw"
          priority
        />
        <div className="flex min-w-0 flex-col gap-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">2026</p>
            <h1 className="mt-4 max-w-xl text-3xl font-medium tracking-tight text-ink sm:text-4xl md:text-[2.6rem] md:leading-[1.12]">
              {site.headlineV2}
            </h1>
          </div>
          <TopTrack />
        </div>
      </section>

      <WorkSection />
      <TrainingSection />
      <ExperienceSection />
      <AboutSection showDjPhoto={false} />
    </>
  );
}
