# Release Notes

## 0.2.0 — Advanced inspection toolkit

### Page typography audit

- New **"Audit page"** button (bottom-right, shown while inspection is on) opens a
  draggable panel that scans the page and aggregates every font family, size, weight,
  line-height, and text color in use — with usage counts and color swatches.
- Includes **Rescan** and **"Copy palette (JSON)"** (design-token format) for sharing or
  feeding into a design system.

### Element compare

- New compare button in each card's toolbar opens a dropdown of the other open cards;
  pick one to get an instant **side-by-side diff** of both elements' typography, colors,
  layout, rendered font, and contrast.
- Changed properties are highlighted; the footer copies the diff as JSON.
- Closing either card dismisses the comparison.

### Box model diagram

- Cards now include a **DevTools-style box model diagram** — nested
  margin → border → padding → content boxes with per-edge pixel values.
- Layout section gained **Display**, **Flex**, and **Grid** summary rows (direction/wrap/gap,
  template columns/rows/gap) when applicable.

### On-page box model overlay

- New overlay button in each card's toolbar paints the element's **margin, padding, and
  content regions directly on the page** (DevTools-style), with a ring around the border
  box and a floating color legend.
- **Sibling comparison**: sibling elements get dashed outlines with `width × height`
  labels so you can compare boxes visually against neighboring divs.
- Regions track the element live on scroll and resize; restored pinned cards re-resolve
  their element automatically.

### Variable font & OpenType details

- New collapsible **"Variable font & OpenType"** section showing `font-variation-settings`,
  `font-feature-settings`, stretch, ligatures, caps, and kerning — only when any value is
  non-default.

### Hover tooltip

- Hovering an element in inspection mode now shows a small floating label with its font
  family and size (e.g. `Inter · 16px`) before you click.

---

## 0.0.2 — Dev/designer essentials

### Rendered font detection

- New **"Rendered font"** card section shows which family in the `font-family` stack
  actually rendered, whether it's a **webfont or system font**, the stylesheet it loaded
  from (when detectable), and its position in the stack.

### WCAG contrast checker

- New **"Accessibility"** card section with the contrast ratio between text and its
  effective background (walks past transparent ancestors), plus color-coded
  **WCAG AA / AAA pass-fail** indicators that account for large-text thresholds.
- Shown only for elements with direct text content.

### Copy in more formats

- The "Copy styles" button is now split with a format menu:
  - **Copy CSS** (existing flat style block)
  - **Copy CSS variables** — `:root` custom-property block
  - **Copy Tailwind config** — `theme.extend` snippet
  - **Copy design tokens (JSON)** — W3C-style tokens
- Rendered font and contrast info are included in the new formats where relevant.

---

## 0.0.1 — Initial release

### Inspection mode

- Toggle inspection via the toolbar icon or `Alt+Shift+I`; the icon swaps between
  on/off variants to show state.
- Hover any element to see a highlight ring; click to open its style card.
- `Esc` on the page or `Alt+Shift+C` closes the top card, then exits inspection.

### Detail cards

- Floating, **draggable** cards showing computed **typography** (family, size, weight,
  style, line-height, letter-spacing, transform, decoration), **colors** with swatches,
  **layout** (margin, padding, radius, width, height), element meta (tag, id, classes,
  selector path), and best-effort **matching CSS rules** from page stylesheets.
- Up to 5 cards at once, with smart viewport-clamped positioning.
- **Pin** cards to keep them — pinned cards persist per origin across sessions.
- Copy individual values per row, or all styles as a CSS block; export the full
  inspection snapshot as JSON.

### Platform

- Manifest V3 builds for Chrome/Chromium, Firefox, and Safari.
- All UI rendered inside an isolated Shadow DOM with its own Chakra theme.
- System-aware dark/light theme on cards.
- Inspection history saved automatically (last 50 inspections).
