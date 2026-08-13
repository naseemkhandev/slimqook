import { motion } from "framer-motion";
import { fadeUp, stagger, inView, easeExpo } from "../lib/motion";

const COLS = [
  {
    title: "Navigation",
    links: [
      { label: "Accueil", href: "#top" },
      { label: "Prestations", href: "#prestations" },
      { label: "Approche", href: "#concept" },
      { label: "Le chef", href: "#chef" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hello@slimqook.com", href: "mailto:hello@slimqook.com" },
      { label: "+33 1 88 88 88 88", href: "tel:+33188888888" },
      { label: "WhatsApp Business", href: "#" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "TikTok", href: "#" },
      { label: "Facebook", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[40px] bg-ink px-6 pt-20 text-white sm:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="grid grid-cols-2 gap-10 sm:grid-cols-4"
        >
          {COLS.map((col) => (
            <motion.div key={col.title} variants={fadeUp}>
              <h3 className="text-xl font-medium tracking-tightish">{col.title}</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[15px] text-white/55 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div variants={fadeUp}>
            <h3 className="text-xl font-medium tracking-tightish">Legal</h3>
            <p className="mt-5 max-w-[24ch] text-[15px] leading-relaxed text-white/55">
              © 2026 SlimQook — Tous droits réservés.
            </p>
          </motion.div>
        </motion.div>

        {/* Giant brand wordmark — sized to the container so it never clips */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1.1, ease: easeExpo }}
          className="@container mt-16 border-t border-white/10 pb-6 pt-8"
        >
          <p className="select-none whitespace-nowrap bg-gradient-to-b from-white/90 to-white/30 bg-clip-text text-center text-[20.5cqw] font-semibold leading-[0.92] tracking-display text-transparent">
            SlimQook
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
