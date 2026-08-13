import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { easeExpo, lineUp, stagger } from "../lib/motion";
import { PillButton } from "./ui";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Smooth the raw scroll progress so every layer drifts buttery-soft.
  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  // Multi-layer parallax — photo, glow and content all move at different speeds.
  const imgY = useTransform(p, [0, 1], ["0%", "20%"]);
  const imgScale = useTransform(p, [0, 1], [1.08, 1.24]);
  const glowY = useTransform(p, [0, 1], ["0%", "-44%"]);
  const glowScale = useTransform(p, [0, 1], [1, 1.35]);
  const contentY = useTransform(p, [0, 1], ["0%", "-34%"]);

  // Scroll-linked exit — content drifts up, fades and blurs as you leave.
  const fade = useTransform(p, [0, 0.65, 0.9], [1, 1, 0]);
  const contentBlur = useTransform(p, [0, 0.55, 1], ["blur(0px)", "blur(0px)", "blur(10px)"]);

  // Gentle vignette that breathes in as you scroll, deepening the exit.
  const vignette = useTransform(p, [0, 1], [0.2, 0.55]);

  return (
    <section
      ref={ref}
      id="top"
      className="grain relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink"
    >
      {/* Photo + parallax */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Chef dressant une assiette dans une cuisine d'exception"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Legibility gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

      {/* Scroll-reactive vignette — pulls focus inward on exit */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: vignette,
          background:
            "radial-gradient(120% 90% at 50% 40%, transparent 45%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* Animated lamp glow — echoes the pendant light, parallaxes + breathes */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-[6%] top-[8%] h-72 w-72 rounded-full will-change-transform"
        style={{
          y: glowY,
          scale: glowScale,
          background:
            "radial-gradient(circle, rgba(255,196,120,0.55) 0%, rgba(255,170,80,0.12) 45%, transparent 70%)",
        }}
      >
        <motion.div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,220,170,0.5) 0%, transparent 65%)",
          }}
          animate={{ opacity: [0.55, 0.95, 0.55], scale: [1, 1.08, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Ambient floating embers / steam motes near the lamp — classy, sparse */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[4%] top-[6%] hidden h-96 w-80 sm:block"
      >
        {[
          { left: "18%", size: 6, dur: 9, delay: 0, drift: 26 },
          { left: "46%", size: 4, dur: 11, delay: 1.6, drift: -20 },
          { left: "68%", size: 5, dur: 10, delay: 3.1, drift: 18 },
          { left: "33%", size: 3, dur: 13, delay: 4.4, drift: -14 },
          { left: "58%", size: 4, dur: 12, delay: 2.2, drift: 22 },
        ].map((m, i) => (
          <motion.span
            key={i}
            className="absolute bottom-0 rounded-full bg-amber-200/70 blur-[1px] will-change-transform"
            style={{ left: m.left, width: m.size, height: m.size }}
            animate={{
              y: [40, -150],
              x: [0, m.drift, 0],
              opacity: [0, 0.8, 0],
              scale: [0.6, 1, 0.4],
            }}
            transition={{
              duration: m.dur,
              repeat: Infinity,
              ease: "easeInOut",
              delay: m.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: fade, filter: contentBlur }}
        className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl flex-col items-start gap-5 px-6 pb-20 will-change-transform sm:px-10 sm:pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeExpo, delay: 0.9 }}
          className="flex items-center gap-2 text-[13px] font-medium tracking-tightish text-white/75"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          Chef privé · à domicile
        </motion.div>

        <motion.h1
          variants={stagger(0.12, 0.5)}
          initial="hidden"
          animate="show"
          className="relative max-w-[16ch] text-[12vw] font-medium leading-[0.98] tracking-display text-white sm:text-6xl lg:text-7xl"
        >
          {["Un grand chef,", "à votre table."].map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.05em]">
              <motion.span className="block" variants={lineUp}>
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easeExpo, delay: 1 }}
          className="max-w-md text-base font-medium leading-relaxed tracking-tightish text-white/85 sm:text-lg"
        >
          Menus sur-mesure, produits d'exception et service complet : le
          restaurant vient à vous.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easeExpo, delay: 1.15 }}
        >
          <PillButton variant="light" href="#contact">
            Réserver votre chef
          </PillButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        style={{ opacity: fade }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/40 p-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-white"
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
