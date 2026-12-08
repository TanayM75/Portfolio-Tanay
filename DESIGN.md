# Design System — Mateti Venkat Tanay Portfolio

**Direction:** Editorial Engineering — dark-first obsidian surfaces paired with crisp teal accents, geometric display typography, and monospace technical metadata. Supports `[data-theme="light"]`, full keyboard accessibility, `prefers-reduced-motion`, and a clean `@media print` resume sheet.

---

## 1. Color Tokens

Defined on `:root` / `[data-theme="dark"]` and overridden on `[data-theme="light"]` in `styles.css`.

| Token | Dark (Default) | Light (`[data-theme="light"]`) | Usage |
| --- | --- | --- | --- |
| `--bg` | `#090c12` | `#f6f8fb` | Page canvas |
| `--bg-subtle` | `#0d121b` | `#edf2f7` | Nested stat tiles, tags, contact items |
| `--surface` | `#111723` | `#ffffff` | Cards, panels, icon buttons |
| `--surface-elevated` | `#161f2f` | `#ffffff` | Hero summary card, modal dialog, toast |
| `--surface-hover` | `#1b2639` | `#f1f5f9` | Hover state for pills, nav links, buttons |
| `--surface-glass` | `rgba(9, 12, 18, 0.78)` | `rgba(246, 248, 251, 0.84)` | Sticky frosted header |
| `--text` | `#f1f5f9` | `#0f172a` | Primary headings and body ink |
| `--text-secondary` | `#a3b1c6` | `#475569` | Descriptions, timeline bullets, subtitles |
| `--text-muted` | `#76859b` | `#64748b` | Durations, metadata labels, footer |
| `--text-inverse` | `#061314` | `#ffffff` | Primary button / active pill ink |
| `--accent` | `#2dd4bf` | `#0f766e` | Primary brand teal (WCAG AA+ in both themes) |
| `--accent-strong` | `#14b8a6` | `#0d9488` | Hover emphasis for primary actions |
| `--accent-soft` | `rgba(45, 212, 191, 0.12)` | `rgba(15, 118, 110, 0.09)` | Soft tinted badge & active-nav fills |
| `--accent-border` | `rgba(45, 212, 191, 0.34)` | `rgba(15, 118, 110, 0.28)` | Interactive hover borders & pill outlines |
| `--highlight` | `#f59e0b` | `#b45309` | Capstone callout left accent |
| `--status-dot` | `#34d399` | `#059669` | Availability indicator dot |
| `--border` | `rgba(148, 163, 184, 0.14)` | `rgba(15, 23, 42, 0.09)` | Structural hairline borders |
| `--border-strong` | `rgba(148, 163, 184, 0.26)` | `rgba(15, 23, 42, 0.18)` | Emphasized cards, buttons, modals |

---

## 2. Typography

Loaded via Google Fonts in `styles.css` with zero-layout-shift system fallbacks:

- **Display (`--font-display`):** `Space Grotesk`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `sans-serif` — headings, hero title (`clamp(2.25rem, 5.2vw, 3.85rem)`), section titles (`clamp(1.65rem, 3.2vw, 2.35rem)`), stat values. Tight negative tracking (`-0.025em` to `-0.035em`).
- **Body (`--font-sans`):** `Inter`, `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `Roboto`, `sans-serif` — UI controls, prose (`1rem`, `1.65` line-height).
- **Technical / Metadata (`--font-mono`):** `JetBrains Mono`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`, `monospace` — eyebrows, status pill, tech tags, CGPA badge, durations, certification years, copy buttons.

---

## 3. Layout, Radii & Breakpoints

- **Container:** `.container` (`max-width: 1120px`, `padding-inline: clamp(1rem, 4vw, 2rem)`).
- **Sticky Header:** `--header-height: 70px` (`62px` below `480px`); `.section` sets `scroll-margin-top` to match.
- **Radii:** `--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 18px`, `--radius-pill: 999px`.
- **Responsive Breakpoints (360px – 1440px):**
  - `<= 960px`: `.hero-grid` and `.edu-grid` collapse to single column.
  - `<= 860px`: Desktop `.nav-links` hide; `.menu-toggle` and `.mobile-drawer` take over.
  - `<= 720px`: `.skills-grid` and `.projects-grid` stack to 1 column; `.toast` spans full bottom width.
  - `<= 480px`: Compact header height, equal-flex hero action buttons, tightened card padding.

---

## 4. Extra Utility & State Classes

Beyond the shared contract in `board.md`, `styles.css` provides these helper classes:

- `.sr-only` — Visually hides accessible text for screen readers.
- `.about-card` / `.about-body` — Optional elevated container styling inside `#about`.
- `body.modal-open` / `body.no-scroll` — Locks background page scroll when the project modal or mobile drawer is open.
- `[hidden]` — Guaranteed `display: none !important` for filtered elements or closed dialogs.
- `.text-accent`, `.text-muted`, `.mono` — Inline emphasis and monospace utility helpers.
- `.stack-sm` (`0.5rem` gap) / `.stack-md` (`1rem` gap) — Vertical flex stack helpers.

---

## 5. Accessibility, Motion & Print

- **Focus Rings:** Global `:focus-visible` uses a `2px solid var(--accent)` ring with `3px` offset; `.skip-link` slides into view on keyboard focus.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables smooth scrolling, animations, and transitions, and renders `.reveal` immediately visible (`opacity: 1; transform: none`).
- **Print Resume:** `@media print` switches to white paper + slate ink (`A4 portrait`), hides nav/filters/buttons/modals/toast/footer, forces `.reveal` visible, prevents mid-card page splits (`break-inside: avoid`), and arranges cards into a crisp 1–2 page resume layout.

---

## 6. Data Notes (`data/portfolio.js`)

- Populates `window.PORTFOLIO_DATA` strictly from `Tanay_Resume.pdf` with zero fabricated external URLs or handles.
- Consolidates the duplicate 2024 and 2025 **AWS Certified Cloud Practitioner** entries into a single certification card (`year: "2024–2025"`, `category: "Cloud & Automation"`), bringing the deduplicated total to **11** certifications across all 4 filter categories.
