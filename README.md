# Craftie

Craftie is a web studio for building brand systems from color, inspiration, and typography. It takes users from a curated style, an image, or a single HEX color to an editable palette, validates it for legibility, pairs it with type, and exports a reusable brand guide. The studio is available in Spanish and English and requires no account.

## Screenshots

![Colors step with the brand palette (dark theme)](docs/screenshots/workspace-dark.png)
![Colors step with the brand palette (light theme)](docs/screenshots/workspace-light.png)
![Typography step with pairings and type scale](docs/screenshots/typography.png)

## What it currently does

### Studio layout

- Three steps in the header: **1 · Colors**, **2 · Typography**, and **3 · Brand guide**. The Colors step shows an «N to fix» badge while system color pairs fail WCAG AA.
- The project name in the header opens a menu with My projects, Docs, the light/dark theme, and a quick guide; the right side keeps only the language switch (ES/EN) and Export.
- Colors step: the brand palette (Primary, Secondary, Accent, and any extra chart accents) fills the width, each column with its hex, name, text contrast, and a lock. A toolbar switches between **Palette**, **Tones** (a full-width 50–900 grid per brand color), and **Layouts** (mockups, illustration, and paint), with Shuffle, undo/redo, a color vision simulator, and a summary of colors that pass AA with their text.
- Foundations, neutral scale, status colors, chart series, source colors, and contrast fixes live in the collapsible **System colors** drawer under the canvas.
- Typography and Brand guide keep a tools sidebar. On mobile and tablet, tools move to a bottom dock.

### Inspiration and color extraction

- Choose from a set of curated inspiration styles with names, descriptions, seed colors, and moods.
- Upload a local image to extract dominant colors in the browser.
- Validate image inputs and show a preview with the file name.
- Classify extracted palettes as pastel, vivid, dark, or neutral.
- Regenerate extraction for the same image and manually change the palette type.
- Start from a single HEX color, or add colors manually using HEX values.
- Pick colors from the image by hand; extraction runs in a Web Worker so large photos do not block the page.

### Color system

- Derive a semantic palette from selected colors.
- Work with system roles such as background, surface, text, primary, accent, and status colors.
- Generate neutrals, accents, and variants using OKLCH-based formulas.
- Edit colors, names, and role assignments from the inspector.
- Adjust hue, lightness, and chroma with non-destructive controls.
- Keep source colors, semantic tokens, and derived roles separate.
- Configure light and dark themes with per-role overrides.
- View the palette as brand columns, tonal scales, seven UI mockups (dashboard, landing, player, analytics, mobile app, editorial, store), an illustration, and paint.
- Edit colors and text directly from a mockup by clicking an element.
- Shuffle unlocked roles (Alt+R) and lock the colors you want to keep.
- Inspect shades, candidates, data series, and color compositions to understand how the system behaves.

### Accessibility

- Calculate relative luminance and contrast ratios.
- Evaluate semantic color pairs against WCAG 2.2.
- Show compliance states for normal and large text at AA and AAA levels.
- Suggest OKLCH lightness adjustments to move a color toward the target contrast level, per role or for the whole palette at once («Fix all»).
- Explain each role («Why this color?») with measured facts: origin, hue, lightness, chroma, and required contrast.
- Simulate protanopia, deuteranopia, tritanopia, and grayscale on the canvas without changing the palette.
- Show a complementary APCA reading and warn when WCAG and APCA disagree.
- Preview real text with the palette combinations.

### Typography

- Browse a curated catalog of around 100 heading and body font pairings.
- Recommend pairings based on the selected style's mood.
- Request three Gemini suggestions from the curated catalog using the active palette, industry, and desired emotion.
- Explore variable font axes from Google Fonts or a local upload with live specimens and see an estimated readability score for heading, body, and button text in the active theme.
- Download a Lucide SVG sprite colored with the active palette.
- Filter pairings by characteristics and inspect their metadata.
- Preview applied typography on the current palette.
- Pin the heading or body font independently while previewing other pairings.
- Adjust the base type scale, scale ratio, spacing, and weights, and tune 10 text roles (hero, headline, body, button…).
- Preview the type as a scale, a specimen, or an article set in the palette.
- Load font families from Google Fonts or upload local fonts for headings or body text.
- Temporarily retain custom fonts and the selected pairing in the browser.

### Brand guide and export

- Generate a brand guide document: cover, color cards with HEX/RGB/CMYK and tonal scale, type scale, a WCAG contrast matrix, and pieces in use.
- Export from the header menu:
  - Copy a share link that restores the palette, or copy the CSS variables.
  - `tokens.css` with light/dark CSS custom properties.
  - `tokens.json` as W3C design tokens.
  - `figma-tokens.json` for Tokens Studio for Figma.
  - A Tailwind CSS v4 `@theme` block and shadcn/ui `:root` / `.dark` variables.
  - `DESIGN.md` with YAML tokens, CSS custom properties, a role reference table, and usage instructions.
  - `brand-kit.json` containing the palette, roles, typography, metadata, and associated guide.
  - A PNG card with the palette and active typography.
- Open the exported shadcn/ui theme in the theme tester to audit every pair in light and dark.

### Projects and standalone tools

- Autosave the current draft and keep several projects in **My projects**, with thumbnails, rename, duplicate, and delete.
- Standalone pages: `/tools/contrast-checker`, `/tools/palette-from-image`, `/tools/theme-tester` (shadcn/ui theme tester), `/palettes` (palette gallery), and `/docs` (bilingual documentation).
- Installable as a web app; after the first visit the studio and tools open offline (production build only).

## Main workflow

1. Start from a curated style, an image, or a HEX color (or reopen a recent project).
2. **Colors:** adjust the brand palette, lock what you like, shuffle the rest, and review tones and layouts. Fix any pairs flagged in System colors.
3. **Typography:** pick or pin a font pairing, or apply custom fonts, and tune the scale.
4. **Brand guide:** review colors, type, and the contrast matrix.
5. Save the project and export as CSS, Tailwind, shadcn/ui, design tokens, Figma tokens, `DESIGN.md`, `brand-kit.json`, a PNG, or a share link.

## Persistence and current limitations

- The studio stores project data in the browser. Its server routes provide the Google Fonts catalog and optional Gemini pairing suggestions.
- To enable pairing suggestions, set `GEMINI_API_KEY` and `GEMINI_FONT_PAIRING_MODEL` (for example, `gemini-3.5-flash-lite`) in the server environment. A suggestion request sends the active palette’s color values, industry, desired emotion, and interface language to Gemini.
- Saved projects (palette, typography, and thumbnail) are stored in IndexedDB; the autosaved draft, language, and interface preferences in `localStorage`; custom fonts in `sessionStorage`.
- Cross-device synchronization and accounts are not implemented. Clearing the site data removes everything.
- Images and local fonts are processed locally; this application does not upload them to a server. The original image and local font files are not stored.

## Tech stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4
- `culori` for color conversions and operations, including OKLCH
- A vendored NTC dataset (`lib/vendor`) plus original curated data for color names and styles
- `next-themes` for light/dark mode (dark «Graphite» theme by default)
- `lucide-react` for icons
- Vitest for unit tests, Playwright and axe-core for end-to-end and accessibility tests

## Project structure

```text
src/
  app/                         Next.js entry point, layout, and global styles
  components/
    color/                     Workspace, role editor, color views, and previews
    color-engine/              Palette generation, selection, and extraction
    font-pairing/              Typography catalog and application
    layout/                    Shell, navigation, panels, shortcuts, and exports
    brand-preview/             Brand mockups and previews
    style-guide/               Brand guide document and style guide views
    projects/                  My projects drawer and local project storage
    tools/                     Standalone tools (contrast checker, palette from image, theme tester, gallery)
    docs/                      In-app documentation shell and demos
    theme/                     Theme provider and toggle
    ui/                        Minimal shared UI primitives
  context/                     Role-palette provider and its focused hooks (history, persistence, actions)
  lib/browser/                 Browser-dependent adapters (IndexedDB, workers, downloads, storage)
  lib/docs/                    Documentation content in Spanish and English

lib/
  a11y/                        Accessibility utilities
  color/                       Color engine, roles, themes, contrast, APCA, and previews
  export/                      Brand kit, design tokens (CSS/W3C/Figma), Tailwind, shadcn/ui, and DESIGN.md generation
  i18n/                        Spanish and English messages and translation helpers
  studio/                      Studio flow, projects, share links, and shortcuts
  styles/                      Curated inspiration styles
  typography/                  Pairings, filters, scales, and custom fonts
  utils/                       Reusable pure utilities
  vendor/                      Vendored third-party data (NTC color names)

docs/                          Product documentation and design decisions
scripts/                       Project validation scripts
```

Business logic lives in `lib/` and remains independent from React. Adapters that require browser APIs live in `src/lib/browser/`.

## Development

Requirements: Node.js 24 (see `.nvmrc`) and pnpm (version pinned in `package.json`). See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

```bash
pnpm install
pnpm dev
```

Available commands:

```bash
pnpm build                 # Build the application for production
pnpm start                 # Start the production build
pnpm lint                  # Run ESLint
pnpm typecheck             # Check TypeScript types
pnpm test                  # Run Vitest tests
pnpm test:coverage         # Run tests with coverage thresholds for lib/
pnpm test:e2e              # Playwright end-to-end tests (run pnpm build first, or set E2E_BASE_URL to a running server)
pnpm test:watch            # Run Vitest in watch mode
pnpm check:component-size  # Check the 250-line component limit
pnpm verify                # Run all checks above
```

## Project status

Craftie is in active development. The color engine, role editing, image extraction, typography, accessibility review, local projects, the brand guide, and exports are implemented. The studio layout is being redesigned step by step: the header and the Colors step are done; the Typography and Brand guide steps are next.

## Originality and license

The project's rules, curated styles, recommendations, and original data are maintained independently. Content, tables, datasets, or text protected by third parties must not be copied from products, books, or websites.

This project is distributed under the MIT license. See [LICENSE](LICENSE). Changes are tracked in [CHANGELOG.md](CHANGELOG.md).
