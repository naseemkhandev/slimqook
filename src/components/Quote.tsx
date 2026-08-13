import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { inView, easeExpo } from "../lib/motion";
import { useParallax } from "../lib/useParallax";

const TEXT =
  "We felt like we were dining at a great restaurant, without leaving our living room. An evening our guests are still talking about.";

export default function Quote() {
  const words = TEXT.split(" ");

  // Drives the word-by-word scrub. Progress is ~0 when the section enters
  // and ~1 when it leaves; the per-word windows pack the whole cascade into
  // the first ~0.6 of progress so every word is lit well before it exits.
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  // Image parallax + clip reveal
  const { ref: imgRef, y: imgY } = useParallax(12);

  // A large quotation-mark motif that drifts with scroll
  const { scrollYProgress: markProgress } = useScroll({
    target: textRef,
    offset: ["start end", "end start"],
  });
  const markY = useTransform(markProgress, [0, 1], ["18%", "-18%"]);
  const markOpacity = useTransform(markProgress, [0, 0.3, 1], [0, 0.06, 0.02]);

  return (
    <section className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
        <div className="relative flex flex-col items-center gap-5">
          {/* Oversized quotation-mark motif */}
          <motion.span
            aria-hidden
            style={{ y: markY, opacity: markOpacity }}
            className="pointer-events-none absolute -top-16 left-1/2 -z-0 -translate-x-1/2 select-none font-poppins text-[220px] leading-none text-ink sm:text-[300px]"
          >
            &ldquo;
          </motion.span>

          <p
            ref={textRef}
            className="relative z-10 max-w-[34ch] text-center font-poppins text-lg font-medium leading-relaxed tracking-tightish text-ink sm:text-xl"
          >
            {words.map((w, i) => (
              <Word
                key={i}
                progress={smooth}
                index={i}
                total={words.length}
              >
                {w}
              </Word>
            ))}
          </p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.7, ease: easeExpo, delay: 0.2 }}
            className="relative z-10 text-sm font-medium tracking-tightish text-navy"
          >
            Camille &amp; Antoine — Private Dinner, Paris
          </motion.p>
        </div>

        <motion.div
          ref={imgRef}
          initial={{ opacity: 0, scale: 1.06 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: easeExpo }}
          className="relative h-[300px] w-full overflow-hidden rounded-3xl bg-mist sm:h-[384px]"
        >
          <motion.img
            style={{ y: imgY, scale: 1.2 }}
            src="/images/omakase.jpg"
            alt="The SlimQook experience"
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Word({
  progress,
  index,
  total,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  children: string;
}) {
  // Each word lights up as scroll progress passes its slot. The windows are
  // compressed into the first ~0.6 of progress so the whole sentence — final
  // words included — completes comfortably before the section scrolls away.
  const start = (index / total) * 0.5;
  const end = Math.min(start + 0.18, 0.6);
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  const blur = useTransform(progress, [start, end], [6, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);

  return (
    <motion.span style={{ opacity, filter }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
}
