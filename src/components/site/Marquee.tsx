import { cn } from "@/lib/utils";

/*
 * Marquees only move on tablet/desktop with a fine pointer and no
 * reduced-motion preference. On phones, touch screens and reduced motion the
 * same items render once, as a static wrapped row (no infinite animation).
 */
const staticTrack =
  "max-md:w-auto max-md:flex-wrap max-md:animate-none pointer-coarse:w-auto pointer-coarse:flex-wrap pointer-coarse:animate-none motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:animate-none";
const loopCopy = "max-md:hidden pointer-coarse:hidden motion-reduce:hidden";

/** Horizontal text marquee (duplicated track for a seamless loop on desktop). */
export function TextMarquee({
  items,
  className,
  fast,
}: {
  items: readonly string[];
  className?: string;
  fast?: boolean;
}) {
  const row = (copy: boolean) =>
    items.map((item, i) => (
      <span
        key={`${copy ? "b" : "a"}-${item}-${i}`}
        aria-hidden={copy || undefined}
        className={cn("flex shrink-0 items-center gap-6 pr-6 md:gap-8 md:pr-8", copy && loopCopy)}
      >
        <span className="font-display text-lg tracking-tight md:text-3xl">{item}</span>
        <span className="text-accent" aria-hidden="true">
          ◆
        </span>
      </span>
    ));
  return (
    <div className={cn("group relative overflow-hidden border-y border-hairline py-5", className)}>
      <div
        className={cn(
          "marquee-track gap-y-2 px-5 md:px-0 md:group-hover:[animation-play-state:paused]",
          fast && "marquee-fast",
          staticTrack,
        )}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** Horizontal image strip; static, swipeable row on phones / touch / reduced motion. */
export function ImageMarquee({ images }: { images: { src: string; alt: string }[] }) {
  const row = (copy: boolean) =>
    images.map((img, i) => (
      <figure
        key={`${copy ? "b" : "a"}-${img.src}-${i}`}
        aria-hidden={copy || undefined}
        className={cn("mr-4 w-[68vw] shrink-0 snap-start overflow-hidden rounded-[4px] md:w-[34vw]", copy && loopCopy)}
      >
        <img
          src={img.src}
          alt={copy ? "" : img.alt}
          loading="lazy"
          decoding="async"
          className="aspect-4/3 w-full object-cover"
        />
      </figure>
    ));
  return (
    <div className="group relative snap-x snap-mandatory overflow-x-auto py-2 md:pointer-fine:snap-none md:pointer-fine:overflow-hidden">
      <div
        className={cn(
          "marquee-track md:group-hover:[animation-play-state:paused]",
          "max-md:animate-none pointer-coarse:animate-none motion-reduce:animate-none",
        )}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
