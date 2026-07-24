# Arul M.S. — Portfolio

A premium, production-ready personal portfolio for **Arul M.S.** — AI Engineer, Full-Stack Developer & Automation Specialist. Apple / Vercel / Linear / Stripe-inspired design: dark theme, glassmorphism, Framer Motion + GSAP animations.

## Tech stack

| Layer      | Technology                                            |
| ---------- | ----------------------------------------------------- |
| Framework  | Next.js 15 (App Router) · React 19 · TypeScript       |
| Styling    | Tailwind CSS · shadcn/ui-style primitives (CVA)       |
| Animation  | Framer Motion · GSAP                                  |
| Icons      | Lucide                                                |
| Fonts      | Space Grotesk (headings) · Inter (body) · JetBrains Mono (numbers/code) — self-hosted via `next/font` |
| Deploy     | Vercel-ready, fully static home page                  |

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000

npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
npm run type-check # tsc --noEmit
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx           # Fonts, SEO metadata, JSON-LD, skip link
│   ├── page.tsx             # Section composition (single-page)
│   ├── globals.css          # Design tokens, glass/gradient utilities
│   ├── api/contact/route.ts # Contact form endpoint (validation + Resend)
│   ├── sitemap.ts           # /sitemap.xml
│   ├── robots.ts            # /robots.txt
│   ├── opengraph-image.tsx  # OG card — generated at build time
│   ├── twitter-image.tsx    # Twitter card (reuses OG)
│   ├── icon.svg             # Favicon
│   └── apple-icon.tsx       # Apple touch icon — generated
├── components/
│   ├── sections/            # Hero, About, Services, Projects, Experience,
│   │                        # Skills, Contact (in page order)
│   ├── layout/              # Navbar (active-section highlight)
│   ├── effects/             # CustomCursor, MouseGlow, LoadingScreen,
│   │                        # ScrollProgress, FloatingElements,
│   │                        # ClientEffects (lazy loader)
│   ├── common/              # Reveal, SectionHeading, TypingEffect,
│   │                        # AnimatedCounter, MagneticButton, ScrambleText,
│   │                        # TechMarquee
│   └── ui/                  # button, card, badge, input, textarea
├── hooks/                   # useActiveSection, useMediaQuery
└── lib/
    ├── data.ts              # ★ ALL site content lives here
    └── utils.ts             # cn() class merger
```

## ★ Updating content

**Everything editable is in [`src/lib/data.ts`](src/lib/data.ts)** — no component contains personal content. Edit and save; that's the whole workflow:

- `siteConfig` — name, SEO description, keywords, canonical URL
- `contactInfo` — email, phone, socials, resume path
- `hero` — headline roles (typing effect), intro
- `stats` — animated counters
- `about`, `services`, `skillGroups`, `experiences`, `projects`, `contactChannels`

Other assets:

- **Resume** — replace [`public/resume.pdf`](public/resume.pdf) (current file is a placeholder).
- **Colors** — [`tailwind.config.ts`](tailwind.config.ts) (`primary` #7C3AED, `secondary` #06B6D4, `accent` #10B981, `background` #030712).
- **Fonts** — swap in [`src/app/layout.tsx`](src/app/layout.tsx).

## Contact form

Works with **zero configuration**: without a mail key the API responds with a fallback flag and the browser opens the visitor's email client, pre-filled.

For true server-side delivery, set env vars (see [`.env.example`](.env.example)):

```
RESEND_API_KEY=re_xxxx        # free at resend.com
CONTACT_TO_EMAIL=you@mail.com # where submissions land
```

The endpoint validates server-side (name ≥ 2 chars, valid email, message ≥ 10 chars → 422 otherwise) and includes a honeypot field for bots.

## Performance & accessibility

- **Code-splitting** — cursor/glow effects lazy-load after hydration via `ClientEffects`, keeping first paint fast.
- **Static rendering** — the home page is fully prerendered; only `/api/contact` is dynamic.
- **Fonts** — self-hosted with `display: swap`, zero CLS.
- **Reduced motion** — every animation (typing, counters, marquee, cursor, scramble) is disabled or simplified under `prefers-reduced-motion`.
- **A11y** — skip link, semantic landmarks, labelled form fields with `aria-invalid`/`aria-describedby`, live regions for form status, keyboard-focus styles, custom cursor disabled for touch users.
- **SEO** — canonical metadata, Open Graph + Twitter cards (build-time generated images), JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, web manifest.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. [vercel.com/new](https://vercel.com/new) → import the repo → framework auto-detected (Next.js) → **Deploy**. No build settings needed.
3. Set `NEXT_PUBLIC_SITE_URL` (and optionally the Resend vars) in Project → Settings → Environment Variables, then redeploy so metadata/sitemap use your real domain.

## License

MIT — feel free to fork and adapt (please replace the personal content).
