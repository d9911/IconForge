# Design: dark academia, an open book

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://icon.d9911.org/

## Idea

The page is a rare book in a private library: two facing pages, numbered chapters, framed plates, a colophon at the end. Quiet and precise, set by a careful printer. The tool stays easy to use; the book is a frame, not a costume.

## Tokens

Use these variables everywhere. Do not add other colours.

```css
:root {
  --ground: #10201b;
  --leaf: #162a23;
  --field: #0d1a16;
  --gilt: #cdae6b;
  --gilt-faint: rgb(205 174 107 / 0.38);
  --ivory: #eee6d0;
  --muted: #b5b8a3;
  --seal: #a8362f;
  --seal-hover: #bd443c;
  --seal-text: #fff6e8;
  --error: #f2a097;
  --font: 'EB Garamond', Georgia, 'Times New Roman', serif;
  color-scheme: dark;
}

:root[data-theme='light'] {
  --ground: #e9ecdf;
  --leaf: #f6f6ec;
  --field: #ffffff;
  --gilt: #7a5a16;
  --gilt-faint: rgb(122 90 22 / 0.4);
  --ivory: #17291f;
  --muted: #4c5a4d;
  --seal: #96271f;
  --seal-hover: #7f1e17;
  --error: #96271f;
  color-scheme: light;
}

/* The visitor asked the system for more contrast. */
@media (prefers-contrast: more) {
  :root[data-theme] {
    --gilt-faint: var(--gilt);
    --muted: var(--ivory);
  }
}
```

| Token | Use |
| --- | --- |
| `--ground` | page background |
| `--leaf` | the book spread and other large surfaces |
| `--field` | inputs, image plates, code, menus |
| `--gilt` | thin rules, frames, chapter numbers, links, secondary buttons |
| `--gilt-faint` | dividers and inner frames |
| `--ivory`, `--muted` | main text; labels and captions |
| `--seal` | the main action of a section, and nothing else |
| `--error` | error messages |

## Typography

- One family: EB Garamond (Google Fonts, SIL OFL), weights 400 and 500, with real italics. It covers Latin and Cyrillic. Host it with the project.
- Page title: `clamp(2.6rem, 7vw, 4.75rem)`, weight 500, line-height 1, letter-spacing -0.015em, left aligned.
- Subtitle: italic, `clamp(1.2rem, 2.5vw, 1.45rem)`, `--muted`, at most 44 characters per line.
- Chapter heading: 1.65rem, weight 500, preceded by an italic roman numeral in `--gilt`.
- Body and controls: 1.125rem, line-height 1.5. Nothing smaller than 1rem, except code at 0.875rem.
- Numbers use `font-variant-numeric: tabular-nums`.
- Sentence case. No uppercase labels, no letter-spaced captions.

## Layout

- One column up to 1120px, everything aligned to the left edge.
- Order: header line, large title, the spread, further chapters, colophon (footer).
- The spread is two equal pages with a 1px `--gilt` frame and a `--gilt-faint` line between them. An 11px diamond marks the top and the bottom of the fold. Below 800px the pages stack.
- Chapter numerals (I, II, III) appear only when the sections are real steps in order.
- Collections are ruled like a specimen sheet: cells with shared 1px lines, no gaps, items standing on one baseline.

## Components

- Corners are square. There are no shadows, gradients, glows or textures; depth comes from surface colour and rules.
- Image plate: `--field` background, 1px `--gilt-faint` border and a second line 7px inside it. Both lines turn `--gilt` on hover and while a file is dragged over.
- Secondary button: 48px high, transparent, 1px `--gilt` border, `--gilt` text; on hover it fills with `--gilt` and the text becomes `--ground`.
- Main button: filled with `--seal`, text `--seal-text`, a thin inner line 5px inside the edge.
- Quiet action: underlined text in `--gilt`, 44px touch target.
- Text field: 46px high, `--field` background, 1px `--gilt-faint` border, label above in `--muted`.
- Range: a 1px `--gilt` line with a diamond thumb. The value stands to the right of the label.
- Checkbox: a 22px square with a `--gilt` border; when checked, a smaller filled square inside.
- Message: one box at the bottom centre with a `--gilt` border; errors use `--error`.

```css
.button {
  min-height: 48px;
  padding: 0.5rem 1.4rem;
  border: 1px solid var(--gilt);
  color: var(--gilt);
  outline: 1px solid transparent;
  outline-offset: -5px;
}

.button--seal {
  border-color: var(--seal);
  background: var(--seal);
  color: var(--seal-text);
  outline-color: rgb(255 246 232 / 0.45);
}

.plate {
  border: 1px solid var(--gilt-faint);
  background: var(--field);
  outline: 1px solid var(--gilt-faint);
  outline-offset: -7px;
}

.spread::before {
  position: absolute;
  top: -6px;
  left: 50%;
  width: 11px;
  height: 11px;
  background: var(--gilt);
  content: '';
  rotate: 45deg;
  translate: -50% 0;
}
```

## Ornament

One family only: the diamond. It appears at the fold and as the range thumb. Empty plates may hold a line drawing in 1px `--gilt` strokes that shows the subject of the tool. No quills, candles, crests, Latin mottos or invented founding dates.

## Motion

Only answers to an action: 150ms colour changes, smooth scrolling to a new result. No entrance animations. Respect `prefers-reduced-motion`.

## Accessibility

- Text contrast of at least 4.5:1 in both themes.
- Focus: 2px `--gilt` outline, 4px away from the element.
- Touch targets of at least 44px, native form controls, labels for icon-only buttons.
- No horizontal scrolling at 320px.
- In forced colours (Windows high contrast) every state stays visible: selected, checked, pressed, focused.

## Check before finishing

1. Only one element per section uses `--seal`.
2. No rounded cards, shadows, gradients or emoji are left.
3. Both themes, 320px, 800px and 1280px look intentional.
4. The largest thing on the first screen is the title or the work area, not decoration.
