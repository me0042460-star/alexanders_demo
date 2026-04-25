# Component Documentation

Accurate reference for every component in the ALEXANDERS project, reflecting the real codebase.

## Table of Contents

1. [Layout Components](#layout-components)
2. [Section Components](#section-components)
3. [Page Components](#page-components)
4. [Custom Hooks](#custom-hooks)
5. [UI Library (shadcn/ui)](#ui-library)

---

## Layout Components

### Navbar

**File:** `src/components/Navbar.tsx`

**Behavior:**
- **Fixed** at the top of the viewport (`z-50`).
- On scroll (`scrollY > 16`): padding shrinks (`py-5 → py-3`) and the nav bar gets a **glass** effect (`backdrop-filter: blur`) with `shadow-soft`.
- At the top of the page: fully transparent background.
- Mobile menu (`< md`) opens as a glass dropdown with `animate-fade-in`.
- Closes automatically on route change via `useEffect` watching `pathname`.

**Navigation Links (hardcoded in `NAV` array):**
| Label | Route |
|-------|-------|
| الرئيسية | `/` |
| من نحن | `/about` |
| قصتنا | `/story` |
| المعرض | `/gallery` |

**Active Route Indicator:** A small `bg-gradient-primary` underline bar beneath the active link.

**Contains:** `<ThemeToggle />` and a mobile `<Button>` with `<Menu>` / `<X>` icons.

**Props:** None — reads route from `useLocation()`.

**Usage:**
```tsx
import Navbar from "@/components/Navbar";
<Navbar />
```

---

### Footer

**File:** `src/components/Footer.tsx`

**Layout:** 4-column responsive grid (`md:grid-cols-4`).

**Columns:**
1. **Brand (spans 2):** Logo "A" badge + "ALEXANDERS" + description + social icons (Instagram, Twitter, LinkedIn, GitHub, Mail).
2. **روابط:** Links to `/about`, `/story`, `/gallery`, `/#committees`, `/#join`.
3. **قانوني:** "سياسة الخصوصية" and "الشروط والأحكام" (placeholder `#` links).

**Bottom Bar:**
- Copyright: `© 2025 ALEXANDERS`
- **Designer Badge:** `🎨 Designed by Mina Emad` — a prominent pill-shaped link to `/portfolio` with hover scale/glow animation.

**Social Icons:** All currently link to `#` placeholders.

**Props:** None.

---

### ThemeToggle

**File:** `src/components/ThemeToggle.tsx`

**Design:** A 68px wide, 40px tall rounded pill that acts as a slider between sun and moon.

**Visual Details:**
- **Light mode background:** Sky-blue to yellow gradient. Sun thumb has sun rays (4 rotated lines). A white cloud blur shape appears.
- **Dark mode background:** Deep blue gradient. Moon thumb has craters (3 small circles). Stars twinkle (4 animated white dots).
- **Thumb animation:** `motion.div` with `layout` and spring physics (`stiffness: 500, damping: 30`).
- **Icon transitions:** `AnimatePresence mode="wait"` rotates icons in/out.

**State:** Reads `theme` and `toggle` from `useTheme()` hook.

**Props:** None.

---

### NavLink

**File:** `src/components/NavLink.tsx`

**Purpose:** A thin wrapper around React Router's `<NavLink>` that accepts separate `className`, `activeClassName`, and `pendingClassName` strings (instead of the function-based `className` API).

**Props:**
```typescript
interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
}
```

**Note:** This component is defined but **not used** by the Navbar (the Navbar uses `<Link>` with manual `pathname` comparison instead). It's available for future use.

---

## Section Components

### Hero

**File:** `src/components/sections/Hero.tsx`

**Layout:** Two-column grid on `lg:` screens. Right column (order-2 on mobile) has text; left column has the hero image.

**Text Column (RTL = text-right):**
- Pill badge: `HeartHandshake` icon + "كوميونيتي طلابي تطوعي • Est. 2024"
- Heading: "مرحباً بكم في **ALEXANDERS**" (gradient text)
- Subtext paragraph
- Two buttons: "تعرّف علينا" (link to `/about`) + "انضم إلينا" (anchor to `#join`)
- Statistics: 3-column grid showing `7` لجان, `+30` نشاط, `+500` عضو

**Image Column:**
- `hero-statue.webp` in a `3/4` aspect ratio rounded container with gradient primary blur glow behind it.
- Floating glass chip at bottom-left: "إبداع بلا حدود — فن × تكنولوجيا" (hidden on small screens).

**Decorations:**
- Sun glow (`bg-gradient-sun`) top-left
- Primary glow bottom-right
- 6 floating emojis (`🎉 ✨ 🎨 💙 🌟 🎈`) with `motion` y-float + rotation

**Props:** None.

---

### AboutPreview

**File:** `src/components/sections/AboutPreview.tsx`

**Section ID:** `#about`

**Content:**
- "من نحن" label + "عائلة **طلابية** بقلب واحد" heading
- Description paragraph in Egyptian Arabic dialect
- Large clickable image (Unsplash team photo) linking to `/about` with hover zoom + overlay "اكتشف المزيد"
- "اكتشف رحلتنا الكاملة →" link to `/about`
- Gradient wave divider at bottom

**Props:** None.

---

### PostsCarousel

**File:** `src/components/sections/PostsCarousel.tsx`

**Mechanism:** Custom `requestAnimationFrame`-based infinite ticker (NOT Embla Carousel).

**How it works:**
1. The `POSTS` array is duplicated: `[...POSTS, ...POSTS]` to create a seamless loop.
2. A `laneRef` div is laid out as `flex flex-nowrap w-max`.
3. A `viewportRef` div wraps it with `overflow-hidden`.
4. On each rAF tick, `viewport.scrollLeft += 0.06 * delta` (60px/sec).
5. When `scrollLeft >= singleWidth` (half the lane), it snaps back by `singleWidth`.
6. Pauses on `mouseenter`, resumes on `mouseleave`.
7. Uses `ResizeObserver` and `window.resize` to recalculate widths.

**Heading:** "آخر المستجدات" / "أحدث **الفعاليات** والإعلانات"

**Card Size:** `w-[84vw] sm:w-[520px] lg:w-[560px] xl:w-[620px]`

**Each card shows:** Image (16/10 aspect) + tag badge + title + description. Fallback image on error.

**Props:** None — reads from `POSTS` in `site.ts`.

---

### Committees

**File:** `src/components/sections/Committees.tsx`

**Section ID:** `#committees`

**Layout:** Horizontal scrollable container (`overflow-x-auto snap-x`) with chevron navigation buttons.

**Scroll Buttons:**
- Left and right circular buttons appear conditionally based on scroll position.
- Uses `scrollBy({ left: ±320, behavior: "smooth" })`.
- Note: The left button shows `ChevronRight` and the right shows `ChevronLeft` (RTL-aware).

**Cards:** Each card is `w-72 snap-start` and links to `/committees/:slug`.

**Card Contents:**
- Gradient icon box (dynamically resolved from `lucide-react` via `(Icons as any)[c.icon]`)
- Committee name + description
- "اعرف المزيد ←" appears on hover

**Heading:** "سبع **لجان**، عائلة واحدة"

**Props:** None — reads `COMMITTEES` from `site.ts`.

---

### Services

**File:** `src/components/sections/Services.tsx`

**Layout:** 3-column grid (`md:grid-cols-3`).

**Background:** `bg-surface/50`.

**Heading:** "ما نقدّمه" / "What We **Offer**"

**Each card:**
- Dynamic icon from `lucide-react`
- Icon container: `bg-accent/20` → `bg-accent` on hover
- Title + description

**Data Source:** `SERVICES` array from `site.ts` (3 items: أنشطة تطوعية, فعاليات وحفلات, ورش ودورات).

**Props:** None.

---

### JoinUs

**File:** `src/components/sections/JoinUs.tsx`

**Section ID:** `#join`

**Design:** Full-width rounded card (`rounded-[2.5rem]`) with `bg-gradient-primary`.

**Decorations:**
- Yellow accent blur top-right
- White blur bottom-left
- Dot grid overlay

**Content:**
- `Sparkles` icon
- "يلا انضم لـ **العيلة** 🎉"
- CTA button: "انضم إلينا الآن" linking to `#` (placeholder)

**Props:** None.

---

## Page Components

### Index (Home)

**File:** `src/pages/Index.tsx` — Route: `/`

**Composition:** `Navbar` → `Hero` → `AboutPreview` → `PostsCarousel` → `Committees` → `Services` → `JoinUs` → `Footer`

---

### About

**File:** `src/pages/About.tsx` — Route: `/about`

**Sections:**
1. **Hero section:** "من نحن" label → "نصنع **المستقبل** معًا" heading → description paragraph.
2. **Posts grid:** 2-3 column grid of all 6 `POSTS` items as cards with images, tags, titles, descriptions. Each card uses `whileInView` animation.
3. **Leadership section:** "عقول **تقود** الرؤية" heading → 2-3 column grid of 6 `LEADERSHIP` members. Each member has a gradient circle with their initial, name, and role.

---

### Story

**File:** `src/pages/Story.tsx` — Route: `/story`

**Data:** `STORY_CARDS` (4 items built from `POSTS` images):
1. البداية
2. أول لقاء
3. مرحلة النمو
4. اليوم والرؤية

**Layout:** Vertical timeline with:
- A gradient vertical line (`bg-gradient-to-b from-primary`) centered on `lg:` or right-aligned on mobile.
- Dot markers at each milestone.
- Alternating card layout: even items show image left / text right; odd items reverse.
- On mobile: description appears as hover overlay on the image.

---

### Portfolio

**File:** `src/pages/Portfolio.tsx` — Route: `/portfolio`

**Content:**
1. **Header:** "المصمم" label → "Mina **Emad**" → "Frontend Developer & Designer" → Arabic bio.
2. **Social links:** Email, GitHub, LinkedIn, Twitter, Instagram (all `#` placeholders except email).
3. **Avatar:** Large gradient circle with "M" initial + floating `Sparkles` icon.
4. **Skills:** 8 pill badges: React, TypeScript, Tailwind CSS, UI/UX Design, Framer Motion, Figma, Next.js, Node.js.
5. **CTA card:** Gradient card → "لديك مشروع في بالك؟" → email link.

---

### Gallery

**File:** `src/pages/Gallery.tsx` — Route: `/gallery`

**Data:** 8 `GalleryItem` objects with Unsplash images.

**Categories:** الكل, تصميم, تطوير, فيديو, تصوير, فن

**Filtering:** `useState` for `selectedCategory`. Buttons toggle filter. Items use Framer Motion `layout` for animated filtering.

**Grid:** `sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`

**Empty State:** "لا توجد أعمال في هذه الفئة حالياً"

---

### CommitteeDetail

**File:** `src/pages/CommitteeDetail.tsx` — Route: `/committees/:slug`

**Dynamic Data:** Reads `slug` from `useParams()` and finds matching committee in `COMMITTEES`.

**404 Handling:** If committee not found, shows "اللجنة غير موجودة" with link to home.

**Layout:**
- Header: Dynamic icon (from `lucide-react`) + committee name + description.
- Two-column grid:
  - **Activities card:** 4 hardcoded items (ورش عمل أسبوعية, مشاريع جماعية, جلسات معرفة, مسابقات داخلية).
  - **Team card:** 6 hardcoded names (أحمد, سارة, محمد, ليلى, كريم, نور) with avatar circles.
- Back link to `/#committees`.

---

### NotFound

**File:** `src/pages/NotFound.tsx` — Route: `*`

**Behavior:** Logs `console.error` with the attempted pathname. Shows "404" heading + "Oops! Page not found" + link to home.

---

## Custom Hooks

### useTheme

**File:** `src/hooks/use-theme.tsx`

**Exports:** `ThemeProvider` (context provider) + `useTheme()` hook.

**State:** `"light" | "dark"` stored in `localStorage` under key `alex-theme`.

**Initialization:** Checks `localStorage` → falls back to `prefers-color-scheme: dark` media query → defaults to `"light"`.

**Effect:** Toggles `.dark` class on `document.documentElement` and persists to `localStorage`.

**API:**
```tsx
const { theme, toggle } = useTheme();
// theme: "light" | "dark"
// toggle: () => void — switches between light/dark
```

---

### useIsMobile

**File:** `src/hooks/use-mobile.tsx`

**Breakpoint:** `768px` (defined as `MOBILE_BREAKPOINT` constant).

**Mechanism:** Uses `matchMedia` + `change` event listener. Returns `boolean`.

```tsx
const isMobile = useIsMobile(); // true if window.innerWidth < 768
```

---

### useToast

**File:** `src/hooks/use-toast.ts`

**Pattern:** External store with reducer + listeners (not a React context).

**API:**
```tsx
const { toasts, toast, dismiss } = useToast();

toast({
  title: "Success",
  description: "Done!",
});
```

**Config:** `TOAST_LIMIT = 1`, `TOAST_REMOVE_DELAY = 1000000ms`.

---

## UI Library

The project includes **49 shadcn/ui components** in `src/components/ui/`. These are Radix UI-based, accessible components styled with Tailwind CSS.

### Full List

accordion, alert-dialog, alert, aspect-ratio, avatar, badge, breadcrumb, button, calendar, card, carousel, chart, checkbox, collapsible, command, context-menu, dialog, drawer, dropdown-menu, form, hover-card, input-otp, input, label, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner, switch, table, tabs, textarea, toast, toaster, toggle-group, toggle, tooltip, use-toast (re-export).

### Key Components Used by the Project

| Component | Where Used |
|-----------|-----------|
| `button` | Hero CTA, JoinUs CTA, Navbar mobile toggle |
| `tooltip` | `TooltipProvider` wraps entire app |
| `toaster` + `sonner` | Both rendered in `App.tsx` for notifications |
| `carousel` | Available but PostsCarousel uses custom rAF ticker instead |

### Adding More shadcn Components

```bash
npx shadcn-ui@latest add [component-name]
```

Configuration is in `components.json` (style: default, baseColor: slate, cssVariables: true).

---

*Last Updated: April 2026*
