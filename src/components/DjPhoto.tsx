import Image from "next/image";

const WIDTH = 1400;
const HEIGHT = 933;

type DjPhotoProps = {
  caption: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  fillHeight?: boolean;
};

export function DjPhoto({ caption, sizes, className = "", priority = false, fillHeight = false }: DjPhotoProps) {
  return (
    <figure className={`${fillHeight ? "lg:h-full" : ""} ${className}`.trim()}>
      <div
        className={`overflow-hidden rounded-3xl border border-line bg-panel ${
          fillHeight ? "lg:flex lg:h-full lg:flex-col" : ""
        }`}
      >
        <Image
          src="/images/dj-set.jpg"
          alt="Me DJing outdoors on Pioneer CDJs"
          width={WIDTH}
          height={HEIGHT}
          sizes={sizes}
          priority={priority}
          style={fillHeight ? undefined : { height: "auto" }}
          className={fillHeight ? "h-auto w-full lg:h-full lg:min-h-0 lg:flex-1 lg:object-cover" : "w-full"}
        />
        <figcaption className="border-t border-line px-4 py-3 font-mono text-[11px] leading-5 tracking-[0.12em] text-meta">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}
