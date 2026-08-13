import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { easeExpo } from "../lib/motion";

const LINKS = [
  { label: "Prestations", href: "#prestations" },
  { label: "Approche", href: "#concept" },
  { label: "Le chef", href: "#chef" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: easeExpo, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5"
      >
        <nav
          className={[
            "flex w-full max-w-5xl items-center justify-between gap-4 rounded-full px-3 py-2 pl-5 transition-all duration-500",
            scrolled
              ? "border border-black/[0.06] bg-white/70 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl"
              : "border border-transparent bg-white/0",
          ].join(" ")}
        >
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-2 text-[17px] font-semibold tracking-tightish text-ink"
          >
            <ForkKnife
              className={[
                "h-5 w-5 transition-colors duration-500",
                scrolled ? "text-ink" : "text-white drop-shadow",
              ].join(" ")}
            />
            <span
              className={[
                "transition-colors duration-500",
                scrolled ? "text-ink" : "text-white drop-shadow",
              ].join(" ")}
            >
              SlimQook
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={[
                    "relative rounded-full px-4 py-2 text-[15px] font-medium tracking-tightish transition-colors duration-300",
                    scrolled
                      ? "text-ink/70 hover:text-ink"
                      : "text-white/80 hover:text-white",
                  ].join(" ")}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + burger */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className={[
                "hidden rounded-full px-5 py-2.5 text-[15px] font-medium tracking-tightish transition-all duration-500 sm:inline-flex",
                scrolled
                  ? "bg-ink text-white hover:bg-black"
                  : "bg-white text-ink hover:bg-white/90",
              ].join(" ")}
            >
              Contact
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className={[
                "flex h-10 w-10 items-center justify-center rounded-full transition-colors md:hidden",
                scrolled ? "text-ink hover:bg-black/5" : "text-white hover:bg-white/10",
              ].join(" ")}
            >
              <Burger open={open} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl md:hidden"
          >
            <motion.ul
              className="flex h-full flex-col items-center justify-center gap-3"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
            >
              {[...LINKS, { label: "Contact", href: "#contact" }].map((l) => (
                <motion.li
                  key={l.href}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeExpo } },
                  }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-4xl font-medium tracking-display text-ink"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ForkKnife({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 2v7a2.5 2.5 0 0 0 2.5 2.5V22"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7 2v5M9.6 2v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path
        d="M16.5 2c-1.6 2.2-1.6 7 0 10 .5 1 .8 1.2.8 2.4V22"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Burger({ open }: { open: boolean }) {
  return (
    <div className="relative h-4 w-5">
      <motion.span
        className="absolute left-0 block h-[1.8px] w-5 rounded-full bg-current"
        animate={open ? { top: 7, rotate: 45 } : { top: 2, rotate: 0 }}
        transition={{ duration: 0.3, ease: easeExpo }}
      />
      <motion.span
        className="absolute left-0 top-[7px] block h-[1.8px] w-5 rounded-full bg-current"
        animate={open ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="absolute left-0 block h-[1.8px] w-5 rounded-full bg-current"
        animate={open ? { top: 7, rotate: -45 } : { top: 12, rotate: 0 }}
        transition={{ duration: 0.3, ease: easeExpo }}
      />
    </div>
  );
}
