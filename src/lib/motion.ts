import type { Variants, Transition } from "framer-motion";

/** Apple-style easing — long, soft deceleration */
export const easeExpo: Transition["ease"] = [0.16, 1, 0.3, 1];

/** Fade + rise, used for almost every block on scroll-in */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeExpo },
  },
};

/** Soft scale-in for media / cards */
export const fadeScale: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: easeExpo },
  },
};

/** Parent that staggers its children */
export const stagger = (gap = 0.1, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: gap, delayChildren: delay },
  },
});

/** Words/letters sliding up from a clipped baseline */
export const lineUp: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 1, ease: easeExpo },
  },
};

/** Common viewport config — fire once, slightly before fully in view */
export const inView = { once: true, amount: 0.3, margin: "0px 0px -10% 0px" };

/** Softer viewport for big media — triggers a touch earlier */
export const inViewSoft = { once: true, amount: 0.2, margin: "0px 0px -5% 0px" };

/** Blur + rise — cinematic reveal for headings / media */
export const blurUp: Variants = {
  hidden: { opacity: 0, y: 44, filter: "blur(14px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: easeExpo },
  },
};

/** Scale-down settle — element arrives slightly oversized then locks in */
export const zoomSettle: Variants = {
  hidden: { opacity: 0, scale: 1.12 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: easeExpo },
  },
};

/**
 * Reliable media reveal — opacity + gentle scale settle. Use this for images
 * instead of clip-path reveals (clip-path proved unreliable here and could
 * leave media hidden). Pair with `viewport={{ once: true, amount: 0.2 }}`.
 */
export const mediaReveal: Variants = {
  hidden: { opacity: 0, scale: 1.06 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1, ease: easeExpo },
  },
};
