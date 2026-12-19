const HEADER_GAP = 16;

let activeFrame: number | null = null;

function cancelActiveScroll() {
  if (activeFrame !== null) {
    cancelAnimationFrame(activeFrame);
    activeFrame = null;
  }
}

function getDocumentTop(element: HTMLElement): number {
  // Sum layout offsets rather than bounding rects so entrance transforms on the
  // page wrapper do not skew the destination while a route is still animating.
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

/**
 * Scrolls a section into view below the floating sticky header.
 * Uses a short eased animation for in-page jumps and jumps instantly for
 * cross-page arrivals or when the visitor prefers reduced motion.
 */
export function scrollToSection(id: string, { smooth = true }: { smooth?: boolean } = {}) {
  if (typeof window === "undefined") return;

  const element = document.getElementById(id);
  if (!element) return;

  cancelActiveScroll();

  const header = document.querySelector<HTMLElement>("[data-site-header]");
  const headerOffset = (header?.getBoundingClientRect().height ?? 80) + HEADER_GAP;
  const startY = window.scrollY;
  const targetY = Math.max(0, Math.round(getDocumentTop(element) - headerOffset));
  const distance = targetY - startY;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!smooth || prefersReduced || Math.abs(distance) < 2) {
    window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });
    return;
  }

  const duration = Math.min(820, Math.max(460, Math.abs(distance) * 0.45));
  const startTime = performance.now();
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const stop = () => {
    cancelActiveScroll();
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
  };

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const currentY = startY + distance * easeInOutCubic(progress);
    window.scrollTo({ top: currentY, left: 0, behavior: "instant" as ScrollBehavior });

    if (progress < 1) {
      activeFrame = requestAnimationFrame(step);
    } else {
      activeFrame = null;
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    }
  };

  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  activeFrame = requestAnimationFrame(step);
}
