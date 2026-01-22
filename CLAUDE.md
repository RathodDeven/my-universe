# Claude instructions (My Universe Globe)

## Goal
Build an optimized, mobile-friendly interactive 3D portfolio globe (React + R3F) where a low-poly vehicle drives along streets and the camera follows in a top-down view.

## Tooling rules
- Use **Bun** for all package management and scripts.
  - Install: `bun install`
  - Add deps: `bun add <pkg>` / `bun add -d <pkg>`
  - Run scripts: `bun run <script>`
- Use **Biome** for formatting + linting.
  - Check: `bun run check`
  - Fix: `bun run lint:fix`
  - Format: `bun run format`
- Tailwind is **v4+** and is configured via `@tailwindcss/vite`.

## Code style
- TypeScript-first; prefer explicit types for shared state.
- Keep components small; put 3D scene code under `src/scene/` (create when needed).
- Centralize interactive state in Zustand stores under `src/state/` (create when needed).

## Performance constraints
- Mobile-first: prefer low-poly models, minimal lights, avoid heavy postprocessing.
- Reduce draw calls where possible; reuse geometries/materials.
- Keep textures small; consider KTX2/Basis later.

## Near-term roadmap
1. Render a basic globe mesh and background.
2. Load a placeholder vehicle model and implement surface movement.
3. Add top-down follow camera and simple touch/keyboard controls.
4. Add POIs (projects/work/skills) with raycast selection + UI overlay.
