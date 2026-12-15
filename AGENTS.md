# AGENTS.md

## Project

Craftie is a web app for:

- Color palette generation
- WCAG accessibility validation
- Font pairing recommendations
- Brand guide export

Do not copy copyrighted content, datasets, tables, or text from third-party products, books, or websites.

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- culori

## Rules

- Components < 250 lines.
- Business logic belongs in `/lib`.
- `/lib` must be framework-agnostic.
- Browser-only adapters belong in `/src/lib/browser`, not `/lib`.
- UI may import browser adapters with `@/lib/browser/*`; pure logic should use `@lib/*`.
- One responsibility per module.
- One task per PR.
- Do not implement future phases unless explicitly requested.
- Ask questions when requirements are unclear.

## Roadmap

0. Setup
1. Color Engine
2. Select Colors
3. Choose Inspiration
4. Font Pairings
5. Save & Export

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
