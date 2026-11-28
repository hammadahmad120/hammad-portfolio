# Hammad Ahmad — Portfolio

Personal developer portfolio. **Single Next.js 14 (App Router) app, no database, no
separate backend.** Deploys straight to Vercel on the owner's custom domain.

History: this started as a monorepo (Next.js + Express + Supabase + Tiptap admin CMS
+ blog). On 2026-10-12 it was collapsed to Next.js only; the blog and admin were
removed deliberately. Do not reintroduce a backend, database, or blog unless asked.
See `CHANGELOG.md`.

## Stack

Next.js 14.2 · React 18 · TypeScript (strict) · Tailwind CSS 3 · Framer Motion ·
next-themes (dark mode) · react-hook-form + Zod 4 (contact form) · sonner (toasts) ·
lucide-react (icons) · class-variance-authority + tailwind-merge (`cn()` helper).

## Design system

- **Accent colour**: `accent` = Tailwind `teal` (aliased in `tailwind.config.ts`).
  Use `accent-600` on light, `accent-400/500` on dark. Everything else is `zinc`.
- **Fonts**: Inter (`font-sans`, body), Geist (`font-display`, headings; local file
  in `app/fonts/`), Geist Mono (`font-mono`, dates and pipeline labels).
- **Brand icons**: Lucide 1.x has none; GitHub and LinkedIn are inline SVGs in
  `components/icons.tsx`.
- **Motion**: the hero uses CSS keyframes (`animate-fade-up` + `animationDelay`) so it
  paints without JS. Below-the-fold sections use `components/home/Reveal.tsx`
  (Framer `whileInView`, once). Both honour reduced motion.
- **Pinned hero**: on the custom `pin:` screen (`min-width 1024px` and `min-height
  780px`, see `tailwind.config.ts`) `components/home/PinnedHero.tsx` makes the hero
  sticky and softly blurs/dims it with scroll (Framer `useScroll`, clamped) while the
  About bento, a content-width bordered panel, scrolls over it. Hero and bento share one
  pin container in `HomePage.tsx`, so the hero un-pins and leaves with the panel and
  later sections have nothing behind them. Shorter or narrower viewports get normal
  flow. On `pin:xl:` the wrapper has `-mt-12` (cancels `<main>`'s top padding) and the hero
  `pb-10`, so the copy sits slightly above centre under the navbar; pinned screens
  narrower than `xl` keep that padding because the copy wraps taller there and needs it. The same media query is duplicated in `PinnedHero.tsx`; keep them in sync.
- **Generated assets**: `app/opengraph-image.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`
  are rendered with `next/og`; there is no static favicon.
- **Résumé**: `public/Hammad_Ahmad_Resume.pdf`, linked via `site.resumeUrl`. Replace the
  file to update it.

## Layout

```
app/
  layout.tsx            Root layout: Inter font, metadataBase, Providers
  (public)/layout.tsx   Navbar + <main> container (max-w-7xl, matches Navbar/Footer)
  (public)/page.tsx     Home (renders components/home/HomePage.tsx)
  (public)/projects/    Featured product card + project grid
  (public)/projects/instantbot/  InstantBot case study (screenshot walkthrough)
  (public)/projects/siftmerit/   Siftmerit case study (screenshot walkthrough, then two
                        steps without screens from caseStudy.flow)
                        Both render components/CaseStudy.tsx from site.aiProducts
  (public)/contact/     Email link; ContactForm only when email is configured
  api/contact/route.ts  POST → sends email via Resend REST API (no SDK)
  sitemap.ts, robots.ts, not-found.tsx, opengraph-image.tsx, icon.tsx, apple-icon.tsx
components/
  home/                 HomePage (server), Hero, PinnedHero (sticky + scroll blur),
                        AboutBento (stats, two tracks, core stack, focus ring, how I
                        work), StackMarquee (looping logo rows), SuccessStories
                        (alternating image + outcomes), ProductSpotlight (one AI
                        product teaser), InstantBotPreview (mock chat UI),
                        SiftmeritPreview (real shortlist screenshot in the same framed card), Reveal (scroll-in
                        wrapper), SectionHeading
  ui/                   badge, button (cva + buttonVariants), card, input, label, textarea
  CaseStudy.tsx (shared case study page + caseStudyMetadata), ContactForm.tsx, Navbar.tsx (sticky, in-page links Home/About/Work/Experience/Stack/
  Contact with scroll spy via useActiveSection.ts, theme toggle, mobile menu), Footer.tsx,
  ThemeToggle.tsx, ProjectCard.tsx, icons.tsx, providers.tsx
lib/
  site.ts               ALL profile content: headline, availability, stats, tracks,
                        coreStack, focusRing, howIWork, stackRows, stories, experience,
                        education, aiProducts (InstantBot, Siftmerit + case study
                        copy; getAiProduct(slug)), projects, social links, resumeUrl,
                        getSiteUrl()
  schemas.ts            ContactSchema (Zod) — shared by form and API route
  contact.ts            isContactFormConfigured()
  motion.ts             Framer Motion variants: fadeUp, staggerContainer, sectionTransition
  utils.ts              cn()
```

## Commands

```bash
npm run dev         # http://localhost:3000
npm run build       # must pass before committing
npm run lint
npm run typecheck   # tsc --noEmit
```

**Never run `next build` or delete `.next/` while the user's `next dev` server may be
running** — dev and build share `.next/`, and clobbering it breaks the dev server
("Cannot find module './NNN.js'") until it is restarted. For verification builds use a
separate output dir:

```bash
NEXT_DIST_DIR=.next-build npm run build
NEXT_DIST_DIR=.next-build npx next start -p 3100
```

If `tsc` reports errors under `.next/types/` for routes that no longer exist, that is
stale generated types; ask the user to restart dev rather than deleting `.next/`.

## Environment (all optional, see .env.example)

- `NEXT_PUBLIC_SITE_URL` — site origin for metadata/sitemap/robots; falls back to `VERCEL_URL`.
- `RESEND_API_KEY` + `CONTACT_TO_EMAIL` — when both set, `/contact` shows the form and
  `/api/contact` sends email. Otherwise the page shows only the mailto button and the
  route returns 503. `CONTACT_FROM_EMAIL` must be on a Resend-verified domain.
- Never commit `.env` or `.env*.local`.

## Positioning (important — settled after three iterations)

Hammad has **7+ years of full-stack web experience** and, **since early 2026**, has
been building **AI-powered products** (InstantBot, Siftmerit). The portfolio must work for three
audiences at once: pure web roles, web + AI roles, and AI product roles.

Rejected framings: "I build production AI applications" (reads as pure AI dev);
"web platforms and the AI features that ship with them" (reads as web dev adding AI);
"AI product engineer, end to end" (overstates AI tenure, hides web depth).

Accepted structure (do not collapse it back into a single-identity headline):
- Hero headline: "7+ years shipping production web platforms. Now building AI-powered
  products on top of that." Title: "Senior Full-Stack Engineer · Building AI-powered
  products". AI phrase gets the gradient highlight.
- "Two tracks, one engineer" lives in the About bento (`components/home/AboutBento.tsx`):
  stats row (`site.stats`), Web platforms (7+ years) and AI-powered products (Since
  2026) as equal tiles (`site.tracks`: icon, one-line pitch with `**bold**` stack
  names, five proof lines as bold name + detail, link; no tech chips, those live in Core stack and the
  stack marquee), then Core stack
  (`site.coreStack`, 6 logos), Current focus ring (`site.focusRing`, exactly 8 items,
  tools and concepts, no email tile) and How I work (`site.howIWork`, 3 traits).
- Navbar links are home-page anchors: `#about` (AboutBento), `#work` (wrapper around the
  AI product spotlights + Success stories), `#experience`, `#stack` (StackMarquee),
  `#contact` (CTA band). Each anchored element has `scroll-mt-20`. `/projects` and
  `/contact` still exist and are reached from the Work section and the CTA band.
- Home order: Hero (pinned on large, tall viewports), About bento, AI-powered products
  (one `ProductSpotlight` per `site.aiProducts` entry, InstantBot then Siftmerit, sides
  alternating; each a teaser: name, status badge, tagline, description, two capability
  cards from `pillars`, coded mock, case-study link; no outcome list or chips), Success stories, Experience (`#experience`), Stack
  marquee, Education, CTA.
- Success stories (`components/home/SuccessStories.tsx`, `site.stories`): five products in
  fixed order (Aqari, Lebara, Mega Cloud, Zerodocs, Educative.io; the AI products are
  spotlighted above), each a 3200×2000 blueprint composite in `public/stories/<slug>.webp`
  beside a tagline, a two-sentence description, and ONE highlight result. No bullet
  lists or stack chips here: the full accomplishment bullets and technologies live in
  Experience, and the user asked for no duplication between the two. Raw screenshots live in `assets/story-sources/` (gitignored: they
  contain customer names and IDs; the composites redact them). Lebara's image is an
  original mock, not a screenshot, and says so. Regenerate composites with the headless
  Chrome generator described in CHANGELOG 2026-11-02 rather than editing the webp files.
- Stack marquee (`components/home/StackMarquee.tsx`, `site.stackRows`): three looping
  rows, Frontend & UI, Backend/data/infra, AI / LLM (badge "Current focus"). Tools use
  brand SVGs in `public/logos/tech/` (Simple Icons, AWS/Azure from Devicon); practices
  such as RAG or tool calling use Lucide icons. No Framer Motion or Tailwind pills
  (user's call). The old grouped Skills cards are gone.
- Projects page groups: "AI-powered products" (one featured card per `site.aiProducts`) then "Web
  platforms & tools" (Aqari first). `ProjectEntry.category` drives the grouping.
- AI products (2026-11-28): InstantBot is ONE product, the knowledge assistant. Its
  Document Scout feature was removed everywhere and replaced by Siftmerit, a separate
  agentic AI hiring platform (Jul 2026 – Present, `status: "In active development"`).
  Siftmerit copy is benefit-led product marketing ("Shortlists you can defend", "A
  copilot that asks first") with current AI terms (agentic, human-in-the-loop,
  LLM-as-a-judge, deterministic scoring); the owner asked for this voice. It describes planned
  features in present tense under that status badge. It has no measured impact numbers:
  do not invent figures. Screenshots live in `public/siftmerit/` (five walkthrough steps
  plus `shortlist.webp` for the home spotlight), cropped with headless Chrome so the
  account header (company name and email) and the browser URL bar are not shown; crop
  new captures the same way. They show sample data. The stat tile stays "2 AI products".
- Describe AI tenure honestly ("since 2026"); never claim it as the job title.

## Conventions

- **Content lives in `lib/site.ts`.** To change profile text, skills, experience, or
  projects, edit that file; do not hardcode copy in components.
- App Router only. Server components by default; add `"use client"` only for hooks or
  browser APIs. Keep `metadata` exports on every page.
- Use `next/link` for internal links and `next/image` for images. External links use
  `target="_blank" rel="noopener noreferrer"`.
- Tailwind only: no inline styles, no CSS modules, no hardcoded hex. Mobile-first.
  Every color utility needs a `dark:` counterpart (zinc palette throughout).
- Framer Motion: reuse variants from `lib/motion.ts`; always honor `useReducedMotion()`.
  Page-level sections use `initial={false}` so content is visible before hydration.
- Forms: react-hook-form + Zod schema in `lib/schemas.ts`; validate on the server too.
- API routes return `{ data }` on success and `{ error: string }` on failure with
  semantic status codes (400 validation, 502 upstream failure, 503 not configured).
- Naming: components PascalCase, hooks `useX`, Zod schemas `XSchema`, `type` over
  `interface`, explicit return types on exported functions.
- Keep dependencies minimal. Prefer plain `fetch` over SDKs for one-off HTTP calls.

## Git

Commit only when asked. Run `npm run build` first. Keep `CHANGELOG.md` updated for
structural changes.
