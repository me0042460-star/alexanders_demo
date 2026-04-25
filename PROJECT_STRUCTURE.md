# Project Structure — ALEXANDERS

Architecture and file organization for the ALEXANDERS Digital Atelier project.

---

## Top-Level Layout

The repository has a **nested structure**: the outer directory holds documentation files, and the inner `alexanders-digital-atelier-main/` directory is the actual Vite project root.

```
alexanders-digital-atelier-main/          ← Repository root
│
│  Documentation (lives here, outside the Vite project)
├── README.md                             ← Main project documentation
├── COMPONENTS.md                         ← Component reference
├── CONTRIBUTING.md                       ← Contribution guidelines
├── INSTALLATION.md                       ← Setup & install guide
├── PROJECT_STRUCTURE.md                  ← This file
├── QUICK_REFERENCE.md                    ← Quick-lookup cheat sheet
│
└── alexanders-digital-atelier-main/      ← Vite project root (cd here to run)
    ├── index.html                        ← HTML entry point
    ├── package.json                      ← Scripts & dependencies
    ├── vite.config.ts                    ← Vite configuration
    ├── tailwind.config.ts                ← Tailwind design tokens
    ├── tsconfig.json                     ← TypeScript base config
    ├── tsconfig.app.json                 ← App-specific TS config
    ├── tsconfig.node.json                ← Node-specific TS config
    ├── vitest.config.ts                  ← Test runner config
    ├── eslint.config.js                  ← ESLint flat config
    ├── postcss.config.js                 ← PostCSS (tailwind + autoprefixer)
    ├── components.json                   ← shadcn/ui component config
    ├── bun.lock / bun.lockb              ← Bun lockfiles
    ├── package-lock.json                 ← npm lockfile
    │
    ├── public/                           ← Static assets (copied as-is to dist/)
    │   ├── favicon.ico
    │   ├── placeholder.svg
    │   └── robots.txt
    │
    ├── dist/                             ← Build output (gitignored)
    │
    └── src/                              ← Application source code
        ├── main.tsx                      ← React entry: createRoot
        ├── App.tsx                       ← Root component with routing & providers
        ├── App.css                       ← Empty (styles in index.css)
        ├── index.css                     ← Global design system
        ├── vite-env.d.ts                 ← Vite type declarations
        │
        ├── data/
        │   └── site.ts                   ← All content data (see below)
        │
        ├── lib/
        │   └── utils.ts                  ← cn() utility (clsx + tailwind-merge)
        │
        ├── hooks/
        │   ├── use-theme.tsx             ← ThemeProvider + useTheme
        │   ├── use-mobile.tsx            ← useIsMobile hook
        │   └── use-toast.ts             ← Toast state management
        │
        ├── assets/                       ← Images (processed by Vite)
        │   ├── hero-statue.webp          ← Hero section image
        │   ├── post-1.jpg                ← Orphan Day event
        │   ├── post-2.jpg                ← Blood donation campaign
        │   ├── post-3.jpg                ← Annual community trip
        │   ├── post-4.jpg                ← Skills workshop
        │   ├── post-5.jpg                ← Volunteer recognition
        │   └── post-6.png               ← Health awareness campaign
        │
        ├── components/
        │   ├── Navbar.tsx                ← Fixed glass navigation bar
        │   ├── Footer.tsx                ← Site footer with designer badge
        │   ├── ThemeToggle.tsx           ← Animated sun/moon switcher
        │   ├── NavLink.tsx              ← React Router NavLink wrapper
        │   │
        │   ├── sections/                 ← Reusable page sections
        │   │   ├── Hero.tsx              ← Landing hero with statue & stats
        │   │   ├── AboutPreview.tsx      ← Community intro section
        │   │   ├── PostsCarousel.tsx     ← rAF infinite ticker carousel
        │   │   ├── Committees.tsx        ← Horizontal scroll committee cards
        │   │   ├── Services.tsx          ← 3-card services grid
        │   │   └── JoinUs.tsx            ← Join CTA with gradient bg
        │   │
        │   └── ui/                       ← 49 shadcn/ui components
        │       ├── accordion.tsx
        │       ├── alert-dialog.tsx
        │       ├── ...                   ← (49 files total)
        │       └── use-toast.ts          ← Re-export from hooks
        │
        ├── pages/
        │   ├── Index.tsx                 ← Home page (/)
        │   ├── About.tsx                 ← About page (/about)
        │   ├── Story.tsx                 ← Story timeline (/story)
        │   ├── Portfolio.tsx             ← Designer portfolio (/portfolio)
        │   ├── Gallery.tsx               ← Filterable gallery (/gallery)
        │   ├── CommitteeDetail.tsx       ← Dynamic committee (/committees/:slug)
        │   └── NotFound.tsx              ← 404 page (*)
        │
        └── test/
            ├── setup.ts                  ← Vitest + jest-dom setup
            └── example.test.ts           ← Example test
```

---

## Architecture Overview

### Provider Stack (App.tsx)

```
QueryClientProvider (TanStack React Query)
  └── ThemeProvider (custom context: light/dark)
        └── TooltipProvider (Radix)
              ├── Toaster (shadcn toast)
              ├── Sonner (sonner toast)
              └── BrowserRouter
                    ├── ScrollToTop (smooth scroll on route change)
                    └── Routes
                          ├── / → Index
                          ├── /about → About
                          ├── /story → Story
                          ├── /portfolio → Portfolio
                          ├── /gallery → Gallery
                          ├── /committees/:slug → CommitteeDetail
                          └── * → NotFound
```

### Component Hierarchy (Home Page)

```
Index
├── Navbar
│   ├── Logo (Link to /)
│   ├── Nav Links (4 items)
│   ├── ThemeToggle
│   └── Mobile Menu Button
│
├── Hero
│   ├── Floating Emojis (6)
│   ├── Sun/Primary Glow Decorations
│   ├── Text Column (badge, heading, buttons, stats)
│   └── Image Column (hero-statue.webp + glass chip)
│
├── AboutPreview
│   ├── Heading + Description
│   ├── Clickable Image (Unsplash)
│   └── "Discover More" Link
│
├── PostsCarousel
│   ├── Heading
│   └── rAF Ticker (6 POSTS × 2 duplicated)
│
├── Committees
│   ├── Heading
│   ├── Scroll Buttons (Left/Right)
│   └── 7 Committee Cards
│
├── Services
│   ├── Heading
│   └── 3 Service Cards
│
├── JoinUs
│   └── CTA Card with gradient
│
└── Footer
    ├── Brand + Social Icons
    ├── Quick Links
    ├── Legal Links
    └── Designer Badge → /portfolio
```

---

## Data Flow

```
src/data/site.ts
│
│ Exports: COMMITTEES, POSTS, SERVICES, LEADERSHIP
│
├──→ Hero.tsx           (uses stats hardcoded, not from site.ts)
├──→ PostsCarousel.tsx  (imports POSTS)
├──→ Committees.tsx     (imports COMMITTEES)
├──→ Services.tsx       (imports SERVICES)
├──→ About.tsx          (imports POSTS, LEADERSHIP)
├──→ Story.tsx          (imports POSTS for images)
└──→ CommitteeDetail.tsx(imports COMMITTEES, finds by slug)
```

### Image Sources

| Source | Used By |
|--------|---------|
| `src/assets/hero-statue.webp` | Hero section |
| `src/assets/post-{1-6}.*` | PostsCarousel, About page, Story page |
| Unsplash URLs (external) | AboutPreview, Gallery page |

---

## Configuration Files

### `vite.config.ts`

| Setting | Value |
|---------|-------|
| Server host | `"::"` (all interfaces) |
| Server port | `8080` |
| HMR overlay | Disabled |
| Path alias | `@` → `./src` |
| Plugins | `react-swc`, `lovable-tagger` (dev only) |
| Dedupe | react, react-dom, jsx runtimes, tanstack query |

### `tailwind.config.ts`

| Setting | Value |
|---------|-------|
| Dark mode | `class` strategy |
| Content | `./pages/**`, `./components/**`, `./app/**`, `./src/**` |
| Fonts | `display` (Cormorant+Cairo), `sans` (Cairo+Inter), `body` (Inter+Cairo) |
| Custom colors | `surface`, `primary.glow`, all via CSS variables |
| Custom gradients | `gradient-primary`, `gradient-hero`, `gradient-sun` |
| Custom shadows | `soft`, `elegant`, `glow` |
| Custom keyframes | `fade-in`, `fade-in-slow`, `scale-in`, `float`, `shimmer`, `wave` |
| Plugin | `tailwindcss-animate` |

### `components.json`

| Setting | Value |
|---------|-------|
| Schema | shadcn/ui |
| Style | default |
| RSC | false |
| TSX | true |
| Base color | slate |
| CSS variables | true |
| Aliases | `@/components`, `@/lib/utils`, `@/components/ui`, `@/lib`, `@/hooks` |

### `index.html`

| Setting | Value |
|---------|-------|
| Language | `ar` |
| Direction | `rtl` |
| Fonts | Cairo (400–800), Cormorant Garamond (500–700), Inter (400–600) |
| OG tags | Title, description, type |

---

## Key Design Decisions

1. **Nested directory structure** — Docs are kept separate from the Vite project root, likely due to the project being created via Lovable (as indicated by `lovable-tagger` and the inner README).

2. **Custom carousel over Embla** — PostsCarousel uses a raw `requestAnimationFrame` ticker loop instead of the installed Embla Carousel library, giving precise control over scroll speed and seamless looping.

3. **Custom theme provider over next-themes** — Despite `next-themes` being a dependency, the project uses a custom `ThemeProvider` context in `use-theme.tsx` with `localStorage` under key `alex-theme`.

4. **CSS variable design system** — All colors are defined as HSL values in CSS variables (`:root` and `.dark`), allowing Tailwind classes like `bg-primary` to work in both themes automatically.

5. **RTL-first** — The HTML tag sets `dir="rtl"`, and Cairo font is used for Arabic headings. Cormorant Garamond is used for English/Latin display text.

6. **Static data architecture** — All content lives in `src/data/site.ts` as typed arrays, making it easy to update without touching component code.

---

*Last Updated: April 2026*
