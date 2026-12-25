# Stats pattern

One number per card: `MetricWidget` (label, value, trend, `trailing` at the end of the first line, `aside` beside the value and `children` below for whatever sharpens the number). The consumer passes the value already aggregated and formatted through `format`; the pattern never fetches, sums or stores anything and keeps no state. The consumer lays out a row or grid of cards with `Grid`; Stats has no blocks.

## Map

| Folder | Holds |
| --- | --- |
| `metric-widget.tsx` | the card |
| `density.ts` | the row gap of each `density` |
| `index.ts` | the barrel the `stats` registry item and the public API baseline read |

Import direction: `metric-widget.tsx` imports `Amount`, `WidgetShell` and `TrendIndicator` from `../widgets/shared/` by relative path, the way `collection` imports `action-bar`; the `stats` registry item ships those files with it. `widgets/` never imports this folder. The pattern draws no chart: the consumer passes it in `aside` or `children`.

## Dependents

- `packages/patterns/src/index.ts` re-exports `stats/index`; the stories import from `@tc96/patterns`.
- Blocks import files of this pattern by path; which ones is in `packages/blocks/src/AGENTS.md`, Dependents.
- `packages/registry/src/manifest.ts` (`patternNames`, `patternSources`) and `scripts/test-patterns.ts` list `stats`.

## Invariants

- The card renders `WidgetShell` with `aria-labelledby` pointing at a `useId()` title, so it is a `region` named by `label`; plays query `getByRole('region', { name })`. Without `label` it puts the value and `trailing` on the first line and takes its name from the consumer's `aria-label`.
- `MetricWidget` renders a number through `Amount` with `dimFraction` and any other `value` as given; the trend row renders only when `change` or `changeLabel` is set.
- The `MetricWidget` panel is a grid with `content-start`: a card stretched to its row (`h-full`) keeps label, value and trend packed at the top, so sibling cards line up even when one has an extra line. Without it the grid spreads the spare height across its rows.
- `layout="row"` puts the value and the label on one line, value first (`2 Prazos fatais`), and drops the label below the value when less than 64px is left for it, with `trailing` at the end of that line and the trend row below, in a `compact` density unless `density` says otherwise. The label keeps the `titleId`, so the region name is still the label alone. It is independent of `size`: the value stays at the size the consumer passes. The default is `column`.
- `density` (`compact`, `medium`, `comfortable`) sets the inner space of the `Card` and the gap between the rows. It defaults to `medium`, and never changes the arrangement or the value size.
- `tone="inverted"` on `MetricWidget` wraps the card in `<div className="dark contents" data-slot="metric-widget-scope">` and sets `data-tone` on the shell; the dark palette comes from the consumer's theme.
- `aside` sits at the end of the row that holds the value and the trend (only the trend in a `row`) and takes up to half of the card, at most `max-w-40`. A decorative chart there is hidden by the consumer.
- `lowerIsBetter` swaps the colors of the trend, never its icon or its text.

## Styling

| Attribute | Where |
| --- | --- |
| `data-widget="metric"` | the `MetricWidget` shell |
| `data-size="default\|sm"` | the `MetricWidget` shell; `sm` reads the value at `text-2xl` |
| `data-tone="default\|inverted"` | the `MetricWidget` shell |
| `data-layout="column\|row"` | the `MetricWidget` shell; in a `row` the value and the label share one line |
| `data-density="compact\|medium\|comfortable"` | the shell, from `Card` |
| `data-slot="metric-widget-aside"` | the wrapper of `aside` |

- The frame is the widgets' `WidgetShell`: border and radius belong to `Card` and the consumer theme. The card sets `shadow-xs` over the `--card-shadow` of the theme; a consumer `className` still wins.

## Verify

```bash
bun run test:scope stats
bun fmt --check packages/patterns/src/stats apps/storybook/src/patterns/stats && bun lint --no-script packages/patterns/src/stats apps/storybook/src/patterns/stats
bun run typecheck && bun run lint && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/stats/
```

The card has no event of its own, so there is no Behaviors story. What a prop gives is a test in `metric-widget.test.tsx`; the positions are in `measures.stories.tsx`, hidden from the sidebar. What the consumer puts in `aside`, `children`, `trailing` or `changeLabel` is another component and gets no story here; the templates and `revenue-dashboard-1` show it.

## Pointers

- Public API: `index.ts` and the `stats` entry of `docs/architecture/public-api-exports.json`.
- Decisions: `docs/architecture/tc96-ui.md`, section "Patterns: Stats na raiz"; the shared parts are in `packages/patterns/src/widgets/AGENTS.md`.
