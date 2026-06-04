# Ali Nasser — Portfolio

A premium, cinematic portfolio for **Ali Nasser** — AI Engineer · Software Developer · Cloud Enthusiast. Built to feel like an Awwwards nominee: luxury dark + gold aesthetic, heavy motion design, fully responsive and accessible.

## Tech Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** (custom gold/dark design system)
- **Framer Motion** — page loader, text reveals, scroll reveals, magnetic buttons, 3D tilt, marquee, orbit
- **Lenis** — buttery smooth scrolling
- **lucide-react** — icons
- **class-variance-authority / clsx / tailwind-merge** — shadcn-style component variants

## Getting Started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Production build:

```bash
npm run build
npm run start
```

## Editing Your Content

Everything personal lives in **`app/data/`** — no need to touch components:

| File | What it controls |
|------|------------------|
| `app/data/profile.ts` | Name, roles, **email / phone / socials**, hero copy, about narrative, stats, contact copy |
| `app/data/skills.ts` | Expertise bento cards, tech-stack marquee, soft skills, interests |
| `app/data/timeline.ts` | Education & journey entries |
| `app/data/projects.ts` | Featured projects + case-study content |

### Things you'll likely want to change first

- **Contact details** — `profile.email`, `profile.phone`, `profile.socials` in `profile.ts` (the phone is a placeholder).
- **Project links** — each project's `links.demo` / `links.code` are `"#"` placeholders; swap in real URLs.
- **Timeline years** — approximate; adjust to your record.

## Design System

Tokens live in `tailwind.config.ts` and `app/globals.css`:

- Background `#0A0A0A` · Surface `#111` · Card `#171717`
- Text `#F7F4EF` · Muted `#BEB7A7`
- Accent gold `#D8B26E` → beige `#E7D8BE`
- Display font **Space Grotesk**, body **Inter** (self-hosted via `next/font`)

## Notes

- **Contact form** uses a no-backend `mailto:` flow (opens the visitor's mail client). Wire it to an API route or a service like Resend/Formspree if you want server-side delivery.
- **Accessibility & performance**: respects `prefers-reduced-motion` (all CSS animation + Framer Motion), uses semantic landmarks, visible focus rings, and a managed z-index scale. The cursor glow and canvas particles only run on fine pointers / when motion is allowed.

## Structure

```
app/
├── layout.tsx        # fonts, SEO metadata, global chrome + background art
├── page.tsx          # section composition
├── globals.css       # tokens, base, utilities
├── components/
│   ├── layout/       # Navbar, Footer, PageLoader
│   ├── hero/ about/ expertise/ timeline/ projects/ contact/
│   ├── sections/     # TechStack, SoftSkills, Interests
│   ├── effects/      # CursorGlow, GradientOrb, FloatingParticles, NoiseTexture, AnimatedGrid, SectionDivider
│   ├── providers/    # SmoothScroll (Lenis) + MotionConfig
│   └── ui/           # MagneticButton, RevealText, TiltCard, Marquee, SectionHeading, Button, Field, Icon
├── data/             # profile, skills, projects, timeline
└── lib/              # utils (cn), constants, animations
```
