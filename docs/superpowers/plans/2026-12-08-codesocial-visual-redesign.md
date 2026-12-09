# CodeSocial Visual Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the CodeSocial catalog, course path, and lesson screens a calm cream, coffee, and soft-gold visual identity while preserving the landing page layout and all existing behavior.

**Architecture:** Keep the existing React screen flow and CSS architecture. Replace the current green/lime design tokens with warm neutral tokens, then restyle shared shell, catalog/course screens, and the four lesson stages in `src/styles.css`; only color, font, border, shadow, and surface treatments may change on the landing page.

**Tech Stack:** React 19, TypeScript, Vite, existing CSS in `src/styles.css`; no new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-08-codesocial-visual-redesign-design.md`

## Global Constraints

- Use React and CSS already in the project; do not add dependencies.
- Keep existing flows and URLs.
- Preserve the landing page layout and content; change only colors, fonts, and visual finish.
- Preserve lesson content, navigation, progress, unlock rules, and exercises.
- Adapt the visual treatment to small screens and retain visible focus and readable contrast.
- Use warm cream, ivory, coffee brown, muted brown-gray, and soft gold; keep code panels dark.

## Review Focus

- Landing page geometry and section order remain unchanged — compare JSX structure before and after; no landing markup changes.
- Course themes retain their course-specific identity while fitting the shared warm palette — inspect each course theme selector.
- Long lesson text and code remain readable at desktop and mobile widths — inspect line lengths, wrapping, and horizontal code overflow.
- Disabled and locked items remain distinguishable — inspect locked course lessons and unavailable controls.
- Keyboard focus and selected/correct/wrong answer states remain apparent — inspect `:focus-visible`, answer states, and progress indicators.

---

### Task 1: Establish the warm visual system

**Files:**
- Modify: `src/styles.css` (`:root`, shared header, buttons, links, page backgrounds)
- Modify: `index.html` (`theme-color` only)

**Interfaces:**
- Produces shared tokens: `--canvas: #f6f1e6`, `--surface: #fffcf5`, `--ink: #392b1c`, `--muted: #796e5d`, `--line: #e4dac8`, `--pale: #efe5d2`, `--accent: #c88f37`, and `--accent-strong: #a87427`.
- Use Georgia as the display serif and existing DM Sans for body and controls; retain DM Mono for code and compact technical metadata.

- [x] **Step 1: Replace the global green/lime tokens with the warm tokens above.** Add warm focus-visible and selection colors; retain a distinct dark code surface token.
- [x] **Step 2: Restyle shared header, links, buttons, separators, and common text selectors to consume tokens instead of hard-coded green colors.** Do not alter landing page JSX or layout declarations.
- [x] **Step 3: Set `index.html` theme-color to `#f6f1e6`.** Keep all other document metadata unchanged.
- [x] **Step 4: Review the diff to confirm only style-level landing changes occurred.** Check no section dimensions, layout rules, text, or markup changed.

### Task 2: Redesign catalog and course-path screens

**Files:**
- Modify: `src/styles.css` (topics/catalog selectors around `.project-topics`; course selectors around `.learn-page`, `.course-progress`, `.course-path`, `.course-level`, `.course-lesson`)

**Interfaces:**
- Consumes global tokens from Task 1.
- Leaves the screen markup and interactions in `src/App.tsx` unchanged.

- [x] **Step 1: Restyle catalog headings, topic cards/posters, tags, and carousel hint using ivory surfaces, coffee text, and restrained gold accents.** Remove green, blue, and purple course-specific poster palettes in favor of warm tonal variations that remain distinguishable.
- [x] **Step 2: Restyle course progress, level sections, lesson rows, locked states, and completion states.** Keep all current sizing and responsive layout behavior unless a color/font adjustment is needed for legibility.
- [x] **Step 3: Review CSS selectors for remaining legacy green/lime values in catalog and course-path sections.** Replace those that conflict with the approved palette while preserving semantic state contrast.

### Task 3: Redesign lesson reading and practice screens

**Files:**
- Modify: `src/styles.css` (lesson selectors beginning at `/* Lesson screen */`)

**Interfaces:**
- Consumes global tokens from Task 1.
- Uses existing four-stage lesson flow and markup in `src/App.tsx` without content or behavior changes.

- [x] **Step 1: Restyle lesson header, step navigation, objective, concept, example, and takeaway surfaces.** Use warm light surfaces, coffee headings, muted brown body text, soft borders, and subdued shadows; make stage navigation visually compact.
- [x] **Step 2: Restyle code blocks and playground framing while keeping the code editor surface dark and code text high-contrast.** Preserve horizontal overflow handling.
- [x] **Step 3: Restyle exercise cards, answer options, hints, feedback, and next-step action.** Keep selected, correct, incorrect, disabled, and focus states distinguishable with accessible color contrast.
- [x] **Step 4: Review lesson rules at 900px and 560px breakpoints.** Preserve the existing responsive column changes and stack actions without introducing horizontal page overflow.

### Task 4: Full visual review and build check

**Files:**
- Review: `src/styles.css`, `src/App.tsx`, `index.html`

**Interfaces:**
- Consumes all styles from Tasks 1–3.

- [x] **Step 1: Review every screen state: landing, catalog, course path, lesson objective, concept, example, and practice.** Confirm the landing page layout stayed fixed and all other screens use the approved visual direction.
- [x] **Step 2: Review the changed-file list and summarize the updated visual areas and any visual limitations.**
