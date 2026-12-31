# SlimQook

[Live site](https://slimqook.naseemkhan.dev) · [Case study](https://naseemkhan.dev/projects/slimqook)

SlimQook is a private chef landing page with a scroll-linked gallery, service comparisons and a demo quote form. The form runs in the browser and sends no email.

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animations & parallax)
- **Inter** font (display) + **Poppins** (quote)

## Getting Started

Use Node.js 22.12 or newer. No API keys are required.

```bash
npm ci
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

## License

Naseem Khan’s original code is available under the [MIT License](LICENSE).
The Figma design, photographs in `public/images`, branding and third-party fonts are outside this grant. Use your own assets or obtain permission before reusing them.
