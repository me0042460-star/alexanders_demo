# ALEXANDERS — Digital Atelier

> كوميونيتي طلابي تطوعي يجمع بين الفن الكلاسيكي والابتكار التقني • Est. 2024

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?logo=tailwind-css)
![Language](https://img.shields.io/badge/اللغة-عربي_RTL-2F80ED)

---

## 📖 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Pages & Routing](#-pages--routing)
- [Design System](#-design-system)
- [Data & Content](#-data--content)
- [Deployment](#-deployment)
- [Credits](#-credits)

---

## 🎯 About

**ALEXANDERS** is a fully responsive Arabic (RTL) website for a student volunteer community. It blends a classical art aesthetic with modern web technology to create an inspiring digital presence.

### Mission
- Organizing volunteer activities, humanitarian campaigns, and community events
- Empowering the next generation through workshops and training
- Creating a creative family of students passionate about technology and design

### At a Glance
| Metric | Value |
|--------|-------|
| Student Committees | **7** |
| Activities & Events | **+30** |
| Volunteer Members | **+500** |

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **RTL Arabic UI** | Full right-to-left layout with `lang="ar" dir="rtl"` on `<html>` |
| **Dark / Light Mode** | Custom `ThemeProvider` with `localStorage` persistence and OS preference detection |
| **Animated Theme Toggle** | Sun/moon toggle with stars, clouds, craters & rays using Framer Motion |
| **Infinite Ticker Carousel** | `requestAnimationFrame`-based auto-scroll that pauses on hover; duplicated slides for seamless loop |
| **Horizontal Committee Carousel** | Scrollable committee cards with dynamic chevron navigation buttons |
| **Framer Motion Animations** | Fade-in, scale-in, viewport-triggered `whileInView` animations, floating emojis on the hero |
| **Glassmorphism Navbar** | Glass effect (`backdrop-filter: blur`) on scroll with transparent state when at top |
| **Responsive Design** | Mobile hamburger menu, responsive grid layouts, `useIsMobile` hook (breakpoint 768px) |
| **Gallery with Filtering** | Category filter buttons (الكل, تصميم, تطوير, فيديو, تصوير, فن) with Framer Motion `layout` |
| **Timeline Story** | Alternating left/right timeline layout with vertical gradient line and dot markers |
| **Designer Portfolio** | Personal portfolio page for Mina Emad with skills, social links, and CTA card |
| **Dynamic Committee Detail** | `/committees/:slug` dynamic route reading from shared `COMMITTEES` data |
| **SEO & Open Graph** | `<title>`, `<meta description>`, `og:title`, `og:description`, `og:type` in `index.html` |
| **shadcn/ui Library** | 49 pre-installed Radix-based UI components via `components.json` configuration |

---

## 🛠 Tech Stack

### Core

| Package | Version | Purpose |
|---------|---------|---------|
| React | 18.3.1 | UI library |
| TypeScript | 5.8.3 | Type safety |
| Vite | 5.4.19 | Build tool & dev server (port 8080) |
| React Router DOM | 6.30.1 | Client-side SPA routing |

### Styling & Animation

| Package | Version | Purpose |
|---------|---------|---------|
| Tailwind CSS | 3.4.17 | Utility-first CSS with custom design tokens |
| tailwindcss-animate | 1.0.7 | Animation utility classes |
| Framer Motion | 12.38.0 | Declarative animations & transitions |
| PostCSS + Autoprefixer | 8.5.6 | CSS processing pipeline |

### UI Components

| Package | Purpose |
|---------|---------|
| shadcn/ui (49 components) | Accessible, composable Radix-based components |
| Lucide React | Icon library |
| Embla Carousel | Carousel engine (used by shadcn carousel) |
| Vaul | Drawer component |
| Sonner | Toast notifications |

### State & Forms

| Package | Version | Purpose |
|---------|---------|---------|
| TanStack React Query | 5.83.0 | Async state management (`QueryClientProvider` wraps app) |
| React Hook Form | 7.61.1 | Form state management |
| Zod | 3.25.76 | Schema validation |

### Dev Tools

| Package | Version | Purpose |
|---------|---------|---------|
| Vitest | 3.2.4 | Unit testing (with jsdom) |
| ESLint | 9.32.0 | Linting (includes react-hooks & react-refresh plugins) |
| lovable-tagger | 1.1.13 | Component tagging (dev mode only) |

---

## 📁 Project Structure

```
alexanders-digital-atelier-main/
├── README.md                        ← You are here
├── COMPONENTS.md                    ← Component docs
├── CONTRIBUTING.md                  ← Contribution guide
├── INSTALLATION.md                  ← Setup & install guide
├── PROJECT_STRUCTURE.md             ← Architecture deep dive
├── QUICK_REFERENCE.md               ← Quick-lookup cheat sheet
│
└── alexanders-digital-atelier-main/ ← Vite project root
    ├── index.html                   ← HTML entry (lang="ar" dir="rtl")
    ├── package.json
    ├── vite.config.ts               ← Vite (port 8080, @/ alias, lovable-tagger)
    ├── tailwind.config.ts           ← Design tokens, custom keyframes, shadows
    ├── components.json              ← shadcn/ui config (baseColor: slate)
    ├── tsconfig.json
    ├── vitest.config.ts
    ├── eslint.config.js
    ├── postcss.config.js
    │
    ├── public/
    │   ├── favicon.ico
    │   ├── placeholder.svg
    │   └── robots.txt
    │
    └── src/
        ├── main.tsx                 ← createRoot entry
        ├── App.tsx                  ← Routes + Providers (Query, Theme, Tooltip)
        ├── App.css                  ← Empty (styles live in index.css)
        ├── index.css                ← Design system (CSS vars, light/dark, utilities)
        │
        ├── data/
        │   └── site.ts             ← COMMITTEES, POSTS, SERVICES, LEADERSHIP arrays
        │
        ├── lib/
        │   └── utils.ts            ← cn() — clsx + tailwind-merge
        │
        ├── hooks/
        │   ├── use-theme.tsx        ← ThemeProvider + useTheme (light/dark context)
        │   ├── use-mobile.tsx       ← useIsMobile (768px breakpoint)
        │   └── use-toast.ts         ← Toast state manager (reducer pattern)
        │
        ├── assets/                  ← Images imported by components
        │   ├── hero-statue.webp
        │   ├── post-1.jpg … post-5.jpg
        │   └── post-6.png
        │
        ├── components/
        │   ├── Navbar.tsx           ← Fixed glass navbar, mobile menu, ThemeToggle
        │   ├── Footer.tsx           ← Links, socials, "Designed by Mina Emad" badge
        │   ├── ThemeToggle.tsx      ← Animated sun/moon toggle
        │   ├── NavLink.tsx          ← React Router NavLink wrapper
        │   │
        │   ├── sections/
        │   │   ├── Hero.tsx         ← Hero with statue image, stats, floating emojis
        │   │   ├── AboutPreview.tsx ← "من نحن" section with Unsplash image
        │   │   ├── PostsCarousel.tsx← rAF-based infinite ticker carousel
        │   │   ├── Committees.tsx   ← Horizontal scrollable committee cards
        │   │   ├── Services.tsx     ← 3-card services grid
        │   │   └── JoinUs.tsx       ← CTA with gradient background
        │   │
        │   └── ui/                  ← 49 shadcn/ui components
        │       ├── accordion.tsx, alert-dialog.tsx, alert.tsx, ...
        │       ├── button.tsx, card.tsx, carousel.tsx, chart.tsx, ...
        │       ├── dialog.tsx, drawer.tsx, dropdown-menu.tsx, ...
        │       ├── sidebar.tsx, toast.tsx, toaster.tsx, sonner.tsx, ...
        │       └── use-toast.ts     ← Re-export from hooks
        │
        ├── pages/
        │   ├── Index.tsx            ← Home: Hero + AboutPreview + Carousel + ...
        │   ├── About.tsx            ← POSTS grid + LEADERSHIP team
        │   ├── Story.tsx            ← 4-card timeline (STORY_CARDS)
        │   ├── Portfolio.tsx        ← Mina Emad portfolio + skills + contact CTA
        │   ├── Gallery.tsx          ← Filterable gallery with Unsplash images
        │   ├── CommitteeDetail.tsx  ← Dynamic /committees/:slug with activities & team
        │   └── NotFound.tsx         ← 404 page
        │
        └── test/
            ├── setup.ts            ← Vitest + @testing-library/jest-dom setup
            └── example.test.ts     ← Example test
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 18+** (or **Bun 1.0+**)
- A modern browser with ES6+ support

### Install & Run

```bash
# Clone
git clone <repo-url>
cd alexanders-digital-atelier-main/alexanders-digital-atelier-main

# Install
npm install        # or: bun install

# Dev server (http://localhost:8080)
npm run dev        # or: bun dev
```

---

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `vite` | Start dev server with HMR on port 8080 |
| `build` | `vite build` | Production build → `dist/` |
| `build:dev` | `vite build --mode development` | Development build |
| `preview` | `vite preview` | Preview the production build locally |
| `lint` | `eslint .` | Run ESLint checks |
| `test` | `vitest run` | Run unit tests once |
| `test:watch` | `vitest` | Run tests in watch mode |

---

## 📄 Pages & Routing

The app uses React Router DOM v6 with `<BrowserRouter>`. A `<ScrollToTop>` component smoothly scrolls to top on route changes.

| Route | Page Component | Description |
|-------|---------------|-------------|
| `/` | `Index` | Home — Hero, AboutPreview, PostsCarousel, Committees, Services, JoinUs |
| `/about` | `About` | "من نحن" — POSTS grid + LEADERSHIP team profiles |
| `/story` | `Story` | "قصتنا" — 4-milestone alternating timeline |
| `/portfolio` | `Portfolio` | Mina Emad — Frontend Developer & Designer portfolio |
| `/gallery` | `Gallery` | "معرض أعمال مبدعينا" — category-filterable gallery grid |
| `/committees/:slug` | `CommitteeDetail` | Dynamic page for each of the 7 committees |
| `*` | `NotFound` | 404 error page |

### Navigation
The **Navbar** links to: الرئيسية (`/`), من نحن (`/about`), قصتنا (`/story`), المعرض (`/gallery`).

The **Portfolio** page is accessible via the footer's "Designed by Mina Emad" badge.

---

## 🎨 Design System

### Color Palette (HSL CSS Variables)

| Token | Light Mode | Dark Mode | Hex Approx |
|-------|-----------|-----------|------------|
| `--background` | `214 25% 97%` | `222 47% 11%` | #F5F7FA / #0F172A |
| `--primary` | `213 84% 56%` | same | #2F80ED (Royal Blue) |
| `--accent` | `41 100% 70%` | same | #FFD166 (Sunlight Yellow) |
| `--foreground` | `0 0% 18%` | `220 13% 91%` | #2D2D2D / #E5E7EB |

### Typography

| Family | Usage | Weight |
|--------|-------|--------|
| **Cormorant Garamond** | English headings (`.font-display`) | 500, 600, 700 |
| **Cairo** | Arabic text & headings | 400, 600, 700, 800 |
| **Inter** | English body (`.font-body`) | 400, 500, 600 |

### Custom CSS Utilities (defined in `index.css`)

| Class | Effect |
|-------|--------|
| `.container-soft` | Responsive padding: `px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20` |
| `.text-gradient` | Gradient text using `--gradient-primary` |
| `.glass` | Glassmorphism: 70% card bg + 14px blur + border |
| `.hover-lift` | `translateY(-6px)` + shadow on hover |
| `.wave-divider` | 6px gradient line with rounded ends |
| `.scrollbar-hide` | Cross-browser hidden scrollbar |

### Custom Animations (defined in `tailwind.config.ts`)

| Animation | Description |
|-----------|-------------|
| `fade-in` | `translateY(14px) → 0` + `opacity 0→1` over 0.7s |
| `fade-in-slow` | Opacity-only fade over 1.2s |
| `scale-in` | `scale(0.96) → 1` + opacity over 0.5s |
| `float` | Gentle `translateY(0 → -12px → 0)` loop, 6s |
| `shimmer` | Background position slide, 3s |
| `wave` | `translateX(0 → -25% → 0)`, 12s |

### Shadows

| Token | Description |
|-------|-------------|
| `--shadow-soft` | Subtle blue-tinted shadow |
| `--shadow-elegant` | Deep blue-tinted shadow |
| `--shadow-glow` | Large blue glow |

---

## 📊 Data & Content

All dynamic content lives in **`src/data/site.ts`** as typed arrays:

### `COMMITTEES` (7 items)
Each has: `slug`, `name` (Arabic), `icon` (Lucide icon name), `desc`.

| Slug | Name | Icon |
|------|------|------|
| `academic` | اللجنة الأكاديمية | GraduationCap |
| `media` | اللجنة الإعلامية | Megaphone |
| `design` | لجنة التصميم | Palette |
| `hr` | لجنة الموارد البشرية | Users |
| `pr` | العلاقات العامة | Handshake |
| `fr` | جمع التبرعات | HeartHandshake |
| `events` | لجنة الفعاليات | PartyPopper |

### `POSTS` (6 items)
Each has: `image` (imported asset), `title`, `desc`, `tag`.

### `SERVICES` (3 items)
Each has: `icon`, `title`, `desc`.

### `LEADERSHIP` (6 items)
Each has: `name`, `role`, `initial`.

---

## 🌐 Deployment

### Build

```bash
npm run build    # Output: dist/
```

### Hosting Providers

| Provider | Build Command | Publish Dir |
|----------|--------------|-------------|
| **Netlify** | `npm run build` | `dist/` |
| **Vercel** | `npm run build` | `dist/` |
| **GitHub Pages** | `npm run build` | `dist/` |

> **SPA Note:** Configure the server to redirect all routes to `index.html` for client-side routing to work.

---

## 👥 Credits

### Designer & Developer
- **Mina Emad** — Frontend Developer & Designer

### Community Leadership
| Name | Role |
|------|------|
| أحمد القائد | الرئيس |
| محمد ناصر | نائب الرئيس |
| سارة فؤاد | رئيس اللجنة الأكاديمية |
| ليلى حسن | رئيس لجنة التصميم |
| كريم عماد | رئيس اللجنة الإعلامية |
| نور الدين | رئيس لجنة الفعاليات |

### Open-Source Acknowledgments
shadcn/ui · Radix UI · Tailwind CSS · Framer Motion · Vite · React Router · Lucide Icons · Embla Carousel · Sonner · TanStack React Query

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

**Built with ❤️ by Mina Emad for the ALEXANDERS Community**

*Blending classical art with modern innovation • Est. 2024*
