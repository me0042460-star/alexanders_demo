# Quick Reference — ALEXANDERS

Fast lookup for common tasks, file locations, and project details.

---

## Essentials

| | |
|---|---|
| **Project** | ALEXANDERS — Student Community Website |
| **Language** | Arabic (RTL) |
| **Framework** | React 18.3.1 + TypeScript 5.8.3 |
| **Build** | Vite 5.4.19 |
| **Styling** | Tailwind CSS 3.4.17 + Framer Motion 12.38.0 |
| **Dev URL** | http://localhost:8080 |
| **Working Dir** | `alexanders-digital-atelier-main/alexanders-digital-atelier-main/` |

---

## Commands

```bash
npm run dev          # Dev server (port 8080)
npm run build        # Production build → dist/
npm run preview      # Preview production build
npm run lint         # ESLint
npm run test         # Vitest (run once)
npm run test:watch   # Vitest (watch mode)
```

---

## Routes

| Route | Page | Navbar? |
|-------|------|---------|
| `/` | Index (Home) | ✅ الرئيسية |
| `/about` | About | ✅ من نحن |
| `/story` | Story Timeline | ✅ قصتنا |
| `/gallery` | Gallery | ✅ المعرض |
| `/portfolio` | Mina Emad Portfolio | ❌ (via footer badge) |
| `/committees/:slug` | Committee Detail | ❌ (via committee cards) |
| `*` | 404 Not Found | — |

---

## Key Files

| What | Where |
|------|-------|
| App routing & providers | `src/App.tsx` |
| All content data | `src/data/site.ts` |
| Design system (CSS vars) | `src/index.css` |
| Tailwind config | `tailwind.config.ts` |
| Vite config | `vite.config.ts` |
| Theme provider | `src/hooks/use-theme.tsx` |
| Utility: `cn()` | `src/lib/utils.ts` |

---

## Component Locations

| Component | Path |
|-----------|------|
| Navbar | `src/components/Navbar.tsx` |
| Footer | `src/components/Footer.tsx` |
| ThemeToggle | `src/components/ThemeToggle.tsx` |
| Hero | `src/components/sections/Hero.tsx` |
| AboutPreview | `src/components/sections/AboutPreview.tsx` |
| PostsCarousel | `src/components/sections/PostsCarousel.tsx` |
| Committees | `src/components/sections/Committees.tsx` |
| Services | `src/components/sections/Services.tsx` |
| JoinUs | `src/components/sections/JoinUs.tsx` |
| shadcn/ui (49) | `src/components/ui/` |

---

## Data Arrays (in `src/data/site.ts`)

| Export | Count | Fields |
|--------|-------|--------|
| `COMMITTEES` | 7 | slug, name, icon, desc |
| `POSTS` | 6 | image, title, desc, tag |
| `SERVICES` | 3 | icon, title, desc |
| `LEADERSHIP` | 6 | name, role, initial |

---

## The 7 Committees

| Slug | Arabic Name |
|------|-------------|
| `academic` | اللجنة الأكاديمية |
| `media` | اللجنة الإعلامية |
| `design` | لجنة التصميم |
| `hr` | لجنة الموارد البشرية |
| `pr` | العلاقات العامة |
| `fr` | جمع التبرعات |
| `events` | لجنة الفعاليات |

---

## Design System

### Color Tokens (CSS Variables)

| Token | Light | Dark |
|-------|-------|------|
| `--primary` | Royal Blue #2F80ED | Same |
| `--accent` | Sunlight Yellow #FFD166 | Same |
| `--background` | #F5F7FA | #0F172A |
| `--foreground` | #2D2D2D | #E5E7EB |

### Fonts

| Class | Font |
|-------|------|
| `.font-display` | Cormorant Garamond |
| `.font-sans` (default) | Cairo, Inter |
| `.font-body` | Inter, Cairo |

### Utility Classes

| Class | Effect |
|-------|--------|
| `.container-soft` | Responsive padding |
| `.text-gradient` | Gradient text (primary) |
| `.glass` | Glassmorphism effect |
| `.hover-lift` | Lift + shadow on hover |
| `.wave-divider` | Gradient divider line |
| `.scrollbar-hide` | Hidden scrollbar |

### Shadows

| Class | Token |
|-------|-------|
| `shadow-soft` | Subtle blue shadow |
| `shadow-elegant` | Deep blue shadow |
| `shadow-glow` | Large blue glow |

---

## Common Tasks

### Add a Page

1. Create `src/pages/MyPage.tsx`
2. Add to `src/App.tsx` routes
3. Add to `NAV` array in `src/components/Navbar.tsx`

### Add Content

Edit `src/data/site.ts` — add to `COMMITTEES`, `POSTS`, `SERVICES`, or `LEADERSHIP` arrays.

### Change Colors

Edit CSS variables in `src/index.css` (`:root` for light, `.dark` for dark).

### Add shadcn Component

```bash
npx shadcn-ui@latest add <name>
```

---

## Path Alias

| Alias | Maps To |
|-------|---------|
| `@/` | `./src/` |

```tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { COMMITTEES } from "@/data/site";
```

---

## Hooks

| Hook | Returns | Purpose |
|------|---------|---------|
| `useTheme()` | `{ theme, toggle }` | Light/dark mode |
| `useIsMobile()` | `boolean` | Is viewport < 768px |
| `useToast()` | `{ toasts, toast, dismiss }` | Toast notifications |

---

## Commit Format

```
type(scope): subject
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Port 8080 in use | Kill the process using it |
| Module not found | `rm -rf node_modules && npm install` |
| TS errors in editor | Restart TS Server (Ctrl+Shift+P) |
| Build fails | Clear `dist/`, reinstall deps, try again |
| Styles not updating | Hard refresh (Ctrl+Shift+R) |

---

## Documentation Files

| File | Purpose |
|------|---------|
| [README.md](README.md) | Full project overview |
| [COMPONENTS.md](COMPONENTS.md) | Component reference |
| [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | Architecture & file structure |
| [INSTALLATION.md](INSTALLATION.md) | Setup guide |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [QUICK_REFERENCE.md](QUICK_REFERENCE.md) | This file |

---

*Last Updated: April 2026*
