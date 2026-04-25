# Installation & Setup Guide

Complete guide for setting up the ALEXANDERS development environment.

---

## System Requirements

| Requirement | Minimum |
|-------------|---------|
| **OS** | Windows 10+, macOS 10.15+, Linux (Ubuntu 20.04+) |
| **Node.js** | 18+ (LTS recommended) |
| **RAM** | 4 GB (8 GB recommended) |
| **Disk** | 500 MB free space |

---

## Step 1 — Install Node.js

### Option A: Node.js + npm

1. Download LTS from [nodejs.org](https://nodejs.org)
2. Run installer with default settings
3. Verify:
   ```bash
   node --version     # v18+
   npm --version      # 8+
   ```

### Option B: Bun (faster alternative)

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash

# Windows (PowerShell as Administrator)
powershell -c "irm bun.sh/install.ps1|iex"

# Verify
bun --version          # 1.0+
```

---

## Step 2 — Get the Code

### Option A: Git Clone
```bash
git clone <repo-url>
cd alexanders-digital-atelier-main
```

### Option B: Download ZIP
1. Download and extract the ZIP from GitHub
2. Open a terminal in the extracted folder

---

## Step 3 — Install Dependencies

**Important:** The Vite project is in the inner directory. Navigate there first:

```bash
cd alexanders-digital-atelier-main
```

Then install:

```bash
# Using npm
npm install

# OR using Bun (faster)
bun install
```

---

## Step 4 — Start Development Server

```bash
npm run dev     # or: bun dev
```

Expected output:
```
VITE v5.4.19  ready in XXms

➜  Local:   http://localhost:8080/
```

Open `http://localhost:8080` in your browser.

### Verify Everything Works

- ✅ Page loads without console errors
- ✅ Hero section with statue image displays
- ✅ Navbar is visible at the top
- ✅ Dark/light mode toggle works (sun/moon slider)
- ✅ Mobile menu appears on small screens (< 768px)
- ✅ Post carousel auto-scrolls and pauses on hover

---

## Troubleshooting

### Port 8080 Already in Use

```bash
# Windows (PowerShell as Admin)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS / Linux
lsof -ti:8080 | xargs kill -9
```

### "Cannot find module" Errors

```bash
# Delete everything and reinstall
# Windows
rmdir /s /q node_modules
del package-lock.json
npm install

# macOS / Linux
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors in VS Code

Press `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

### Module `@/components/...` Not Found

- Make sure you're in the inner `alexanders-digital-atelier-main/` directory (where `vite.config.ts` lives)
- The `@/` alias maps to `./src/` (defined in both `vite.config.ts` and `tsconfig.json`)

### Memory Issues During Build

```bash
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

---

## Recommended Editor Setup

### VS Code Extensions

| Extension | ID |
|-----------|----|
| ESLint | `dbaeumer.vscode-eslint` |
| Tailwind CSS IntelliSense | `bradlc.vscode-tailwindcss` |
| Prettier | `esbenp.prettier-vscode` |

### VS Code Settings (`.vscode/settings.json`)

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "typescript.tsdk": "node_modules/typescript/lib"
}
```

---

## All Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm run dev` | `vite` | Dev server on port 8080 with HMR |
| `npm run build` | `vite build` | Production build → `dist/` |
| `npm run build:dev` | `vite build --mode development` | Dev build |
| `npm run preview` | `vite preview` | Preview production build |
| `npm run lint` | `eslint .` | Run ESLint |
| `npm run test` | `vitest run` | Run tests once |
| `npm run test:watch` | `vitest` | Tests in watch mode |

---

## Next Steps

Once running:

1. Read [README.md](README.md) for project overview
2. Check [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) to understand the architecture
3. Browse [COMPONENTS.md](COMPONENTS.md) for component reference
4. Review [CONTRIBUTING.md](CONTRIBUTING.md) before making changes
5. Keep [QUICK_REFERENCE.md](QUICK_REFERENCE.md) handy for quick lookups

---

*Last Updated: April 2026*
