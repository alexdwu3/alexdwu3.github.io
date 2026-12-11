import Image from "next/image";

const WIDTH = 1400;
const HEIGHT = 933;

type DjPhotoProps = {
  caption: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function DjPhoto({ caption, sizes, className = "", priority = false }: DjPhotoProps) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-3xl border border-line bg-panel">
        <Image
          src="/images/dj-set.jpg"
          alt="Alex DJing outdoors on Pioneer CDJs"
          width={WIDTH}
          height={HEIGHT}
          sizes={sizes}
          priority={priority}
          style={{ height: "auto" }}
          className="w-full"
        />
        <figcaption className="border-t border-line px-4 py-3 font-mono text-[11px] leading-5 tracking-[0.14em] text-meta uppercase">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}
