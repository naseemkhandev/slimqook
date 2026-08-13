# SlimQook

Landing page premium pour **SlimQook** — maison culinaire. Design Apple-inspired (typographie serrée, photographie sombre, cartes arrondies), implémenté depuis Figma.

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animations & parallax)
- Police **Inter** (display) + **Poppins** (citation)

## Démarrer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production -> dist/
npm run preview  # prévisualiser le build
```

## Structure

```
src/
  App.tsx              # composition des sections
  index.css            # design tokens (@theme) + utilitaires
  lib/motion.ts        # variants Framer Motion partagés (fadeUp, stagger, easing…)
  components/
    ui.tsx             # Reveal, AnimatedHeading, PillButton, ArrowUpRight
    Navbar.tsx         # nav flottante glass, scroll-aware + menu mobile
    Hero.tsx           # plein écran, parallax photo + halo lampe animé
    Courses.tsx        # 3 cartes glass (hover zoom)
    Concept.tsx        # mot géant "CONCEPT" en mix-blend + parallax
    Gallery.tsx        # carrousel scroll-snap + flèches
    SplitConcept.tsx   # texte / image avec reveal clip-path
    Faq.tsx            # accordéon animé
    Quote.tsx          # citation mot-à-mot + bande image parallax
    Footer.tsx         # 4 colonnes + wordmark géant
public/images/         # photographies optimisées (issues du Figma)
```

## Notes

- Animations respectueuses de `prefers-reduced-motion`.
- Entièrement responsive (mobile → desktop).
- Le contenu placeholder du Figma a été remplacé par une copie FR soignée, à la structure identique.
