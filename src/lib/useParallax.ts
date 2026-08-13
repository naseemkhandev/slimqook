import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

/**
 * Scroll-linked parallax for a section. Attach `ref` to the element you
 * want to track, then bind the returned motion values to children.
 *
 *   const { ref, y, scrollYProgress } = useParallax(14);
 *   <section ref={ref}><motion.img style={{ y }} /></section>
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  distancePct = 12,
  offset: [string, string] = ["start end", "end start"],
) {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // @ts-expect-error framer accepts string offsets at runtime
    offset,
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${distancePct}%`, `-${distancePct}%`],
  );
  return { ref, y, scrollYProgress };
}
