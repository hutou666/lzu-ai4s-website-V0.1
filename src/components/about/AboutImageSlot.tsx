import Image from "next/image";

export interface AboutImageConfig {
  id: string;
  label: string;
  alt: string;
  caption?: string;
  /** 放入 public 下的图片路径，如 /assets/about/hero.jpg */
  src?: string;
  aspect?: string;
}

interface AboutImageSlotProps {
  image: AboutImageConfig;
  dark?: boolean;
  className?: string;
  priority?: boolean;
}

export function AboutImageSlot({
  image,
  dark = false,
  className = "",
  priority = false,
}: AboutImageSlotProps) {
  const aspect = image.aspect ?? "aspect-[16/10]";

  if (!image.src) return null;

  return (
    <figure className={className}>
      <div className={`relative overflow-hidden rounded-xl ${aspect}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          unoptimized
          sizes="(min-width: 960px) 48vw, 92vw"
          className="object-contain"
        />
      </div>
      {image.caption && (
        <figcaption
          className={`photo-caption ${dark ? "text-white/65" : "text-ink-muted"}`}
        >
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}
