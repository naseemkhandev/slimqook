import { motion, useTransform } from "framer-motion";
import {
  blurUp,
  stagger,
  lineUp,
  inView,
  easeExpo,
} from "../lib/motion";
import { useParallax } from "../lib/useParallax";
import { PillButton } from "./ui";

const HEADING_LINES = ["Une signature,", "une obsession", "du détail."];

export default function SplitConcept() {
  // Parallax for the inner image
  const { ref, y: imgY, scrollYProgress } = useParallax(11);

  // Floating "Le chef" badge parallaxes a little harder than the image
  const badgeY = useTransform(scrollYProgress, [0, 1], ["28%", "-28%"]);

  return (
    <section id="chef" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="order-2 lg:order-1"
        >
          <motion.p
            variants={blurUp}
            className="text-2xl font-medium leading-tight tracking-tightish text-ink/80"
          >
            Le chef
          </motion.p>

          {/* Heading reveals line-by-line from a clipped baseline */}
          <h2 className="mt-2 text-5xl font-normal leading-[1.05] tracking-display text-ink sm:text-6xl">
            {HEADING_LINES.map((line) => (
              <span
                key={line}
                className="block overflow-hidden pb-[0.06em]"
              >
                <motion.span variants={lineUp} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            variants={blurUp}
            className="mt-6 max-w-md text-[17px] leading-relaxed tracking-tightish text-ink/60"
          >
            Formé dans de belles maisons, votre chef met la même exigence dans
            chaque assiette — au service de vos moments les plus précieux, et de
            la table que vous rêvez d'offrir.
          </motion.p>

          <motion.div variants={blurUp} className="mt-7">
            <PillButton variant="dark" href="#contact">
              Réserver une date
            </PillButton>
          </motion.div>
        </motion.div>

        {/* Image — opacity + scale reveal */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 1.06 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: easeExpo }}
          className="relative order-1 h-[420px] overflow-hidden rounded-[28px] [transform-origin:50%_50%] will-change-transform sm:h-[560px] lg:order-2 lg:h-[640px]"
        >
          <motion.img
            style={{ y: imgY }}
            src="/images/chef-stove.jpg"
            alt="Chef en pleine préparation"
            className="absolute inset-0 h-full w-full scale-[1.18] object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />

          {/* Floating caption that parallaxes over the image */}
          <motion.div
            style={{ y: badgeY }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={inView}
            transition={{ duration: 0.9, ease: easeExpo, delay: 0.5 }}
            className="pointer-events-none absolute bottom-6 left-6 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium tracking-tightish text-white backdrop-blur-md"
          >
            Le chef · en cuisine
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
