import Image from "next/image";
import type { Shape } from "./geometry";

// A rendered first frame reserves the same space before hydration, when
// WebGL is unavailable and for visitors who prefer reduced motion.
export function GlassObject({ shape, hero = false, preload = true }: {
  shape: Shape;
  hero?: boolean;
  preload?: boolean;
}) {
  const src = `/home/${shape}.avif`;
  const small = shape === "orb" || shape === "loop"
    ? `/home/${shape}-${shape === "loop" && !hero ? "mobile" : "small"}.avif`
    : undefined;
  return (
    <span className="glass-object" data-shape={shape} aria-hidden="true">
      {hero && preload && small && <link rel="preload" as="image" href={small} media="(width <= 840px)" fetchPriority="high" />}
      {hero && preload && <link rel="preload" as="image" href={src} media={small ? "(width > 840px)" : undefined} fetchPriority="high" />}
      <picture>
        {small && <source media="(width <= 840px)" srcSet={small} />}
        <Image src={src} alt="" width={512} height={512} unoptimized
          loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"} />
      </picture>
      <canvas width={1} height={1} />
    </span>
  );
}
