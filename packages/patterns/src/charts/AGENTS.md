# Charts pattern

Every chart of the library, on TanStack Charts ([ADR 0022](../../../../.specs/adr/0022-tanstack-charts-only.md)). The consumer passes prepared rows and accessors that read the label and the value of each row, already names and formats everything the chart shows, and gets its own row back in `formatTooltip`. The pattern never fetches, filters, aggregates or picks a language, and keeps no state.

## Map

| Component | For | File |
| --- | --- | --- |
| `LineChart` | the trend of one or more series | `line-chart.tsx` |
| `AreaChart` | the volume of a trend, or parts that add up to a total (`stacked`) | `area-chart.tsx` |
| `BarChart` | comparing periods, side by side or `stacked`, with projected periods drawn lighter (`isProjected`) | `bar-chart.tsx` |
| `ComboChart` | bars, areas and lines on one scale, for example actual against plan | `combo-chart.tsx` |
| `CategoryBarChart` | ranking named categories, in horizontal bars with the value at the end | `category-bar-chart.tsx` |
| `DonutChart` | the share of each part of a whole | `donut-chart.tsx` |
| `ScatterChart` | the relation of two measures, with a third in the point area | `scatter-chart.tsx` |
| `Sparkline` | a trend without axes, inside a card or a cell | `sparkline.tsx` |
| `ChartLegend` | the names of the series, as an HTML list outside the chart | `chart-legend.tsx` |

| Internal | Holds |
| --- | --- |
| `chart-host.tsx` | the wrapper, the tooltip tokens and the TanStack `Chart`; every chart goes through it |
| `series-chart.tsx` | the props and the host shared by the line, area, bar and combo charts |
| `lib/cartesian-definition.ts` | the TanStack definition of those four |
| `lib/series.ts` | the rows of each series, stacked or not |
| `lib/tooltip-content.ts`, `lib/chart-theme.ts` | the tooltip rows; the colors, axis and grid |
| `lib/monotone-curve.ts` | the curve of the lines, which never passes the measured values |
| `lib/sqrt-radius.ts` | the point area of `ScatterChart` |

Import direction: component → `series-chart.tsx` → `chart-host.tsx` → `lib/`. Nothing outside this folder is imported; TanStack Charts is imported only through exact subpaths.

## Dependents

- `packages/patterns/src/index.ts` re-exports `charts/index`; the stories import from `@tc96/patterns`.
- the widget blocks (`finance-widget-2`, `finance-widget-9`, `productivity-widget-3`) and the dashboards of `packages/blocks` import the component files. The CLI rewrites block imports to `@tc96/ui/web`, so a component a block uses must be in `index.ts` (ADR 0016, D15).
- `packages/registry/src/manifest.ts` (`patternNames`, `patternSources`) and `scripts/test-patterns.ts` list `charts`.

## Invariants

- One value axis per chart: `ComboChart` puts every series on the same scale, and two measures of different scales are two charts.
- Rows sit on the axis by position, not by label, so two rows with the same label stay apart.
- A `null` value is a gap in a line or area and no bar; it is never drawn as zero.
- Every chart is one focusable `svg` with `role="img"`, `aria-label` from `ariaLabel` and a `desc` from `ariaDescription`; the arrow keys move between points and show the tooltip. A wrapper never adds a second `role="img"`.
- `DonutChart` moves through its slices from left to right, the order TanStack Charts gives the points, not clockwise.
- `Sparkline` without `ariaLabel` is `aria-hidden` and out of the tab order, because the number beside it says the same. With fewer than two points it renders nothing.
- `BarChart` rounds the outer end of the whole stack only when `stacked`: TanStack Charts throws for `radius.stack: 'outer'` in a grouped layout.
- `ScatterChart`: point area, not radius, grows with `size`: `sqrtRadiusScale` maps `sqrt(size)` linearly onto `radiusRange`. Equal sizes get the middle radius; negative sizes count as zero.
- The legend is `ChartLegend`, beside the chart, so its text wraps and is read as a list. `layout="row"` keeps it on one line, for a narrow card. `ScatterChart` still draws the one of TanStack Charts.

## Styling

- Each root has `data-slot` with the name of the component (`line-chart`, `chart-legend`, …).
- Colors default to the consumer's `--chart-1` to `--chart-5` tokens, in order; `color` on a series or `colors` replaces them.
- The tooltip reads the `--popover` tokens.

## Verify

```bash
bun test packages/patterns/src/charts
bun fmt --check packages/patterns/src/charts apps/storybook/src/patterns/charts && bun lint --no-script packages/patterns/src/charts apps/storybook/src/patterns/charts
bun run typecheck && bun run lint && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/charts
```

Interface tests are `play` functions in `apps/storybook/src/patterns/charts/` (`Patterns/Charts`), one folder per chart; the names, written values and heights that need no browser are in `charts.test.tsx`.

## Pointers

- Public API: `index.ts` and the `charts` entry of `docs/architecture/public-api-exports.json`.
