import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import { fadeScale, stagger, inView, inViewSoft, easeExpo, lineUp } from "../lib/motion";
import { PillButton, ArrowUpRight } from "./ui";

type Card = {
  img: string;
  label: string;
  title: string[];
  /** Per-card parallax depth (px) — slightly different so the grid feels layered */
  depth: number;
};

const CARDS: Card[] = [
  {
    img: "/images/omakase.jpg",
    label: "Private Dinner",
    title: ["An exceptional meal,", "at your home."],
    depth: 40,
  },
  {
    img: "/images/service.jpg",
    label: "Reception",
    title: ["Entertaining", "without hassle."],
    depth: 64,
  },
  {
    img: "/images/chef-stove.jpg",
    label: "Event",
    title: ["Custom-made,", "up to standard."],
    depth: 52,
  },
];

/** Spring config shared by the pointer-driven tilt */
const tiltSpring = { stiffness: 220, damping: 18, mass: 0.5 };

function ServiceCard({ card }: { card: Card }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Per-card scroll parallax on the image — over-sized so it never reveals edges.
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imgYRaw = useTransform(
    scrollYProgress,
    [0, 1],
    [card.depth, -card.depth],
  );
  const imgY = useSpring(imgYRaw, { stiffness: 120, damping: 30, mass: 0.4 });

  // Pointer-driven 3D tilt (only on devices with a fine pointer / hover).
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotX = useSpring(useTransform(py, [0, 1], [7, -7]), tiltSpring);
  const rotY = useSpring(useTransform(px, [0, 1], [-9, 9]), tiltSpring);
  // Glare follows the cursor for a premium glass sheen.
  const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(py, [0, 1], ["0%", "100%"]);
  const glare = useTransform(
    [glareX, glareY] as [MotionValue<string>, MotionValue<string>],
    ([xv, yv]: string[]) =>
      `radial-gradient(420px circle at ${xv} ${yv}, rgba(255,255,255,0.35), transparent 60%)`,
  );

  function handlePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function handlePointerLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.article
      ref={cardRef}
      variants={fadeScale}
      whileHover="hover"
      initial="rest"
      animate="rest"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}
      className="group relative h-[460px] cursor-pointer overflow-hidden rounded-[28px] [transform-style:preserve-3d] will-change-transform"
    >
      {/* Parallaxed, hover-zoomed image. Wrapper carries scroll-Y, inner carries hover scale.
          Wrapper is over-sized by 96px top & bottom — comfortably more than the max
          parallax travel (±64px), so card background never shows at the edges. */}
      <motion.div
        style={{ y: imgY }}
        className="absolute -inset-y-24 inset-x-0 will-change-transform"
      >
        <motion.img
          src={card.img}
          alt={card.title.join(" ")}
          variants={{ rest: { scale: 1.05 }, hover: { scale: 1.13 } }}
          transition={{ duration: 0.9, ease: easeExpo }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/45" />
      <motion.div
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 bg-black/15"
      />

      {/* Cursor-following glass glare (mouse only — invisible at rest) */}
      <motion.div
        aria-hidden
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{ background: glare }}
      />

      <div
        className="absolute left-8 top-8 text-white"
        style={{ transform: "translateZ(40px)" }}
      >
        <p className="text-[17px] font-medium tracking-tightish text-white/90">
          {card.label}
        </p>
        <h3 className="mt-2 text-[26px] font-medium leading-tight tracking-tightish">
          {card.title.map((t, i) => (
            <span key={i} className="block">
              {t}
            </span>
          ))}
        </h3>
      </div>

      <motion.div
        variants={{
          rest: { scale: 1, rotate: 0 },
          hover: { scale: 1.1, rotate: 45 },
        }}
        transition={{ duration: 0.5, ease: easeExpo }}
        style={{ transform: "translateZ(50px)" }}
        className="absolute bottom-5 right-6 flex h-10 w-10 items-center justify-center rounded-[18px] border border-white/30 bg-white/10 text-white backdrop-blur-md"
      >
        <ArrowUpRight className="h-[18px] w-[18px]" />
      </motion.div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="prestations" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Word-reveal heading — each word clips up from its baseline */}
        <motion.h2
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={inViewSoft}
          className="flex flex-wrap justify-center gap-x-[0.28em] text-center text-4xl font-normal tracking-display text-ink sm:text-5xl"
        >
          {"Our services.".split(" ").map((word, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <motion.span className="inline-block" variants={lineUp}>
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto mt-4 max-w-xl text-center text-[17px] leading-relaxed tracking-tightish text-ink/55"
        >
          From intimate dinners to grand receptions, your chef composes and
          orchestrates every moment.
        </motion.p>

        <motion.div
          variants={stagger(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CARDS.map((c) => (
            <ServiceCard key={c.label} card={c} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 0.8, ease: easeExpo }}
          className="mt-14 flex justify-center"
        >
          <PillButton variant="dark" href="#contact">
            Request a quote
          </PillButton>
        </motion.div>
      </div>
    </section>
  );
}
