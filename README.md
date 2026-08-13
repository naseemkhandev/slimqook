# SlimQook

Premium landing page for **SlimQook** — culinary house. Apple-inspired design (tight typography, dark photography, rounded cards), implemented from Figma.

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animations & parallax)
- **Inter** font (display) + **Poppins** (quote)

## Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the build
```

## Structure

```
src/
  App.tsx              # section composition
  index.css            # design tokens (@theme) + utilities
  lib/motion.ts        # shared Framer Motion variants (fadeUp, stagger, easing…)
  components/
    ui.tsx             # Reveal, AnimatedHeading, PillButton, ArrowUpRight
    Navbar.tsx         # floating glass nav, scroll-aware + mobile menu
    Hero.tsx           # full screen, parallax photo + animated lamp halo
    Services.tsx       # 3 glass cards (hover zoom)
    Concept.tsx        # giant "CONCEPT" word in mix-blend + parallax
    Gallery.tsx        # scroll-snap carousel + arrows
    SplitConcept.tsx   # text / image with reveal clip-path
    Faq.tsx            # animated accordion
    Quote.tsx          # word-by-word quote + parallax image band
    Footer.tsx         # 4 columns + giant wordmark
public/images/         # optimized photographs (from Figma)
```

## Notes

- Animations respect `prefers-reduced-motion`.
- Fully responsive (mobile → desktop).
- The placeholder content from Figma has been replaced with polished English copy, with identical structure.
