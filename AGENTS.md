# Project workflow

For any visual change, read these sources first:

1. `docs/design-system/pyra-v1.1/AGENTS.md`
2. `docs/design-system/pyra-v1.1/DESIGN_SYSTEM.md`
3. `docs/design-system/pyra-v1.1/COMPONENT_GUIDE.md`
4. `docs/design-system/pyra-v1.1/DESIGN_REFERENCE.png`

Treat `DESIGN_SYSTEM.md` as the visual source of truth and the image as
conceptual inspiration. Preserve the current product identity and features.
Do not invent claims, prices, student counts, ratings, links, or functionality.

Use existing semantic tokens and shared components. Do not introduce raw
colors, fonts, spacing, radii, or shadows in component styles. Changes to the
brand, core palette, type system, grid, or foundational tokens require explicit
approval. For a new reusable component or variant, follow the component guide,
document its API and states, and add it to the visual catalog in the same work.

Before finishing visual work, run the project quality workflow and inspect
desktop, tablet, and mobile layouts, keyboard focus, semantics, contrast, and
interaction states. Only report visual checks that were actually performed.

Keep every code file at or below 100 physical lines. Run
`npm run check:file-length` after code changes.
