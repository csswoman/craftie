# Changelog

All notable changes to Craftie are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Step navigation in the header (Colores · Tipografía · Guía de marca), replacing the Colors/Typography toggle in the sidebar.
- Typography canvas views: Escala, Espécimen and Artículo, set with the applied fonts, scale, spacing and palette.
- Brand guide document: cover, color cards with HEX/RGB/CMYK and tonal scale, type scale, a WCAG contrast matrix (`lib/color/contrastMatrix.ts`) and pieces in use.
- shadcn/ui theme tester (`/tools/theme-tester`): paste any theme, preview it on a page painted only with its variables and audit each shadcn pair against WCAG in light and dark. «Probar el tema shadcn/ui» in Exportar opens it with the current project. Pure parsing and audit live in `lib/export/themeCssVariables.ts` and `lib/export/shadcnThemeAudit.ts`.
- «¿Por qué este color?» in the role editor: `lib/color/roleDerivation.ts` explains each role with measured facts (origin, hue relative to the primary, lightness relative to its layer, chroma against the area it covers, required contrast and corrections).
- «Corregir todo» in the contrast notice: a whole-palette solver (`lib/color/systemContrastSolver.ts`) that repairs every failing role with the smallest combined OKLCH lightness change, respects locked roles and applies as one undo step.
- `LICENSE` (MIT), `CONTRIBUTING.md`, issue and pull request templates, `.editorconfig`, `.nvmrc`.
- Coverage reporting (`pnpm test:coverage`) with thresholds enforced in CI.
- Playwright end-to-end tests (`pnpm test:e2e`) run in CI, and README screenshots.
- Security headers, richer metadata, `robots` and web manifest.

### Changed
- Colors step layout: the palette fills the width with the brand colors (Primario, Secundario, Acento and any extra chart accents), each column with a visible lock. Foundations, neutrals, status, chart series and contrast fixes moved from the sidebar to a collapsible «Colores del sistema» drawer under the canvas.
- Colors toolbar: segmented Paleta · Tonos · Diseños (with a layout picker), a text «Barajar» button, undo/redo and a summary of brand colors that pass AA with their text.
- Tones view is a full-width 50–900 grid, one row per brand color, ringing the tone nearest the original.
- Header: project name opens a menu with Mis proyectos, Docs, theme and the quick guide; the right side keeps only language and Exportar. The Colores step shows «N por corregir» while system pairs fail AA.
- Default theme is now the dark "Graphite" theme (warm charcoal chrome, coral active-tab accent); the light theme lost its green tint. `DESIGN.md` updated.
- The role palette shows full-height vertical columns on wide screens, with role on top, a large hex, the text contrast chip and hover actions.
- Applied fonts in the typography panel are cards with an Aa sample and weight buttons; «Pares / Ajustes» is a fixed segmented control.
- Image color extraction (decode, downscale and clustering) runs in a Web Worker with OffscreenCanvas, falling back to the main thread when unavailable. A 4000×3000 JPEG no longer produces main-thread long tasks (dev build: 63–138 ms before, none after) and both paths return identical colors.
- Package renamed to `craftie`; `engines` and `packageManager` are now declared.
- `RolePaletteContext` split into focused hooks and pure `lib/color/editablePalette` logic.
- `check:component-size` now also covers `src/context`.
- `/select-colors` redirect is now permanent.

### Fixed
- The Colores panel was empty after starting from a custom HEX, and for the example, autosaved or shared palettes. Source colors are now built from any valid HEX.

### Removed
- Unused `ntcjs` dependency and the tracked copy of its package in `package/`.
- Locally generated tooling reports (`.superpowers/`) from version control.
