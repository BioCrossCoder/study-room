# AGENTS.md

This file is the single source of truth for project-level rules in this repository (`study-room/web`).
Maintain rules only in this file; do not duplicate but quote them elsewhere.

## Comments

- Do not write comments by default unless the user explicitly asks for them.

## React

- Prefer newer hooks.
- Do not use unnecessary caching hooks such as `useMemo` and `useCallback`.

## Components and Styling

- Prefer components provided by the core dependency component library to keep components consistent.
- On the basis of component consistency and semantic markup, prefer default component styles and add as little custom styling as possible.
- Implement all custom styles with Tailwind CSS utility classes.
- When writing custom styles, order utility classes by color, text, size, and layout.

## Error Handling

- Prefer the utilities provided by `neverthrow` for functions that may throw, instead of using `try-catch` directly.
