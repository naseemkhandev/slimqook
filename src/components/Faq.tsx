import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, stagger, inView, easeExpo, blurUp } from "../lib/motion";
import { useParallax } from "../lib/useParallax";

const QA = [
  {
    q: "Comment se déroule une prestation ?",
    a: "Le chef arrive avec les produits, s'installe dans votre cuisine, prépare et assure le service tout au long du repas. Il repart en laissant la cuisine impeccable.",
  },
  {
    q: "Dans quelles zones intervenez-vous ?",
    a: "Paris et toute l'Île-de-France. Pour les événements, nous nous déplaçons partout en France sur demande.",
  },
  {
    q: "Gérez-vous les régimes et allergies ?",
    a: "Oui, chaque menu est adapté à vos contraintes : allergies, intolérances, régimes ou préférences. Rien n'est laissé au hasard.",
  },
  {
    q: "Quel est le budget pour un dîner ?",
    a: "Les menus démarrent autour de 90 € par personne, hors boissons, selon la formule et le nombre de convives.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number>(0);
  const [hover, setHover] = useState<number>(-1);

  // Parallax for both images
  const { ref: wideRef, y: wideY } = useParallax(8);
  const { ref: tallRef, y: tallY } = useParallax(10);

  return (
    <section id="faq" className="bg-white px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* Left: heading + accordion + wide image */}
        <div className="flex flex-col gap-14">
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={inView}
          >
            <motion.h2
              variants={blurUp}
              className="text-3xl font-normal uppercase tracking-tightish text-ink-2 sm:text-4xl"
            >
              Foire aux questions
            </motion.h2>

            <div className="mt-7 flex flex-col gap-3">
              {QA.map((item, i) => {
                const isOpen = open === i;
                const isHover = hover === i;
                return (
                  <motion.div
                    key={item.q}
                    variants={fadeUp}
                    onHoverStart={() => setHover(i)}
                    onHoverEnd={() => setHover((h) => (h === i ? -1 : h))}
                    className="relative border-b border-line"
                  >
                    {/* Animated left indicator */}
                    <motion.span
                      aria-hidden
                      initial={false}
                      animate={{
                        scaleY: isOpen || isHover ? 1 : 0,
                        opacity: isOpen || isHover ? 1 : 0,
                      }}
                      transition={{ duration: 0.45, ease: easeExpo }}
                      className="absolute left-0 top-2 h-[calc(100%-1rem)] w-[2px] origin-top rounded-full bg-ink-2"
                    />
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center gap-4 py-4 text-left"
                    >
                      <motion.span
                        animate={{ x: isOpen || isHover ? 14 : 0 }}
                        transition={{ duration: 0.5, ease: easeExpo }}
                        className="flex-1 text-[17px] font-normal uppercase leading-snug tracking-tightish text-ink-2 sm:text-lg"
                      >
                        {item.q}
                      </motion.span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.4, ease: easeExpo }}
                        className="shrink-0 text-ink-2"
                      >
                        <Plus />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: easeExpo }}
                          className="overflow-hidden"
                        >
                          <motion.p
                            initial={{ y: 8 }}
                            animate={{ y: 0 }}
                            exit={{ y: 8 }}
                            transition={{ duration: 0.5, ease: easeExpo }}
                            className="pb-5 pl-[14px] pr-8 text-[15px] leading-[1.7] tracking-tightish text-ink-2/70"
                          >
                            {item.a}
                          </motion.p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            ref={wideRef}
            initial={{ opacity: 0, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: easeExpo }}
            className="relative h-[240px] overflow-hidden rounded-3xl bg-mist sm:h-[262px]"
          >
            <motion.img
              style={{ y: wideY }}
              src="/images/service.jpg"
              alt="Atelier culinaire"
              className="absolute inset-0 h-full w-full scale-[1.16] object-cover will-change-transform"
            />
          </motion.div>
        </div>

        {/* Right: tall image */}
        <motion.div
          ref={tallRef}
          initial={{ opacity: 0, scale: 1.06 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: easeExpo }}
          className="relative min-h-[420px] overflow-hidden rounded-3xl bg-mist lg:min-h-full"
        >
          <motion.img
            style={{ y: tallY }}
            src="/images/omakase.jpg"
            alt="Dressage en cuisine"
            className="absolute inset-0 h-full w-full scale-[1.18] object-cover will-change-transform"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Plus() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
