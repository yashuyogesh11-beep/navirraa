export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export const section = "py-14 sm:py-20 lg:py-24";

export const eyebrow =
  "inline-flex w-fit items-center gap-2 rounded-full border border-accent/15 bg-accent-fill/20 px-3.5 py-1.5 font-body text-eyebrow uppercase text-accent";

export const buttonPrimary =
  "btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-text px-6 py-3.5 text-small font-semibold text-white shadow-[0_18px_34px_-20px_rgba(10,12,9,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_24px_44px_-22px_rgba(10,12,9,0.85)]";

export const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-text/12 bg-white/70 px-6 py-3.5 text-small font-semibold text-text shadow-[0_12px_30px_-24px_rgba(10,12,9,0.5)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-text/25 hover:bg-white";

export const buttonLime =
  "btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-accent-fill px-6 py-3.5 text-small font-semibold text-on-accent shadow-[0_18px_36px_-20px_rgba(120,160,20,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-fill-hover";

export const buttonQuiet =
  "group inline-flex items-center gap-1.5 text-small font-semibold text-accent transition-colors duration-200 hover:text-accent-dark";

export const card =
  "relative rounded-card border border-border/80 bg-white/80 p-6 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-fill/70 hover:shadow-raised";

export const cardStatic =
  "relative rounded-card border border-border/80 bg-white/80 p-6 shadow-card backdrop-blur-sm";

export const input =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-body text-text shadow-[inset_0_1px_2px_rgba(10,12,9,0.03)] transition-colors placeholder:text-text-subtle/70 hover:border-text/20 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-fill/50";

export const label = "flex flex-col gap-2 text-small font-medium text-text-muted";

export const badge =
  "inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/15 bg-accent-tint px-3 py-1 text-label uppercase text-accent";

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
