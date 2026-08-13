import { useRef, type RefObject, type PointerEvent as ReactPointerEvent } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { fadeScale, stagger, inView, easeExpo } from "../lib/motion";

const ITEMS = [
  {
    img: "/images/chef-stove.jpg",
    lead: "L'atelier.",
    body: " Un espace pensé pour transmettre, expérimenter et révéler chaque talent.",
  },
  {
    img: "/images/omakase.jpg",
    lead: "La table.",
    body: " Des dégustations en petit comité, autour d'une cuisine vivante et généreuse.",
  },
  {
    img: "/images/service.jpg",
    lead: "Le marché.",
    body: " Le meilleur des producteurs locaux, sélectionné chaque matin avec exigence.",
  },
  {
    img: "/images/hero.jpg",
    lead: "Le geste.",
    body: " La technique au service de l'émotion, transmise avec passion et patience.",
  },
];

export default function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Mouse drag-to-scroll (conflict-free: drives native scrollLeft, so touch
  // scroll + scroll-snap keep working untouched).
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      startLeft: el.scrollLeft,
      moved: false,
    };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.startLeft - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
  };

  const scrollByCards = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 28 : 320;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section id="galerie" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.9, ease: easeExpo }}
            className="bg-gradient-to-r from-ink to-azure bg-clip-text text-4xl font-medium tracking-display text-transparent sm:text-5xl"
          >
            Moments en cuisine
          </motion.h2>

          {/* Arrow controls */}
          <div className="hidden items-center gap-3 sm:flex">
            <CarouselBtn dir={-1} onClick={() => scrollByCards(-1)} />
            <CarouselBtn dir={1} onClick={() => scrollByCards(1)} />
          </div>
        </div>

        {/* Viewport + edge fade masks */}
        <div className="relative -mx-6 mt-10 sm:mx-0">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16" />

          <motion.div
            ref={trackRef}
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            className="no-scrollbar relative flex cursor-grab snap-x snap-mandatory gap-7 overflow-x-auto px-6 pb-4 active:cursor-grabbing sm:px-0"
          >
            {ITEMS.map((it) => (
              <GalleryCard key={it.lead} item={it} containerRef={trackRef} />
            ))}
          </motion.div>
        </div>

        {/* Mobile controls */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
          <CarouselBtn dir={-1} onClick={() => scrollByCards(-1)} />
          <CarouselBtn dir={1} onClick={() => scrollByCards(1)} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Single card: per-card horizontal image parallax + edge falloff ---------- */
function GalleryCard({
  item,
  containerRef,
}: {
  item: (typeof ITEMS)[number];
  containerRef: RefObject<HTMLDivElement | null>;
}) {
  const cardRef = useRef<HTMLElement>(null);

  const { scrollXProgress } = useScroll({
    container: containerRef,
    target: cardRef,
    axis: "x",
    offset: ["start end", "end start"],
  });

  const imgXraw = useTransform(scrollXProgress, [0, 1], ["-9%", "9%"]);
  const imgX = useSpring(imgXraw, { stiffness: 90, damping: 28, mass: 0.4 });

  const scaleRaw = useTransform(scrollXProgress, [0, 0.5, 1], [0.94, 1, 0.94]);
  const opacityRaw = useTransform(scrollXProgress, [0, 0.5, 1], [0.6, 1, 0.6]);
  const scale = useSpring(scaleRaw, { stiffness: 110, damping: 30, mass: 0.3 });
  const opacity = useSpring(opacityRaw, {
    stiffness: 110,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.article
      ref={cardRef}
      data-card
      variants={fadeScale}
      className="group w-[78vw] shrink-0 snap-start sm:w-[300px]"
    >
      <motion.div
        style={{ scale, opacity }}
        className="relative h-[348px] overflow-hidden rounded-xl bg-mist will-change-transform"
      >
        <motion.img
          style={{ x: imgX }}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.9, ease: easeExpo }}
          src={item.img}
          alt={item.lead}
          draggable={false}
          className="pointer-events-none absolute inset-y-0 -left-[9%] h-full w-[118%] object-cover will-change-transform"
        />
      </motion.div>
      <p className="mt-4 text-[19px] font-semibold leading-snug tracking-tightish">
        <span className="text-ink">{item.lead}</span>
        <span className="text-grey">{item.body}</span>
      </p>
    </motion.article>
  );
}

function CarouselBtn({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.08 }}
      aria-label={dir === 1 ? "Suivant" : "Précédent"}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-iron/60 text-ink transition-colors hover:bg-iron"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`h-4 w-4 ${dir === 1 ? "" : "rotate-180"}`}
      >
        <path
          d="M9 5l7 7-7 7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.button>
  );
}
