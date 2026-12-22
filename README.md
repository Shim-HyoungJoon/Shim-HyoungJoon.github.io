# 심형준 · HyoungJoon Shim — AX Engineer Portfolio

Bilingual (KO / EN) static portfolio designed with a **White Minimal · Project-First** showcase layout.

## Stack

- **Vite + React 19 + TypeScript + Tailwind CSS v4**
- **Pretendard Variable** (`woff2-dynamic-subset`) + **JetBrains Mono Variable**
- **Project-first layout**: compact profile intro followed immediately by 6 visual project cards with category filters (`All`, `AI & Agents`, `Full-stack`) and deep-dive detail drawers
- **lucide-react** icons
- Zero client-side router: shareable URL state uses `?lang=ko|en&project=:id` with `pushState` / `popstate`

## Local development

```bash
npm install
npm run dev
```

On Windows PowerShell where `.ps1` shims are blocked by ExecutionPolicy, use `npm.cmd` and `npx.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview
```

## Editing content

All copy lives in typed `{ ko, en }` dictionaries under `src/content/`:

- `src/content/site.ts` — identity, hero, bio, education, AX principles, UI labels, contact
- `src/content/projects.ts` — the 6 pinned GitHub projects (CueCraft Studio, Orbit, I Can See Your Malware, Pingu Ball, Potato Land, Outstagram)
- `src/content/kdt.ts` — the 14-module KDT learning archive
- `src/content/capabilities.ts` — evidence-linked capability matrix

Missing either `ko` or `en` is caught by `tsc --noEmit`.

## GitHub Pages deployment

1. Create a GitHub repository:
   - User site (recommended, root URL): `Shim-HyoungJoon.github.io`
   - Or project site: `Portfolio` (URL becomes `https://shim-hyoungjoon.github.io/Portfolio/`)
2. Push this folder to `main`.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. `.github/workflows/deploy.yml` builds automatically with the correct `VITE_BASE` and `VITE_SITE_URL` for either user site or project repo.

Manual build check for a subpath:

```bash
VITE_BASE=/Portfolio/ VITE_SITE_URL=https://shim-hyoungjoon.github.io/Portfolio/ npm run build
```

## Language links

- Korean (default): `/` or `/?lang=ko`
- English: `/?lang=en`
- Direct project drawer: `/?lang=en&project=cuecraft`
