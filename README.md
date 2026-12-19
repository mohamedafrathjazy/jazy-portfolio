# Mohamed Afrath Jazy — Portfolio v2

Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · GSAP ScrollTrigger · Three.js / React Three Fiber · Lucide

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to /out
```
Deploy `/out` to any static host (Vercel, Netlify, Azure Static Web Apps, Cloudflare Pages, GitHub Pages).
On Vercel you can simply import the repo — no settings needed.

## Before you deploy
1. **PDFs** — add `public/documents/Mohamed-Afrath-Jazy-CV.pdf` and `public/documents/ITIL-5-Foundation-Learning-Experience.pdf`.
2. **Domain** — set `siteUrl` in `src/data/site.ts` (used for SEO, sitemap, Open Graph).
3. **Verification links** — add your Microsoft Learn / PeopleCert / Credly URLs to `verifyUrl` in `src/data/credentials.ts`.
4. **CompTIA A+** — the badge is included but hidden (`visible: false`). Set it to `true` only if you hold it.

## Editing content
All content lives in `src/data/`:
| File | Controls |
|---|---|
| `site.ts` | name, headline, specialties, stats, six domains, career timeline, nav |
| `infrastructure.ts` | illustrative architecture components & flows |
| `projects.ts` | flagship + case studies (each gets a page at `/projects/<slug>/`) |
| `credentials.ts` | certifications, memberships, roadmap, education |
| `articles.ts` | Knowledge Hub — copy an object, set `published: true`, done |

Photo: `public/images/mohamed-afrath-jazy.webp` (your original, unedited).

## Structure
```
src/app/            routes: /, /knowledge, /knowledge/[slug], /projects/[slug], sitemap, robots
src/components/     Loader, Navbar, Footer, Monogram, ThemeToggle, CursorGlow, WorkflowStepper
  sections/         Hero, Stats, Ecosystem, Infrastructure, Projects, Security, Journey, Credentials, KnowledgePreview, Contact
  three/            NetworkScene (WebGL), NetworkFallback (SVG), Backdrop (chooses between them)
  ui/               Button (magnetic), Reveal/SplitText, TiltCard, CountUp, SectionHeading, Icon
src/data/           all content
```

## Motion & accessibility
- Intro plays once per browser session; **Skip intro**, Esc or Enter skip it.
- `prefers-reduced-motion` disables 3D, parallax, auto-advancing workflows and transitions.
- Phones, low-power devices and reduced-motion users get a lightweight SVG network instead of WebGL.
- WebGL pauses when the hero is off-screen.
- Keyboard focus rings, skip-link, ARIA labels on interactive diagrams, 44px touch targets.
- Dark (default) and light themes, persisted.

## Content principles
No invented metrics, outcomes or skill percentages. Architecture diagrams are illustrative only and contain no real topology, IPs, hostnames or configuration.
