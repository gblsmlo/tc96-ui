# Widgets pattern

Dashboard cards that show prepared numbers, lists, charts and progress, grouped by domain (`crm`, `finance`, `gamification`, `productivity`) and all mounted on one frame, `WidgetShell`, with the same building blocks (`WidgetHeader`, `Amount`, `TrendIndicator`, `WidgetPeriodToggle`, `StatList`, `AvatarStack`, `ExpandableList`, `ProgressRing`, `MetricPill`, `IconFrame`). The consumer passes values already computed and labelled, and receives expansion, subtask toggles, day selection and link copies through callbacks; which tone a score deserves and what the labels say are props. The period belongs to the consumer: it puts a `WidgetPeriodToggle` in `action` and passes the data of the active period. The pattern never fetches, stores derived values or ships CSS; its only state is the uncontrolled expansion of lists, the uncontrolled selected day of `AgendaWidget` and the ticking clock of `WorldClockWidget`.

## Map

| Folder | Holds |
| --- | --- |
| `shared/` | the frame and every piece more than one domain uses; `shared/index.ts` also re-exports `IconFrame` and `formatAmount`, so a copied pattern gets both from the widgets barrel |
| `crm/`, `finance/`, `gamification/`, `productivity/` | one domain each, with its own `index.ts` barrel |
| `types/` | `TrendDirection`, `WidgetPeriodOption`, `WidgetTone`, shared by `shared/` and the domains |

Import direction: `<domain>/` → `shared/`, `types/`, and files of the same domain only (`ShareBar` from `finance/market-share-widget.tsx`, `crm/widget-activity-entries.tsx`, `XpMeter`); `shared/` → `types/`, never a domain; no domain imports another. `crm/` also imports the `activity` pattern by file path (`../../activity/components/activity-entry-item.tsx`, `composition/activity-group/`, `hooks/use-activity-now.ts`, `lib/activity-schema.ts` and the types of `core.ts`); the registry ships those files with the `widgets` item. `finance/` and `productivity/` import the `charts` pattern by file path (`../../charts/bar-chart` and others).

Each domain and `shared/` has one contract test file (`<domain>/<domain>.test.tsx`) over `test/dom.ts` (see Verify). The folder is not split into `composition/` and `components/`; grouping by domain is the layout.

## Dependents

- `crm/activity-feed-widget.tsx` and `crm/contact-widget.tsx` draw their rows with `ActivityEntryItem` of `activity/`: renaming or moving `activity/components/activity-entry-item.tsx`, `activity/hooks/use-activity-now.ts` or `ActivityGroup` breaks them. `ActivityTimeline` and the widgets' `Activity` type left the catalog on 2026-12-06 (owner); both widgets take `entries: readonly ActivityEntry[]` plus `now`, `locale`, `timeZone` and an optional `schema` for connector entries.
- `packages/patterns/src/index.ts` re-exports `widgets/index`; the stories import from `@tc96/patterns`, not by path.
- `stats/metric-widget.tsx` imports `shared/amount`, `shared/trend-indicator` and `shared/widget-shell` by relative path; moving or renaming those files breaks the `stats` pattern.
- `packages/registry/src/manifest.ts` and `scripts/test-patterns.ts` list `widgets`; `packages/registry/src/manifest.test.ts` asserts the path `patterns/src/widgets/index.ts`. Renaming the folder or the barrel breaks both.
- `WidgetShell` (`shared/widget-shell.tsx`) renders `Card` from `@tc96/primitives/card`; the registry item for `widgets` depends on that COSS component. `AvatarStack` and `ContactWidget` import `@tc96/primitives/avatar` the same way, and `ProgressRing` renders `GaugeRing` from `@tc96/primitives/gauge`. The meters of `BudgetWidget`, `QuestsWidget`, `XpMeter` and `ProjectCardWidget` are `Gauge`; `RiskScoreWidget` keeps its striped scale on the Base UI `Meter`, and `ShareBar` its own columns.

## Invariants

Frame and regions:

- Every card widget renders `WidgetShell` with `aria-labelledby` pointing at a `useId()` title, so it is a `region` named by its title; tests query `getByRole('region', { name })`. Exceptions: `AssetStatWidget` is named by `name` plus `symbol` (a space separates them, so its name is `Zcash ZEC`), `ContactWidget` by `person.label`, `WorldClockWidget` by `aria-label={label}`. `ProgressHud` (a `section` with a required `aria-label`) and `ProgressFooter` (a plain `div`) do not use the shell.
- The shell is a `section[data-slot="card"]` with `border-transparent`; it keeps the shadow of `Card` and the consumer's `className`.
- `tone="inverted"` on `AssetStatWidget` and `TaskProgressWidget` wraps the card in `<div className="dark contents">` and sets `data-tone` on the shell; the dark palette comes from the consumer's theme, not from the pattern.

Numbers:

- Every number goes through `@tc96/core/helpers/format`. Percentages follow Intl semantics (`0.0934` is `9.34%`); with no `format` the tests render currency (`$48,250.75`). `Amount` dims the fraction only with `dimFraction`.
- `TrendIndicator` derives the direction from the sign, renders `Math.abs(value)` and prefixes an `sr-only` label (`Up`, `Down`, `No change`).
- Derived values are computed in render, never stored. Bars and meters clamp: `PipelineWidget` sums `max(0, value)` and scales to the largest stage; `BudgetWidget` clamps at the limit and marks overspend; `XpMeter` clamps to `[0, max(target, 1)]` (test: `300/250` reads `250`, `0 XP to level 5.`).
- Shares are announced in `sr-only` text (`label: NN.NN%` in `ShareBar`, a bare percentage in `PipelineWidget` and `BudgetWidget`), in the `locale` of `format`; `MarketShareWidget` and `ShareBar` have no `format` and take `locale`.

Periods and expansion:

- `WidgetPeriodToggle` holds a one-item `value` array and emits only when a period is selected; clicking the active item emits nothing (tested). No widget takes `periods`, `period` or `onPeriodChange`: the toggle goes in `action`, like any other header control. `TaskProgressWidget` shows its trend in the header, or in the panel when there is an `action`.
- `ExpandableList` is the single collapse mechanism, and every widget with a list forwards `expand` to it. `AchievementsWidget` spreads `visibleCount={6}` before `expand`, so the consumer can still override it.
- `ContactWidget` hides the activity section when `entries` is `undefined` and shows the empty `p` when it is `[]`. No widget has a loading or skeleton state.

Charts, time and markup:

- `BalanceWidget`, `CashFlowWidget` and `TaskProgressWidget` draw with the `charts` pattern. The chart is the focusable `svg role="img"`, named by `chartLabel`, the string title or `Chart`; the `div` around it only carries the `data-slot`.
- `WorldClockWidget` renders every clock from one instant; without `now` it ticks every second, with `now` it never ticks. `AgendaWidget` keys events by `calendarDateKey` and `calendarProps` cannot override `mode`, `modifiers`, `onSelect` or `selected`.
- `UpcomingEventWidget` defaults the window to 30 minutes on each side and calls `onCopy(joinHref)` only after the link is in the clipboard (tested).
- `ContactWidget` builds a channel link only for a value it receives and renders it as a COSS `Button` through `render={<a />}`; WhatsApp opens with `target="_blank" rel="noreferrer"`.
- Every avatar of the widgets (`AvatarStack`, `ContactWidget`) is the `@tc96/primitives/avatar` `Avatar`, sized by its `size` prop, never a class, and sits in a `rounded-full border border-input bg-card` wrapper so the COSS fallback stays visible on the card. The avatars of the activity rows come from the `activity` pattern (`ActivityLeading`) and have no wrapper. The `AvatarStack` overflow chip is not an `Avatar`: its `size-*` classes in `overflowClassNames` (`avatar-stack.tsx`) must match the pixels of each `Avatar` `size` (`default` 32px, `sm` 24px), or the chip and the avatars drift apart.
- `ProgressFooter` renders the ring `empty` and omits `srLabel` when `score.value` is `null`.
- Default labels are English strings exposed as props. A widget that draws a `TrendIndicator` passes its words through `trendLabels`.

## Styling

No class is keyed on a `data-*` attribute (no `data-*:` or `group-data-*:` variant, no `cva`): the component picks the class in JS from a plain map, and the attribute is the hook for consumers and tests.

| Attribute | Where |
| --- | --- |
| `data-widget="<name>"` | the shell of every card widget, `ProgressHud`, `ProgressFooter` |
| `data-tone="default\|inverted"` | the shell of `AssetStatWidget`, `TaskProgressWidget` |
| `data-tone="muted\|primary\|success\|warning"` | `[data-slot=metric-pill]` |
| `data-tone="destructive\|info\|success\|warning"` | `[data-slot=deal-stage]`, `[data-slot=invoice-status-item]`, the indicator of `[data-slot=risk-score-meter]` |
| `data-direction="up\|down\|flat"` | `[data-slot=trend-indicator]` |
| `data-expanded="true\|false"` | `[data-slot=expandable-list]`, only when items exceed `visibleCount` |
| `data-empty`, `data-over`, `data-kind`, `data-done`, `data-unlocked`, `data-active`, `data-today`, `data-channel` | progress ring, budget category, transaction item, quest, achievement, streak day, contact channel |

- `Card` owns border and shadow, and the consumer theme owns the radius; `WidgetShell` adds only `min-w-0 border-transparent`. The border is transparent, not `border-0`, so the fill area keeps its 1px inset and the `before:` highlight corner stays aligned. `border-transparent` is a neutral override. Borderless widgets separate from the page at about 1.04:1 light and 1.05:1 dark; that is a consumer token note (`--card` or shadow), not a pattern fix.
- Colors only from theme tokens and the `--chart-1` to `--chart-5` variables, never palette classes. An item without `color` gets `var(--chart-${(index % 5) + 1})`; gamification defaults to `var(--warning-foreground)` and `var(--success-foreground)`.

## Verify

```bash
bun fmt --check packages/patterns/src/widgets && bun lint --no-script packages/patterns/src/widgets
bun run typecheck && bun run lint && bun run public-api:check
bun test --isolate ./packages/patterns/src/widgets/
cd apps/storybook && bunx vitest run --project=storybook src/patterns/widgets/finance
```

What a prop gives (a role, a name, a text, a part present or absent, which of two props wins) is a contract test. The stories are in `apps/storybook/src/patterns/widgets/`: the shell at the root (`Patterns/Widgets`) and one folder per component under its domain or `shared/` (`Patterns/Widgets/Finance/BudgetWidget`), each with `Default` and a file per group that applies. Collapsing is proved once, in `ExpandableList`, and the period in `WidgetPeriodToggle`; a widget that forwards them has no story for it. A set of cards is a block, not a story of this pattern. While editing, run the folder of the widget.

## Pointers

- Public API: `index.ts` and the `widgets` entry of `docs/architecture/public-api-exports.json`. Props and defaults are in each file. The registry ships every file the barrel reaches, so a new file must be imported from a domain barrel or `shared/index.ts`; `WidgetHeader` and `XpMeter` stay internal until a reason is recorded in the architecture doc. Helpers with one caller (`trendDirection`, `transactionKind`, `orderQuests`, `whatsappHref`, the defaults of `ExpandableList`) stay internal; `clampRatio` is public because the `dashboard-4` block imports it.
- Decisions: `docs/architecture/tc96-ui.md`, sections "Estrutura interna dos patterns" (the `widgets/` paragraph: type scale, shell, `ExpandableList` rule, `IconFrame` sizes; record new scale decisions there); accessibility: `docs/accessibility.md`, sections "Boas práticas" (the `text-[0.625rem]` rule), "Exceções" (the `color-contrast` exceptions) and "Registros de contraste" (`widgets`: avatar wrapper and measured ratios).
