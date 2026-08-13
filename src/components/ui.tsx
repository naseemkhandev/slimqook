import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, lineUp, stagger, inView, easeExpo } from "../lib/motion";

/* ---------- Reveal: fade-up on scroll ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "span" | "li";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      transition={{ delay }}
    >
      {children}
    </M>
  );
}

/* ---------- Stagger container ---------- */
export function StaggerGroup({
  children,
  className,
  gap = 0.12,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
    >
      {children}
    </motion.div>
  );
}

/* ---------- AnimatedHeading: each line clips up ----------
   Pass lines as an array of strings. */
export function AnimatedHeading({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  return (
    <motion.h2
      className={className}
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block" variants={lineUp}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

/* ---------- Arrow icon (diagonal, like the Figma "union") ---------- */
export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 13"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 12 11 2M3.2 1.6H11.4V9.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Pill button with animated arrow ---------- */
export function PillButton({
  children,
  variant = "dark",
  href = "#",
  className = "",
}: {
  children: ReactNode;
  variant?: "dark" | "light";
  href?: string;
  className?: string;
}) {
  const isDark = variant === "dark";
  return (
    <motion.a
      href={href}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.4, ease: easeExpo }}
      className={[
        "group inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-[15px] font-medium tracking-tightish",
        "shadow-[0_6px_20px_-8px_rgba(0,0,0,0.4)] transition-colors",
        isDark
          ? "bg-ink text-white hover:bg-black"
          : "bg-white text-ink hover:bg-white/90",
        className,
      ].join(" ")}
    >
      {children}
      <span className="relative block h-3 w-3 overflow-hidden">
        <ArrowUpRight className="absolute inset-0 h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:-translate-y-3" />
        <ArrowUpRight className="absolute inset-0 h-3 w-3 -translate-x-3 translate-y-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </motion.a>
  );
}
