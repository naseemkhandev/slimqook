import { motion, useTransform, useSpring } from "framer-motion";
import { blurUp, stagger, inView, easeExpo } from "../lib/motion";
import { useParallax } from "../lib/useParallax";
import { AnimatedHeading, PillButton } from "./ui";

const COLS = [
  {
    title: "Produits d'exception",
    body: "Une sélection rigoureuse, du marché à l'assiette, au plus près des saisons.",
  },
  {
    title: "Menu sur-mesure",
    body: "Une carte composée pour vous, selon la saison, vos envies et vos contraintes.",
  },
  {
    title: "Service complet",
    body: "Courses, cuisine, service et vaisselle : vous n'avez à penser à rien.",
  },
];

export default function Concept() {
  // Track the whole section for the giant word + background parallax.
  const { ref, scrollYProgress } = useParallax<HTMLElement>(8);

  // Smooth the raw scroll progress so every scrubbed value glides.
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.4,
  });

  // Giant word: faster horizontal scrub, subtle scale + fade + blur through scroll.
  const wordXraw = useTransform(progress, [0, 1], ["22%", "-22%"]);
  const wordX = useSpring(wordXraw, { stiffness: 120, damping: 30, mass: 0.3 });
  const wordScale = useTransform(progress, [0, 0.5, 1], [1.18, 1, 1.18]);
  const wordOpacity = useTransform(progress, [0, 0.5, 1], [0.32, 0.6, 0.32]);
  const wordBlur = useTransform(progress, [0, 0.5, 1], [6, 0, 6]);
  const wordFilter = useTransform(wordBlur, (b) => `blur(${b}px)`);

  // Background image: zoom + vertical drift on scroll.
  // Drift is ±8%, so the image stays scaled ≥1.28 (≥14% headroom per side)
  // at every scroll position — edges never expose the band behind it.
  const imgY = useTransform(progress, [0, 1], ["-8%", "8%"]);
  const imgScale = useTransform(progress, [0, 1], [1.34, 1.28]);

  return (
    <section id="concept" ref={ref} className="relative bg-white">
      {/* Visual band — sticky pin keeps the giant word elegantly in frame */}
      <div className="relative h-[62vh] min-h-[420px] w-full overflow-hidden">
        <div className="sticky top-0 h-[62vh] min-h-[420px] w-full overflow-hidden">
          <motion.img
            style={{ y: imgY, scale: imgScale }}
            src="/images/service.jpg"
            alt="Service en salle"
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-black/30" />

          {/* Giant engraved word */}
          <motion.span
            style={{
              x: wordX,
              scale: wordScale,
              opacity: wordOpacity,
              filter: wordFilter,
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[26vw] font-normal leading-none tracking-display text-white mix-blend-overlay will-change-transform"
          >
            CONCEPT
          </motion.span>

          {/* fade into white */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-transparent to-white" />
        </div>
      </div>

      {/* Text block */}
      <div className="relative z-10 mx-auto -mt-24 max-w-7xl px-6 pb-24 sm:px-10 sm:pb-32">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <AnimatedHeading
            lines={["Notre approche."]}
            className="text-4xl font-normal tracking-display text-ink sm:text-5xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.8, ease: easeExpo, delay: 0.1 }}
          >
            <PillButton variant="dark" href="#chef">
              Rencontrer le chef
            </PillButton>
          </motion.div>
        </div>

        {/* divider — draws in from the left */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={inView}
          transition={{ duration: 1.2, ease: easeExpo }}
          className="my-9 h-px w-full origin-left bg-ink/15"
        />

        <motion.div
          variants={stagger(0.16)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10"
        >
          {COLS.map((c) => (
            <motion.div key={c.title} variants={blurUp}>
              <h3 className="text-2xl font-normal tracking-display text-ink">
                {c.title}
              </h3>
              <p className="mt-2 max-w-[34ch] text-[17px] leading-relaxed tracking-tightish text-ink/60">
                {c.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
