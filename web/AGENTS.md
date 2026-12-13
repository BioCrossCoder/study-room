# AGENTS.md

This file is the single source of truth for project-level rules in this repository (`study-room/web`).
Maintain rules only in this file; do not duplicate but quote them elsewhere.

## Minimal Changes

**Do not change code that changes neither behavior nor file organization.**
**No behavior change and no file organization change means no edit.**
**No behavior change and no file organization change means no edit — not even a small one.**

- An edit qualifies only if it changes behavior (runtime or types) or changes file organization (add, delete, move, or rename files or packages).
- Do not add UX or perceived-experience improvements — Suspense boundaries, scroll handling, transitions, loading states, and the like — unless the user explicitly asks for them.
- Reformatting, comment churn, speculative abstractions, and "while I am here" cleanups never qualify.
- Code that this change made dead, and errors caused by this change, are part of the change.
- When unsure whether an edit is functional, do not make it.

## Comments

- Do not write comments by default unless the user explicitly asks for them.

## React

- Prefer newer hooks, APIs, and syntax.
- Do not use unnecessary caching hooks such as `useMemo` and `useCallback`.
- Do not wrap `useContext` in a custom hook; use `use(Context)` directly where needed.

## Components and Styling

- Prefer components provided by the core dependency component library to keep components consistent.
- On the basis of component consistency and semantic markup, prefer default component styles and add as little custom styling as possible.
- Implement all custom styles with Tailwind CSS utility classes.
- When writing custom styles, order utility classes by color, text, size, and layout.

## Error Handling

- Prefer the utilities provided by `neverthrow` for functions that may throw, instead of using `try-catch` directly.

## Git Staging

- Stage mechanical changes directly with `git add` after editing, without leaving them in the working tree:
  - changes limited to import/export statements, identifier references, or renames;
  - whole-file deletions;
  - newly added index files that only re-export;
  - newly added files that are logically identical to a deleted file, e.g. code moved to another package with only import path changes.

## Scope of Changes

- Never modify build configuration, including `tsconfig*.json`, `vite.config.ts`, `wxt.config.ts` other bundler/framework configs.
- Modify `package.json` only when necessary: adding a dependency or revising its version is allowed; removing a dependency on its own is not.
- Modify the lockfile only by running `pnpm install` after a `package.json` change; never edit it by hand.
- Do not modify README or other documentation files that the user did not mention.
