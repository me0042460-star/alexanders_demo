# Contributing to ALEXANDERS

Thank you for your interest in contributing! This guide explains how to work on the project effectively.

---

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Setup](#setup)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Commit Messages](#commit-messages)
6. [Pull Request Process](#pull-request-process)
7. [Common Tasks](#common-tasks)

---

## Code of Conduct

- Be respectful and constructive
- Focus on what's best for the community
- No harassment, discrimination, or personal attacks

---

## Setup

```bash
# 1. Fork and clone
git clone https://github.com/<your-username>/alexanders-digital-atelier.git
cd alexanders-digital-atelier-main/alexanders-digital-atelier-main

# 2. Install dependencies
npm install

# 3. Create feature branch
git checkout -b feature/your-feature-name

# 4. Start dev server
npm run dev    # → http://localhost:8080
```

---

## Development Workflow

### 1. Create a Branch

```bash
git checkout -b <type>/<description>
```

| Prefix | Use For |
|--------|---------|
| `feature/` | New features |
| `fix/` | Bug fixes |
| `docs/` | Documentation |
| `refactor/` | Code refactoring |
| `style/` | Formatting / style-only changes |
| `test/` | Test additions |
| `chore/` | Build / tooling / dependencies |

### 2. Make Changes

- Follow the [coding standards](#coding-standards) below
- Test in the browser (check both light & dark modes)
- Test mobile responsiveness (resize to < 768px)

### 3. Check Quality

```bash
npm run lint        # ESLint checks
npm run test        # Unit tests
npm run build       # Verify production build works
```

### 4. Commit & Push

```bash
git add .
git commit -m "feat(navbar): add language toggle"
git push origin feature/your-feature
```

### 5. Open a Pull Request

---

## Coding Standards

### TypeScript

```tsx
// ✅ Use explicit types
const count: number = 0;

// ✅ Use interfaces for component props
interface MyComponentProps {
  title: string;
  count?: number;
}

// ✅ Use proper function components
export default function MyComponent({ title, count = 0 }: MyComponentProps) {
  return <div>{title}: {count}</div>;
}

// ❌ Avoid 'any'
// const value: any = something;
```

### File Organization

| Type | Location | Naming |
|------|----------|--------|
| Layout components | `src/components/` | PascalCase (`Navbar.tsx`) |
| Section components | `src/components/sections/` | PascalCase (`Hero.tsx`) |
| Pages | `src/pages/` | PascalCase (`About.tsx`) |
| Hooks | `src/hooks/` | kebab-case (`use-theme.tsx`) |
| Utilities | `src/lib/` | camelCase (`utils.ts`) |
| Content data | `src/data/` | camelCase (`site.ts`) |
| Static assets | `src/assets/` | kebab-case (`hero-statue.webp`) |

### Styling

This project uses **Tailwind CSS** with a custom design system defined in `index.css` and `tailwind.config.ts`.

```tsx
// ✅ Use design system tokens
<div className="bg-primary text-primary-foreground shadow-soft">

// ✅ Use custom utility classes
<div className="container-soft glass hover-lift">

// ✅ Use cn() for conditional classes
import { cn } from "@/lib/utils";
<div className={cn("base-class", isActive && "text-primary")}>

// ❌ Avoid hardcoded colors
// <div className="bg-[#2F80ED]">  ← use bg-primary instead
```

### Import Order

```tsx
// 1. React / React ecosystem
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// 2. Third-party libraries
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

// 3. Internal components / hooks / utilities
import Navbar from "@/components/Navbar";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

// 4. Data / assets
import { COMMITTEES } from "@/data/site";
import heroImg from "@/assets/hero-statue.webp";
```

---

## Commit Messages

### Format

```
<type>(<scope>): <subject>

<body>          ← optional
<footer>        ← optional
```

### Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `style` | Formatting, whitespace (no logic change) |
| `refactor` | Code refactoring (no feature/fix) |
| `perf` | Performance improvement |
| `test` | Adding/updating tests |
| `chore` | Build process, dependencies |

### Examples

```
feat(gallery): add category filter animation
fix(carousel): prevent scroll jump on resize
docs: update component documentation
refactor(committees): extract scroll logic into custom hook
chore: update framer-motion to v13
```

### Rules
- Use imperative mood ("add", not "added")
- Don't capitalize first letter
- No period at the end
- Limit subject to 50 characters

---

## Pull Request Process

### Before Creating PR

- [ ] `npm run lint` passes
- [ ] `npm run test` passes
- [ ] `npm run build` succeeds
- [ ] Tested in browser (light mode + dark mode)
- [ ] Tested mobile layout (< 768px)
- [ ] Documentation updated if needed

### PR Template

```markdown
## Description
Brief description of what this PR does.

## Type
- [ ] Feature
- [ ] Bug fix
- [ ] Documentation
- [ ] Refactor

## Testing
- [ ] Tested in Chrome
- [ ] Tested dark mode
- [ ] Tested mobile layout

## Screenshots
(if applicable)
```

### Review Process

1. Maintainer reviews the code
2. Feedback is provided as comments
3. Address requested changes
4. Re-request review
5. PR is merged when approved

---

## Common Tasks

### Add a New Page

1. Create `src/pages/MyPage.tsx`
2. Add route in `src/App.tsx`:
   ```tsx
   import MyPage from "./pages/MyPage.tsx";
   // Inside <Routes>:
   <Route path="/my-page" element={<MyPage />} />
   ```
3. Add navigation link in `src/components/Navbar.tsx` (in the `NAV` array)
4. Use `<Navbar />` and `<Footer />` in the page layout

### Add a New Section Component

1. Create `src/components/sections/MySection.tsx`
2. Import and use it in the relevant page
3. If it needs data, add to `src/data/site.ts`

### Add a New Committee

Edit `src/data/site.ts`:
```typescript
export const COMMITTEES = [
  // ...existing committees
  {
    slug: "new-committee",
    name: "لجنة جديدة",
    icon: "IconName",         // Must be a valid Lucide icon name
    desc: "وصف اللجنة الجديدة."
  },
];
```

The committee detail page at `/committees/new-committee` will automatically work.

### Add a New Post/Activity

Edit `src/data/site.ts`:
```typescript
import newImage from "@/assets/new-image.jpg";

export const POSTS = [
  // ...existing posts
  {
    image: newImage,
    title: "عنوان النشاط",
    desc: "وصف النشاط.",
    tag: "نوع النشاط",
  },
];
```

### Add a shadcn/ui Component

```bash
npx shadcn-ui@latest add <component-name>
```

The component will be added to `src/components/ui/`.

### Change Theme Colors

Edit `src/index.css` — modify the CSS variables in `:root` (light mode) and `.dark` (dark mode).

---

## Accessibility Guidelines

- Use semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`, `<button>`)
- Add `alt` text to all images
- Use proper heading hierarchy (`h1` → `h2` → `h3`)
- Ensure keyboard navigation works
- Add `aria-label` to icon-only buttons
- Maintain sufficient color contrast (4.5:1 ratio)

---

## Performance Guidelines

- Use `loading="lazy"` on images below the fold
- Use Framer Motion's `viewport={{ once: true }}` to avoid re-animating
- Keep components focused and avoid deep nesting
- Use `React.memo()` only when profiling shows a need

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to ALEXANDERS! 🚀**
