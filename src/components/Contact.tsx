import { useState } from "react";
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, stagger, inView, easeExpo } from "../lib/motion";
import { AnimatedHeading, ArrowUpRight } from "./ui";

const OCCASIONS = ["Dîner privé", "Réception", "Événement", "Autre"];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);

  return (
    <section id="contact" className="bg-white px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left: pitch + details */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.6 }}
            className="text-sm font-medium uppercase tracking-[0.04em] text-ink/45"
          >
            Réservation
          </motion.span>
          <AnimatedHeading
            lines={["Réservez", "votre chef."]}
            className="mt-3 text-5xl font-normal leading-[1.02] tracking-display text-ink sm:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 max-w-md text-[17px] leading-relaxed tracking-tightish text-ink/60"
          >
            Parlez-nous de votre projet. Nous revenons vers vous sous 24 h avec
            une proposition de menu et un devis sur-mesure.
          </motion.p>

          <motion.ul
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="mt-10 flex flex-col gap-3"
          >
            {[
              { label: "hello@slimqook.com", href: "mailto:hello@slimqook.com" },
              { label: "+33 1 88 88 88 88", href: "tel:+33188888888" },
              { label: "WhatsApp Business", href: "#" },
            ].map((c) => (
              <motion.li key={c.label} variants={fadeUp}>
                <a
                  href={c.href}
                  className="group inline-flex items-center gap-2 text-lg font-medium tracking-tightish text-ink transition-opacity hover:opacity-60"
                >
                  {c.label}
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Right: form card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 0.9, ease: easeExpo }}
          className="lg:pl-2"
        >
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full min-h-[420px] flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 16 }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                    <path
                      d="M5 12.5l4 4 10-10"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
                <h3 className="mt-5 text-2xl font-medium tracking-display text-ink">
                  Demande envoyée
                </h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ink/55">
                  Merci ! Le chef vous recontacte sous 24 h pour affiner votre
                  menu.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="flex flex-col gap-5"
              >
                <Field label="Nom complet" htmlFor="name">
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Votre nom"
                    className={inputCls}
                  />
                </Field>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Email" htmlFor="email">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="vous@email.com"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Date souhaitée" htmlFor="date">
                    <input id="date" name="date" type="date" className={inputCls} />
                  </Field>
                </div>

                {/* Occasion selector */}
                <div>
                  <span className="mb-2 block text-sm font-medium tracking-tightish text-ink/70">
                    Occasion
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {OCCASIONS.map((o) => (
                      <button
                        key={o}
                        type="button"
                        onClick={() => setOccasion(o)}
                        className={[
                          "rounded-full px-4 py-2 text-sm font-medium tracking-tightish transition-colors",
                          occasion === o
                            ? "bg-ink text-white"
                            : "bg-transparent text-ink/70 ring-1 ring-ink/15 hover:ring-ink/40",
                        ].join(" ")}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>

                <Field label="Votre projet" htmlFor="msg">
                  <textarea
                    id="msg"
                    name="msg"
                    rows={3}
                    placeholder="Nombre de convives, envies, lieu…"
                    className={`${inputCls} resize-none`}
                  />
                </Field>

                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium tracking-tightish text-white transition-colors hover:bg-black"
                >
                  Envoyer la demande
                  <ArrowUpRight className="h-3 w-3" />
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full border-0 border-b border-ink/15 bg-transparent px-0 py-2.5 text-[15px] tracking-tightish text-ink placeholder:text-ink/35 transition-colors focus:border-ink focus:outline-none focus:ring-0";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-sm font-medium tracking-tightish text-ink/70">
        {label}
      </span>
      {children}
    </label>
  );
}
