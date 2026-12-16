import Image from "next/image";
import { Check } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { serviceImages, type ImageAsset } from "@/lib/images";
import { cx } from "@/lib/ui";

export type VisualKind = "billing" | "web" | "automation";

/**
 * A responsive image inside a fixed-ratio frame. Used for the illustrative
 * product mockups, so every visual keeps its composition on any screen.
 */
export function MediaImage({
  asset,
  ratio = "4 / 3",
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw",
  className,
  imageClassName,
  priority = false,
}: {
  asset: ImageAsset;
  ratio?: string;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <div className={cx("media-frame", className)} style={{ aspectRatio: ratio }}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cx("media-image", imageClassName)}
      />
    </div>
  );
}

/**
 * Illustrative service visual. These are designed mockups, not screenshots of
 * a live product. The `variant` selects a denser composition for interior pages.
 */
export function VisualPanel({
  kind,
  variant = "home",
  sizes = "(min-width: 1024px) 34vw, (min-width: 640px) 46vw, 92vw",
  className,
}: {
  kind: VisualKind;
  variant?: "home" | "page";
  sizes?: string;
  className?: string;
}) {
  const asset = serviceImages[kind][variant];
  return (
    <figure className={cx("viz-panel", className)}>
      <div className="viz-media">
        <Image src={asset.src} alt={asset.alt} fill sizes={sizes} className="media-image" />
      </div>
    </figure>
  );
}

/** A plain before/after comparison that explains the value of the right tool. */
export function BeforeAfter({ dict }: { dict: Dictionary["servicesPage"]["beforeAfter"] }) {
  return (
    <StaggerGroup className="grid gap-5 md:grid-cols-2">
      <StaggerItem>
        <div className="relative h-full overflow-hidden rounded-card border border-border bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-text-subtle/40" aria-hidden="true" />
            <p className="text-label uppercase text-text-subtle">{dict.beforeTitle}</p>
          </div>
          <ul className="mt-6 flex flex-col gap-4">
            {dict.before.map((item) => (
              <li key={item} className="flex items-start gap-3 text-body text-text-muted">
                <span className="ba-mark ba-mark-before" aria-hidden="true">–</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </StaggerItem>
      <StaggerItem>
        <div className="relative h-full overflow-hidden rounded-card border border-accent/20 bg-gradient-to-br from-accent-tint to-white p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent-fill" aria-hidden="true" />
            <p className="text-label uppercase text-accent">{dict.afterTitle}</p>
          </div>
          <ul className="mt-6 flex flex-col gap-4">
            {dict.after.map((item) => (
              <li key={item} className="flex items-start gap-3 text-body font-medium text-text">
                <span className="ba-mark ba-mark-after" aria-hidden="true">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <span className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-fill/30 blur-2xl" aria-hidden="true" />
        </div>
      </StaggerItem>
    </StaggerGroup>
  );
}
