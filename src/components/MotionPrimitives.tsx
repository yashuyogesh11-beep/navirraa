"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const subscribe = () => () => {};

// Remembers whether the page transition has mounted on the client so a locale
// change (which remounts the layout) still receives the gradient wash.
let hasMountedPageTransitionOnClient = false;

/**
 * A short fade-and-lift between routes, including language switches (which
 * change the locale segment of the path). The first paint is deliberately not
 * animated: server-rendered content stays visible without JavaScript and the
 * page does not flicker on load. Only client-side route changes animate, and
 * reduced-motion users skip the transform/animation entirely.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isFirstMount] = React.useState(() => {
    if (typeof window === "undefined") return true;
    return !hasMountedPageTransitionOnClient;
  });
  const [initialPathname] = React.useState(pathname);
  const hydrated = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const reduceMotion = useReducedMotion();
  const shouldAnimate = hydrated && !reduceMotion;
  const hasNavigated = !isFirstMount || pathname !== initialPathname;

  React.useEffect(() => {
    hasMountedPageTransitionOnClient = true;
  }, []);

  return (
    <>
      {shouldAnimate && hasNavigated && (
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            aria-hidden="true"
            className="page-wash pointer-events-none fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.64, times: [0, 0.4, 1], ease: "easeInOut" }}
          />
        </AnimatePresence>
      )}
      <motion.div
        key={pathname}
        initial={shouldAnimate ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}

/** Fade-and-rise on first scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-70px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Gentle fade-and-rise for a whole section as it enters the viewport. */
export function SectionReveal({
  children,
  className,
  y = 40,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const groupVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function StaggerGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/** Word-by-word hero headline reveal. The full text stays in the DOM for SEO. */
export function SplitText({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "115%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.85,
                delay: delay + index * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </span>
  );
}

/** Slow vertical drift for dashboard badges. Disabled for reduced motion. */
export function Floating({
  children,
  className,
  slow = false,
}: {
  children: React.ReactNode;
  className?: string;
  slow?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, slow ? -7 : -10, 0] }}
      transition={{
        duration: slow ? 9 : 7,
        repeat: Infinity,
        ease: "easeInOut",
        delay: slow ? 1.2 : 0,
      }}
    >
      {children}
    </motion.div>
  );
}

/** Thin lime reading-progress line pinned to the bottom of the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute inset-x-4 bottom-0 h-[2px] origin-left rounded-full bg-accent-fill"
    />
  );
}
