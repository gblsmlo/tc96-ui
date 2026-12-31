# Widgets pattern

The shell of a dashboard widget: the surface (`Widget`, with its variants, header, menu and states), `WidgetPeriodToggle` (a header control) and the scale (`widget-scale.ts`). `WidgetActivityEntries` is content but stays for now: it draws with `ActivityEntryItem` and `useActivityNow`, which `@tc96/ui/web` does not export, and a block imports only exported names. `Amount`, `TrendIndicator` and `ProgressRing` stay here, and `IconFrame` is re-exported, because other patterns or blocks of several categories use them (`BLOCK-19`). `StatList` is here too (owner, 2026-12-25): a part that repeats across widget groups lives in the pattern and is shown on `Patterns/Widget/Compositions`. The other body content only widget blocks use (`ExpandableList`, `MetricPill`) still lives in `packages/blocks/src/widgets/shared/`. The pattern is a non-thematic shell: themed widgets live in `packages/blocks/src/widgets/`, and a new widget is a block. The consumer passes values already computed and labelled. The pattern never fetches, stores derived values or ships CSS.

## Map

| Folder | Holds |
| --- | --- |
| `shared/` | `Widget`, its header, menu and period toggle, the scale and `Amount`, `TrendIndicator`, `ProgressRing` and `StatList` (label and value pairs in a `dl`, the value drawn above its label, in equal columns of one row that never wraps, each marked `data-stat`; `align="center"` centers them and `variant="muted"` puts them in a filled box, both reported as `data-align` and `data-variant`); `shared/index.ts` also re-exports `IconFrame` and `formatAmount`, so a copied pattern gets both from the widgets barrel |
| `types/` | `TrendDirection`, `WidgetPeriodOption`, `WidgetSurfaceTone`, `WidgetTone` and `WidgetEmptySurface` (over the props of `state-surface`), used by `shared/` and the widget blocks |

Import direction: `shared/` → `types/`. `shared/widget-activity-entries.tsx` also imports the `activity` pattern by file path (`components/activity-entry-item.tsx`, `composition/activity-group/`, `hooks/use-activity-now.ts`, `lib/activity-schema.ts` and the types of `core.ts`), and `shared/widget.tsx` imports `state-surface`; the registry ships those files with the `widgets` item.

`shared/` has one contract test file over `test/dom.ts` (see Verify). The folder is not split into `composition/` and `components/`.

## Dependents

- The widget blocks (`packages/blocks/src/widgets/`) mount `Widget` and import the shared parts by file path (`@tc96/patterns/widgets/shared/<file>`): moving or renaming a file, or a prop of `Widget`, breaks them and the copies already installed.
- `shared/widget-activity-entries.tsx` draws its rows with `ActivityEntryItem` of `activity/`: renaming or moving `activity/components/activity-entry-item.tsx`, `activity/hooks/use-activity-now.ts` or `ActivityGroup` breaks it. It does not collapse: `crm-widget-1` and `-2` wrap it in the `ExpandableList` of the widget blocks.
- `packages/patterns/src/index.ts` re-exports `widgets/index`; the stories import from `@tc96/patterns`, not by path.
- `packages/registry/src/manifest.ts` and `scripts/test-patterns.ts` list `widgets`; `packages/registry/src/manifest.test.ts` asserts the path `patterns/src/widgets/index.ts`. Renaming the folder or the barrel breaks both.
- `Widget` renders `Card` and `CardFrame` from `@tc96/primitives/card`, and its menu uses `button` and `menu`; `WidgetPeriodToggle` renders `segmented-control` over `toggle-group` and `toggle`; `ProgressRing` renders `GaugeRing` from `gauge`.

## Invariants

Surface and regions:

- The surface is `Widget`, with the variants `card` (header inside the card) and `frame` (header on a `CardFrame`, body in an inner `Card`). Nothing themed lives in the pattern.
- A widget is a `section` and a `region` named by its title (`aria-labelledby` pointing at a `useId()` title); tests query `getByRole('region', { name })`.
- `Widget` shows one state at a time, in the order `pending`, `error`, `empty`, content (tested). The region is named by `aria-labelledby` when the caller passes it, else by the `title`, else by `aria-label`; while a state replaces the content, a caller's `aria-labelledby` would point at nothing, so the title names the card, or the state when there is no title. The retry button exists only with `onRetry`. `empty` is a text, or `{ title, description, kind }` drawn as a `StateSurface`; `inlineState` draws loading and error in one row, for a widget with no room for a surface (tested). While `pending`, only the title and the description show as they are, since they are static text; the header controls stay mounted, inert, under a skeleton (owner, 2026-12-30, tested). A block passes its states to `Widget` and never draws them (owner, 2026-12-30).
- `Widget` wraps its children in the panel: a caller writes no `CardHeader` or `CardPanel`.
- The header exists only with `title`. It holds the title with the optional `description` under it (tested in both variants), `action`, then the ellipsis menu of `actions`; the three props are optional and the menu renders only with all of them (`actions` not empty), so a block passes its own optional props straight through; `actionsLabel` has no default.
- A widget sets no width (owner, 2026-12-25): only `min-w-0`, so it shrinks with the column, and the container or the canvas decides how wide it is (tested). The consumer's `className` wins.
- `density` is the only scale prop, default `comfortable`: it sets the inner space of the card, the gap between rows and the size of the title in the `card` variant (`widget-scale.ts`): 14px in `compact`, the title of a `RecordGroup`, so both line up in one column (owner, 2026-12-27), and 16px in the others.
- `tone="inverted"` wraps the widget in `<div className="dark contents">` and sets `data-tone` on the root; the dark palette comes from the consumer's theme, not from the pattern.

Composition inside a widget:

- Tabs or a period choice use the `SegmentedControl` primitive (with panels, `Tabs` from `@tc96/primitives/tabs`), never Base UI directly.
- A value inside a range is drawn with the `Meter` primitive and its parts (or `Gauge`, where a block already uses it), never the raw `MeterPrimitive` or a CSS bar; the widget body is a slot that takes either.
- An icon goes in `IconFrame` with `shape="rounded"`, never `circle`.
- The shadow is the `--card-shadow` token of `Card`; no shadow class.

Numbers:

- The narrowest widget is 380px wide (owner, 2026-12-31): check a layout from there up. The container sets the width.
- Every number goes through `@tc96/core/helpers/format`. Percentages follow Intl semantics (`0.0934` is `9.34%`); with no `format` the tests render currency (`$48,250.75`). `Amount` dims the fraction only with `dimFraction`, and `density` draws it as the main value of a widget (tested): a block passes no `widgetValueClassName` to it; what completes the main value goes in its `label`, on the same line, not in a line below (owner, 2026-12-25).
- `TrendIndicator` derives the direction from the sign, renders `Math.abs(value)` and prefixes an `sr-only` label (`Up`, `Down`, `No change`). The color is on the arrow and the text, with no background: a trend is not a status (owner, 2026-12-28). It is the status color mixed 90% with `--foreground`, because `destructive-foreground` alone is below 4.5:1 on `muted` over a card in dark.
- Derived values are computed in render, never stored.

Periods:

- `WidgetPeriodToggle` holds a one-item `value` array and emits only when a period is selected; clicking the active item emits nothing (tested). No widget takes `periods`, `period` or `onPeriodChange`: the toggle goes in `action`, like any other header control.

Charts and markup:

- Default labels are English strings: `labels` in `Widget`.

## Styling

No class is keyed on a `data-*` attribute (no `data-*:` or `group-data-*:` variant, no `cva`): the component picks the class in JS from a plain map, and the attribute is the hook for consumers and tests.

| Attribute | Where |
| --- | --- |
| `data-widget="<name>"` | the root of every card widget |
| `data-variant="card\|frame"`, `data-tone="default\|inverted"`, `data-density` | the root of `Widget` |
| `data-direction="up\|down\|flat"` | `[data-slot=trend-indicator]` |
| `data-empty` | `[data-slot=progress-ring]` |

- `Card` and `CardFrame` own border and shadow, and `Card` reads its radius from `--card-radius`. Both variants add only `min-w-0`. The `card` variant keeps the border of `Card` (owner, 2026-12-27; it was transparent before): `--card` and `--background` are both white in some presets, and the shadow alone does not draw the edge.
- Inside the pattern, text classes come from `widgetTextClassName`, and the main value from `widgetValueClassName`, one whole string per density: joining a size class after `leading-tight` through `cn` would drop the line height.
- Colors only from theme tokens and the `--chart-1` to `--chart-5` variables, never palette classes. An item without `color` gets `var(--chart-${(index % 5) + 1})`.

## Verify

```bash
bun fmt --check packages/patterns/src/widgets && bun lint --no-script packages/patterns/src/widgets
bun run typecheck && bun run lint && bun run public-api:check
bun test --isolate ./packages/patterns/src/widgets/
cd apps/storybook && bunx vitest run --project=storybook src/patterns/widgets
```

What a prop gives (a role, a name, a text, a part present or absent, which of two props wins) is a contract test. The stories are in `apps/storybook/src/patterns/widgets/`, all under the one title `Patterns/Widget`: `Default` and a file per group that applies. There is no `Patterns/Widgets` group and no story per shared part: a story with no place is deleted (owner, 2026-12-25). `density` is a prop of `Default`, with no story per value. `Patterns/Widget/Behaviors` proves only what the shell does: the actions menu, and the loading, error and empty states in one flow that starts at the retry, once for every widget; what goes inside it, such as the period toggle, is proved in `shared/shared.test.tsx` (owner, 2026-12-30). A set of cards is a block, not a story of this pattern. While editing, run the folder of the widget.

## Pointers

- Public API: `index.ts` and the `widgets` entry of `docs/architecture/public-api-exports.json`. Props and defaults are in each file. The registry ships every file the barrel reaches, so a new file must be imported from `shared/index.ts`; `WidgetHeader` and `WidgetMenu` stay internal until a reason is recorded in the architecture doc. Helpers with one caller (`trendDirection`) stay internal; `clampRatio` is public because the `modules-1` block imports it.
- Decisions: `docs/architecture/tc96-ui.md`, sections "Estrutura interna dos patterns" (the `widgets/` paragraph: type scale, shell, `IconFrame` sizes; record new scale decisions there); accessibility: `docs/accessibility.md`, sections "Boas práticas" (the `text-[0.625rem]` rule) and "Registros de contraste" (`widgets`: measured ratios).
