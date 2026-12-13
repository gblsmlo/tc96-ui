# Activity pattern

The activity feed of a record from a schema: `defineActivity(schema)` plus a controlled value (filters and sort), pure functions tested by `bun test`, and `ActivityFeed`, the default component that draws the header, the filter popover, one group per day, one row per entry and a composer. The parts for a hand-made feed are `Activity`, `ActivityHeader`, `ActivityFilter`, `ActivityGroup`, `ActivityItem`, `ActivitySentence`, `ActivityTime`, `ActivityComment`, `ActivityConnectorStatus`, `ActivityComposer`, `ActivityComposerQuote` and `ActivityReplies`. Three entry types share one row: `action` (a person, the automation or a connector did something), `comment` (a person wrote) and `connector` (an external service did or tried something, always with a state). The pattern never fetches, filters, sorts or sends: the consumer applies the value it receives to the entries it passes. Spec: `.specs/activity/design.md`.

## Map

| Folder | Holds |
| --- | --- |
| `lib/` | `activity-schema.ts`: React-free schema, entry and value types and the pure functions (`defineActivity`, `defaultActivityValue`, `countActiveActivityFilters`, `clearActivityFilters`, `resolveConnectorState`, `resolveActivityFilters`, `groupActivitiesByDay`, and the filter menu adapters `readActivityFilters`, `activityFilterRecord`, `setActivitySort`), tested next to it; `activity-icons.ts`: the icon name resolver and the default filter icons |
| `core.ts` | the prop types, generic over the schema, and a re-export of `lib/activity-schema.ts`; reached by `@tc96/patterns/activity/core` |
| `composition/<part>/` | one folder per public part, each with its `index.ts`; `composition/index.ts` re-exports them |
| `components/` | internal: `activity-entry-item.tsx` (one entry as an `ActivityItem`, by type) and `activity-leading.tsx` (avatar or `IconFrame`) |
| `hooks/` | `use-activity-value.ts` (controlled or uncontrolled value) and `use-activity-now.ts` (the `now` prop, or the clock read on every render with a re-render once a minute) |
| `store/` | `activity-title.ts`: the context through which `Activity` hands the title id to `ActivityHeader` (which reports it is mounted, so `aria-labelledby` exists only then), and the one through which a labeled `ActivityGroup` tells `ActivityTime` that the day is shown |

Import direction: `composition/` → `components/`, `hooks/`, `store/`, `lib/`, `core.ts`; `components/` → `composition/`, `lib/`. Outgoing, by file path: `view-settings/components/view-settings-filter-section.tsx` and `view-settings-submenu.tsx` (the popover parts), `record-group/composition/record-status-badge/` (the state badge) and `record-group/lib/variants.ts` (`recordGroupShellClassName`). The registry ships those files with the `activity` item.

## Dependents

- `packages/ui/src/patterns/index.ts` re-exports `activity/index`; `packages/registry/src/manifest.ts` (`patternNames`, `patternSources`) and `scripts/test-patterns.ts` list the folder `activity`.
- `widgets/crm/activity-feed-widget.tsx` and `contact-widget.tsx` (through `widgets/crm/widget-activity-entries.tsx`) import `components/activity-entry-item.tsx`, `hooks/use-activity-now.ts`, `composition/activity-group/`, `lib/activity-schema.ts` and `core.ts` by file path, and the `widgets` registry item ships them. `ActivityTimeline` and the widgets' `Activity` type left the catalog in favor of this pattern on 2026-12-06 (owner).
- `record-group` and `view-settings` files imported by path (see Map): renaming `recordGroupShellClassName`, `RecordStatusBadge`, `ViewSettingsFilterSection` or `ViewSettingsSubmenu` breaks this pattern.
- `scripts/override-exceptions.json` has the `Card` with `bg-muted/72` of `composition/activity/activity.tsx`.

## Invariants

- The schema is data only (`JSON.stringify` keeps it whole). `defineActivity` throws on a repeated connector, state or filter id, a state whose category is not in the vocabulary, a filter outside `kind`, `actor` and `connector`, a `kind` filter without `labels.kind`, a `connector` filter without connectors, a sort without options or whose default is not an option, and a version that is not a positive integer. The ids of connectors, states and sort options reach the entries and the value as literal types.
- The pattern has no default copy. `labels.title`, `labels.filter` and `labels.empty` are required; `clearFilters` shows the clear row only when set, `commented` is the verb of a comment without one, `edited` the mark of an edited comment. The only texts that fall back are the labels of a connector state without `label`, from `@tc96/primitives/lib/vocabulary` (`pt-BR`, or `en` when the locale starts with `en`; a domain state such as `failed` gives its own label, `Falhou`).
- Every tone comes from `statusAppearance` through the state category: `ActivityConnectorStatus` passes `statusTextColor(category)` to `RecordStatusBadge`. A state the schema does not list is `todo` with the id as label, so a bad entry never breaks the feed. `received` points to `done`: the vocabulary has no `info` category.
- `groupActivitiesByDay` keeps the order received and opens a group on every change of calendar day in `timeZone`; it throws on an `at` that is not an ISO 8601 instant. `now` is required there; `ActivityFeed`, `ActivityTime` and the CRM widgets read the clock on every render when it is absent and re-render once a minute (an interval in an effect). The server and the browser clocks differ, so a server render and every story pass `now`. Days are `Yesterday`, `Today`, `Tomorrow` or the full weekday and date.
- A filter with no value selected does not restrict. `actor` options come from the `people` prop; a filter with no option left is not drawn. The filter popover is the one of `RecordGroupFilter`; the trigger is named `label (n)` while `n` is above zero and the popup takes that name. "Limpar filtros" keeps the menu open and is disabled at zero.
- The row is a grid of `32px minmax(0,1fr) auto` with `gap-x-3`; the leading track is 32px and the `Avatar` size is set there. The trailing is `self-start`, 32px high and `gap-1`, so it sits on the first line, which is a 32px `ActivitySentence`. Without trailing the content spans its column. Rows have `pb-5` except the last; the 1px rail sits at 15px of the leading track (`start-3.75`, on whole pixels, no translate) from 40px to 8px before the end of the row and exists only with `not-last:`.
- `card` comments are independent of the feed variant: the row takes `framed` (leading 4px lower, rail from 44px, content over both columns), the `Card` holds a 40px header with author, time and `actions`, and the row's `trailing` stays empty. `ActivityFeed` routes `renderTrailing` to the comment header in that case. Only comments by people use `card`.
- `ActivityTime` is a `<time>` with `dateTime` and a `title` of the full date; the same day as `now` reads relative; any other day reads the time inside a labeled `ActivityGroup` (the label shows the day) and the day with the time (`formatDate` `dayTime`) outside one, as in the CRM widgets. Avatars and `IconFrame` are `aria-hidden`: the name is in the sentence. A comment is an `article` named by its author; each day is an `ol` named by its label. `Activity` sets `aria-labelledby` only while an `ActivityHeader` is mounted, never a dangling id.
- A `collapsible` `ActivityGroup` (and every day of `ActivityFeed` with `collapsibleGroups`, owner 2026-12-06) draws its label as the COSS `CollapsibleTrigger`, with a caret turned -90° while closed, and its `ol` inside the `CollapsiblePanel`, which unmounts it while closed. Without `label` the group is never collapsible. Off by default, so the CRM widgets keep the plain heading.
- Replies are data on the comment (`replies`, one level, owner 2026-12-06): `ActivityEntryItem` draws them as `ActivityItem`s in the `ActivityReplies` `ol`, passed to the comment row's `replies` slot, which spans the content and trailing columns so a reply's buttons sit at the same x as the comment's and its body ends at the same edge, and drops a reply's own `replies`. The day grouping, the filters and the count see only the top-level entries. The thread never holds a composer (owner, 2026-12-06): the consumer's reply button, through `renderTrailing` (which replies receive too), quotes the comment in the feed's composer with `ActivityComposerQuote`; the quoted state is the consumer's.
- `value` makes the feed controlled; otherwise it keeps its own from `defaultValue` or the schema defaults. Unlike the `ViewSettings` doc says, no development warning exists for `value` with `defaultValue`.

## Styling

| Attribute | Where |
| --- | --- |
| `data-slot="activity"`, `data-variant="plain\|card"` | the `section` |
| `data-slot="activity-header"`, `activity-count`, `activity-header-actions`, `activity-empty` | the header, the count, its actions wrapper, the empty text |
| `data-slot="activity-filter"`, `activity-filter-trigger`, `data-active="true"` | the `MenuPopup`, its trigger and the trigger while a filter is selected; the plays select them |
| `data-slot="activity-group"`, `activity-group-label`, `activity-group-list` | a day, its label and its `ol` |
| `data-slot="activity-item"`, `data-kind="action\|comment\|connector"`, `activity-item-leading`, `activity-item-content`, `activity-item-trailing` | the row and its three cells |
| `data-slot="activity-sentence"`, `activity-time` | the sentence and the `time` |
| `data-slot="activity-comment"`, `data-variant`, `activity-comment-header`, `activity-comment-body` | the `article`, its header (`card`) and its body |
| `data-slot="activity-connector-status"`, `data-state`, `activity-connector-detail` | the state line and its truncated detail |
| `data-slot="activity-replies"` | the thread `ol` under a comment |
| `data-slot="activity-composer-quote"` | the quoted comment above the composer field |
| `data-slot="activity-composer"`, `activity-composer-leading`, `activity-composer-content` | the writing row |

- No `cva`: the two variants are one conditional each. Colors only from theme tokens; type is only `text-xs` (12/16) and `text-sm` (14/20); spacing on the 4px scale.
- `scripts/override-exceptions.json` has one entry here: the `Card` of the `card` variant with `bg-muted/72` (the string of `recordGroupShellClassName`); `shadow-none`, `before:hidden`, `p-3` and `gap-4` are neutral or layout. The comment `Card` carries no class.

## Verify

```bash
bunx biome check packages/ui/src/patterns/activity apps/storybook/src/patterns/activity
bun run typecheck && bun run storybook:typecheck
bun test packages/ui/src/patterns/activity
bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check && bun run docs:check && bun run composition:check activity
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/activity
```

The stories are in `apps/storybook/src/patterns/activity/activity.stories.tsx` (`Patterns/Activity`, with the generated `Doc` page). `Default` is the reference story of `composition.graph.json` and holds its own schema, entries and helpers so the assembly prompt is self-contained. The story state filters and sorts the entries itself (`applyValue`). The hidden stories cover the filter count and name, "Limpar filtros", the sort submenu, the 32px leading track and the trailing alignment, the rail, the `card` comment geometry, the truncated detail, the `time` attributes and the reply that quotes a comment in the composer (`Replies`).

## Pointers

- Public API: `index.ts` and the `activity` entry of `docs/architecture/public-api-exports.json`.
- Spec: `.specs/activity/design.md`. The sentence format comes from `blocks/application/record-group/activity/record-group-activity-1`; the popover from `record-group/AGENTS.md`.
