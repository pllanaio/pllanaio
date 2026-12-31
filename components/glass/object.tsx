import Image from "next/image";
import type { Shape } from "./geometry";

// A rendered first frame reserves the same space before hydration, when
// WebGL is unavailable and for visitors who prefer reduced motion.
export function GlassObject({ shape, hero = false, preload = true, compact = false }: {
  shape: Shape;
  hero?: boolean;
  preload?: boolean;
  compact?: boolean;
}) {
  const src = `/home/${shape}.avif`;
  const small = shape === "orb" || shape === "loop"
    ? `/home/${shape}-${shape === "loop" && !hero ? "mobile" : "small"}.avif`
    : undefined;
  // Compact heroes hide the glass at 600px and below. Let the browser skip
  // that image entirely on phones, including its preload.
  const media = compact ? "(width > 600px)" : undefined;
  return (
    <span className="glass-object" data-shape={shape} aria-hidden="true">
      {hero && preload && small && <link rel="preload" as="image" href={small} media={compact ? "(600px < width <= 840px)" : "(width <= 840px)"} fetchPriority="high" />}
      {hero && preload && <link rel="preload" as="image" href={src} media={small ? "(width > 840px)" : media} fetchPriority="high" />}
      <picture>
        {small && <source media="(width <= 840px)" srcSet={small} />}
        <Image src={src} alt="" width={512} height={512} unoptimized
          loading={hero && !compact ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"} />
      </picture>
      <canvas width={1} height={1} />
    </span>
  );
}
