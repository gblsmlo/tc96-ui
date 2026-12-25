# Widgets pattern

The pieces a dashboard widget is made of: the card (`WidgetShell`, and `WidgetFrame` with its header and states), the shared parts (`WidgetHeader`, `Amount`, `TrendIndicator`, `WidgetPeriodToggle`, `StatList`, `AvatarStack`, `ExpandableList`, `ProgressRing`, `MetricPill`, `IconFrame`, `WidgetActivityEntries`) and three finance components (`AssetStatWidget`, `BalanceWidget`, `AssetList`). The widgets of CRM, Finance, Gamification and Productivity are blocks, in `packages/blocks/src/application/<group>/widget/`; a new widget is a block too. The consumer passes values already computed and labelled. The pattern never fetches, stores derived values or ships CSS; its only state is the uncontrolled expansion of lists.

## Map

| Folder | Holds |
| --- | --- |
| `shared/` | the frame and every piece more than one domain uses; `shared/index.ts` also re-exports `IconFrame` and `formatAmount`, so a copied pattern gets both from the widgets barrel |
| `finance/` | `AssetStatWidget`, `BalanceWidget` and `AssetList`, with its own `index.ts` barrel |
| `types/` | `TrendDirection`, `WidgetPeriodOption`, `WidgetTone`, shared by `shared/` and the domains |

Import direction: `finance/` → `shared/`, `types/` and files of its own; `shared/` → `types/`, never `finance/`. `shared/widget-activity-entries.tsx` also imports the `activity` pattern by file path (`components/activity-entry-item.tsx`, `composition/activity-group/`, `hooks/use-activity-now.ts`, `lib/activity-schema.ts` and the types of `core.ts`), `shared/widget-frame.tsx` imports `state-surface`, and `finance/` imports `charts`; the registry ships those files with the `widgets` item.

`finance/` and `shared/` have one contract test file each over `test/dom.ts` (see Verify). The folder is not split into `composition/` and `components/`.

## Dependents

- The widget blocks (`packages/blocks/src/application/{crm,finance,gamification,productivity}/widget/`) mount `WidgetFrame` and import the shared parts by file path (`@tc96/patterns/widgets/shared/<file>`): moving or renaming a file, or a prop of `WidgetFrame`, breaks them and the copies already installed.
- `shared/widget-activity-entries.tsx` draws its rows with `ActivityEntryItem` of `activity/`: renaming or moving `activity/components/activity-entry-item.tsx`, `activity/hooks/use-activity-now.ts` or `ActivityGroup` breaks it.
- `packages/patterns/src/index.ts` re-exports `widgets/index`; the stories import from `@tc96/patterns`, not by path.
- `stats/metric-widget.tsx` imports `shared/amount`, `shared/trend-indicator` and `shared/widget-shell` by relative path; moving or renaming those files breaks the `stats` pattern.
- `packages/registry/src/manifest.ts` and `scripts/test-patterns.ts` list `widgets`; `packages/registry/src/manifest.test.ts` asserts the path `patterns/src/widgets/index.ts`. Renaming the folder or the barrel breaks both.
- `WidgetShell` (`shared/widget-shell.tsx`) renders `Card` from `@tc96/primitives/card`; the registry item for `widgets` depends on that COSS component. `AvatarStack` imports `@tc96/primitives/avatar` the same way, and `ProgressRing` renders `GaugeRing` from `@tc96/primitives/gauge`.

## Invariants

Frame and regions:

- A card is a `region` named by its title (`aria-labelledby` pointing at a `useId()` title); tests query `getByRole('region', { name })`. `AssetStatWidget` is named by `name` plus `symbol` (a space separates them, so its name is `Zcash ZEC`).
- `WidgetFrame` shows one state at a time, in the order `pending`, `error`, `empty`, content (tested). Without a `title` it takes the name from `aria-label` or `aria-labelledby`; while a state replaces the content, `aria-labelledby` would point at nothing, so the state names the card. The retry button exists only with `onRetry`.
- `WidgetFrame` is at least 320px wide (`min-w-80`, tested). `WidgetShell` has no minimum: the Card, Dashboard and Stats cards use it in narrower columns.
- The shell is a `section[data-slot="card"]` with `border-transparent`; it keeps the shadow of `Card` and the consumer's `className`.
- `tone="inverted"` on `AssetStatWidget` wraps the card in `<div className="dark contents">` and sets `data-tone` on the shell; the dark palette comes from the consumer's theme, not from the pattern.

Numbers:

- Every number goes through `@tc96/core/helpers/format`. Percentages follow Intl semantics (`0.0934` is `9.34%`); with no `format` the tests render currency (`$48,250.75`). `Amount` dims the fraction only with `dimFraction`.
- `TrendIndicator` derives the direction from the sign, renders `Math.abs(value)` and prefixes an `sr-only` label (`Up`, `Down`, `No change`).
- Derived values are computed in render, never stored.

Periods and expansion:

- `WidgetPeriodToggle` holds a one-item `value` array and emits only when a period is selected; clicking the active item emits nothing (tested). No widget takes `periods`, `period` or `onPeriodChange`: the toggle goes in `action`, like any other header control.
- `ExpandableList` is the single collapse mechanism, and every widget block with a list forwards `expand` to it.

Charts, time and markup:

- `BalanceWidget` draws with the `charts` pattern. The chart is the focusable `svg role="img"`, named by `chartLabel`, the string title or `Chart`; the `div` around it only carries the `data-slot`.
- Every avatar of `AvatarStack` is the `@tc96/primitives/avatar` `Avatar`, sized by its `size` prop, never a class, and sits in a `rounded-full border border-input bg-card` wrapper so the COSS fallback stays visible on the card. The avatars of the activity rows come from the `activity` pattern (`ActivityLeading`) and have no wrapper. The `AvatarStack` overflow chip is not an `Avatar`: its `size-*` classes in `overflowClassNames` (`avatar-stack.tsx`) must match the pixels of each `Avatar` `size` (`default` 32px, `sm` 24px), or the chip and the avatars drift apart.
- Default labels are English strings: `labels` in `WidgetFrame`, one prop each in the finance components. A widget that draws a `TrendIndicator` passes its words through `trendLabels`.

## Styling

No class is keyed on a `data-*` attribute (no `data-*:` or `group-data-*:` variant, no `cva`): the component picks the class in JS from a plain map, and the attribute is the hook for consumers and tests.

| Attribute | Where |
| --- | --- |
| `data-widget="<name>"` | the shell of every card widget |
| `data-tone="default\|inverted"` | the shell of `AssetStatWidget` |
| `data-tone="muted\|primary\|success\|warning"` | `[data-slot=metric-pill]` |
| `data-direction="up\|down\|flat"` | `[data-slot=trend-indicator]` |
| `data-expanded="true\|false"` | `[data-slot=expandable-list]`, only when items exceed `visibleCount` |
| `data-empty` | `[data-slot=progress-ring]` |

- `Card` owns border and shadow, and the consumer theme owns the radius; `WidgetShell` adds only `min-w-0 border-transparent`. The border is transparent, not `border-0`, so the fill area keeps its 1px inset and the `before:` highlight corner stays aligned. `border-transparent` is a neutral override. Borderless widgets separate from the page at about 1.04:1 light and 1.05:1 dark; that is a consumer token note (`--card` or shadow), not a pattern fix.
- Colors only from theme tokens and the `--chart-1` to `--chart-5` variables, never palette classes. An item without `color` gets `var(--chart-${(index % 5) + 1})`.

## Verify

```bash
bun fmt --check packages/patterns/src/widgets && bun lint --no-script packages/patterns/src/widgets
bun run typecheck && bun run lint && bun run public-api:check
bun test --isolate ./packages/patterns/src/widgets/
cd apps/storybook && bunx vitest run --project=storybook src/patterns/widgets/finance
```

What a prop gives (a role, a name, a text, a part present or absent, which of two props wins) is a contract test. The stories are in `apps/storybook/src/patterns/widgets/`: the shell at the root (`Patterns/Widgets`) and one folder per component under `finance/` or `shared/` (`Patterns/Widgets/Finance/BalanceWidget`), each with `Default` and a file per group that applies. Collapsing is proved once, in `ExpandableList`, and the period in `WidgetPeriodToggle`; a widget that forwards them has no story for it. A set of cards is a block, not a story of this pattern. While editing, run the folder of the widget.

## Pointers

- Public API: `index.ts` and the `widgets` entry of `docs/architecture/public-api-exports.json`. Props and defaults are in each file. The registry ships every file the barrel reaches, so a new file must be imported from `finance/index.ts` or `shared/index.ts`; `WidgetHeader` stays internal until a reason is recorded in the architecture doc. Helpers with one caller (`trendDirection`, the defaults of `ExpandableList`) stay internal; `clampRatio` is public because the `dashboard-4` block imports it.
- Decisions: `docs/architecture/tc96-ui.md`, sections "Estrutura interna dos patterns" (the `widgets/` paragraph: type scale, shell, `ExpandableList` rule, `IconFrame` sizes; record new scale decisions there); accessibility: `docs/accessibility.md`, sections "Boas práticas" (the `text-[0.625rem]` rule), "Exceções" (the `color-contrast` exceptions) and "Registros de contraste" (`widgets`: avatar wrapper and measured ratios).
