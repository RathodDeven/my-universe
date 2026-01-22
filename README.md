# My Universe Globe

An interactive Three.js / React Three Fiber personal portfolio — your life and work mapped onto a stylized “planet”.

The core idea:
- A 3D globe (your “universe”) containing districts/streets for projects, work history, skills, books, links, etc.
- A lightweight low‑poly vehicle that “drives” along streets on the globe.
- A top‑down camera follow mode that keeps navigation readable on both desktop and mobile.

## Tech stack

- Vite + React + TypeScript
- Three.js + @react-three/fiber + @react-three/drei
- Zustand (global state for things like vehicle position, selected POI, filters)
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Biome (lint + format). ESLint is intentionally not used.

## Getting started (Bun)

Install dependencies:

```bash
bun install
```

Start dev server:

```bash
bun run dev
```

Build:

```bash
bun run build
```

Preview production build:

```bash
bun run preview
```

## Lint / format (Biome)

```bash
bun run check
bun run lint:fix
bun run format
```

## Assets (models)

Recommended workflow:
- Put `.glb` / `.gltf` models in `public/models/`.
- Keep models low‑poly and small for mobile (aim for \< 1–2MB per model, preferably less).
- Track attribution in a simple `CREDITS.md` later if you use CC‑BY assets.
