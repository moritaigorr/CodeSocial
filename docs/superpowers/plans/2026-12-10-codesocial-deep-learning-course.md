# Deep Learning Course Experience Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn `/curso` into a detailed learning workspace for Python from beginner through advanced, while clearly separating published lessons from planned curriculum.

**Architecture:** Keep the current React/Vite app, local course data, lesson navigation, editor, and design tokens. Enrich published lesson data with structured teaching content, render it in the existing lesson panel, and connect the roadmap to actual published modules plus explicitly planned stages. Split files by responsibility and keep every code file at or below 100 physical lines.

**Tech Stack:** React 19, TypeScript, CSS, Vite; no new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-10-codesocial-deep-learning-course-design.md`

## Global Constraints

- Preserve brand, tokens, features, editor behavior, and routes.
- Do not represent planned curriculum as published.
- Do not invent automatic grading, adaptive progress, AI, or Python execution.
- Use Pyra semantic tokens and existing shared components.
- Every code file must have at most 100 physical lines.
- Keep new or adjusted component APIs and states in the catalog and guide.

## Review Focus

- Long lesson content remains readable and navigable on mobile — inspect 320/390px.
- Planned lessons cannot be confused with selectable published lessons — inspect status labels and keyboard behavior.
- Completion totals and active module stay tied to published data — inspect navigation and transitions.
- Code examples stay within the editor's existing behavior — inspect run/output limitations and text.
- Lesson headings and disclosures work with keyboard and screen reader semantics — inspect tab order, focus, and landmarks.

---

### Task 1: Define richer lesson learning content

**Files:**

- Modify: `src/data/types.ts`
- Create: focused content files under `src/data/lesson-content/`
- Modify: existing published lesson data modules
- Modify: `docs/PLANO_CURRICULAR_PYTHON.md`

**Interfaces:**

- Produce structured lesson fields for objective, concept, worked example notes, practice, answer guidance, review, and debugging support.
- Preserve `title`, `summary`, and executable `code` fields for current consumers.

- [x] Add typed fields with Portuguese learner-facing text and keep each file within the 100-line limit.
- [x] Enrich the 12 published lessons with objective, explanation, line-by-line reasoning, practice prompt, answer guidance, review prompt, and debugging help; ensure examples and guidance are technically accurate.
- [x] Verify published lesson count stays 12 and advanced items remain roadmap only.

### Task 2: Render a guided lesson pathway

**Files:**

- Modify: `src/components/lesson-panel.tsx`
- Create: focused lesson content components as needed under `src/components/`
- Modify: relevant `src/styles/` files and style import list

**Interfaces:**

- `LessonPanel` continues to accept active lesson, completion, editor state, and callbacks.
- New content components consume the structured lesson data only.

- [x] Present objective, short concept sections, worked-example annotations, a practice prompt, and explicit answer guidance when provided.
- [x] Keep the existing editor, copy action, completion action, and replace misleading execution output with clear execution guidance.
- [x] Use existing tokens, semantic headings, readable line lengths, mobile stacking, focus, and reduced-motion behavior.

### Task 3: Connect published course to planned beginner-to-advanced roadmap

**Files:**

- Create: `src/data/course-roadmap-status.ts`
- Create: `src/components/course-roadmap.tsx`
- Modify: `src/CoursePage.tsx`
- Modify: focused curriculum styles
- Modify: `docs/design-system/pyra-v1.1/COMPONENT_CATALOG.md` if the component API changes

**Interfaces:**

- Published modules derive from `src/data/course.ts`.
- Roadmap stages continue to use `courseRoadmap` and carry explicit published/planned status.

- [x] Show available lessons as selectable in the published curriculum and future stages as non-selectable planned content.
- [x] Group roadmap across beginner, intermediate, and advanced levels using local curriculum scope.
- [x] Preserve accessible disclosure controls, active/completed lesson states, and truthful lesson counts.
- [x] Document the new composed components and their applicable states.

### Task 4: Validate the full course experience

**Files:**

- Review all changed code, documentation, and styles.

**Interfaces:**

- Existing application and quality scripts.

- [x] Run `npm run quality` and existing Playwright tests, resolving failures caused by the change.
- [x] Run `npm run check:file-length` and fix all code files above 100 lines.
- [x] Inspect desktop/tablet/mobile at 1440, 1024, 768, 390, and 320px; keyboard focus, semantics, contrast, selected/completed/planned states, and editor interaction.
- [x] Report only checks actually performed and identify any remaining limitations.
