# Calendar

A day, week or month calendar of one collection, usable alone or mounted by `CollectionLayoutOutlet`. The consumer passes the collection, `getRecordSchedule`, the mode, the time zone and the renderer; items drag and resize with dnd-kit and pointer capture, and the new window is reported through `onRecordReschedule`. Its only state is the optimistic override and the live resize preview.

## Map

| Folder | Holds |
| --- | --- |
| `composition/calendar-view/` | `CalendarView` |
| `composition/calendar-event-chip/` | `CalendarEventChip` and its parts, with the chip test |
| `components/` | the time grid, day column, month grid and cells, all-day cell, resize handle, item skeleton and draggable item; their drag-free frames (`calendar-time-grid-frame.tsx`: grid, all-day cell, day column, skeleton cards, now line; `calendar-month-grid-frame.tsx`: grid and day cell) |
| `hooks/` | drag and drop, the clock |
| `lib/` | layout, slot, drag and resize math and the seeded skeleton arrangement (`calendar-skeleton.ts`), each with its test; the labels, hour labels, defaults and root class shared with the fallback (`calendar-frame.ts`) |
| `types.ts` | the schedule, slot, placement and reschedule contracts |

Import direction: `composition/` → `components/`, `hooks/`, `lib/`, `types.ts` and `layout-shared/types/`; the date helpers come from `@tc96/core/helpers`. It never imports another layout.

## Dependents

- `packages/patterns/src/index.ts` re-exports `index.ts`; `collection/composition/collection-layout-outlet.tsx` imports the view by file path and mounts it, so the `collection` registry item ships this folder.
- `collection/composition/collection-layout-fallback.tsx` imports `components/calendar-time-grid-frame.tsx`, `calendar-month-grid-frame.tsx`, `calendar-item-skeleton.tsx`, `hooks/use-now.ts`, `lib/calendar-frame.ts` and `lib/calendar-skeleton.ts` by path, to draw the loading calendar before the view's code loads.
- `scripts/bench/calendar.bench.ts` imports `index.ts`.

## Invariants

- Calendar drops on a day or all-day cell keep the wall-clock time and the absolute duration (DST-safe); time-column drops snap the block's top edge to `snapMinutes`. The override lives until `getRecordSchedule` matches it, and a drop resolving to the same window is ignored. Without `onRecordReschedule` no handle or draggable marker exists (tested). A record `canRescheduleRecord` rejects gets neither, nor resize edges, so a consumer whose items are not all movable (a deadline next to a meeting) does not offer a drag it would refuse (`RejectedRecordHasNoHandle`).
- A calendar item drags from its whole body like a kanban card, except interactive descendants; `CalendarEventChipOpenTrigger` drags only past 5px (touch: 250ms delay, 5px tolerance). The grip handle, visible only on keyboard focus, is the keyboard and assistive-technology activator.
- `CalendarEventChipOpenTrigger` sits at `z-[1]` inside the `isolate` chip: in `block` the time has `opacity-70` and `order-last`, so without it the time paints over the trigger and swallows the click (#327). `data-calendar-item-action` stays above it with `z-10`; `BlockTimeOpensTheItem` in `Patterns/Calendar/Behavior` clicks the block time.
- `onSlotSelect` fires only for a click that both starts and ends on the bare time-grid column (not on an item, resize edge or the end of a drag), and is ignored while `loading`. The slot is the pointer position floored to `snapMinutes`, one `snapMinutes` long, clamped to the day. Without the prop the column has no handler, no cursor class and no tab stop: the time grid is pointer-only for creation, and the consumer's toolbar action is the keyboard path.
- A full month cell collapses its overflow behind a "+N" `Popover` that lists only the hidden segments, so no item renders twice with the same drag id; an item drags out of the popup like any chip. With `onDaySelect`, the popup's day title is a `PopoverClose` that calls it; without it, the title is plain text.
- In the time grid, a timed item with an `end` gets two pointer-only resize edges (`aria-hidden`, no tab stop) on its top and bottom (top only on the first segment, bottom only on the last). The pointer drags an edge with pointer capture and a live preview that never touches the optimistic override; release goes through the same `onRecordReschedule` commit as a drop. The keyboard path is the move handle, so an item keeps two tab stops like a kanban card: Alt+ArrowUp/ArrowDown moves the start and Shift+ArrowUp/ArrowDown the end, one grid line at a time, announced through `aria-keyshortcuts` and ignored while a drag is active. The moved edge lands on the `snapMinutes` wall-clock grid of `timeZone`, and the item keeps at least `snapMinutes` of duration. Items without `end`, all-day items and month chips do not resize.
- While `loading`, the calendar keeps every segment it has for the visible range on screen, so a period change with records in memory never blanks it; skeletons render only when the range has no segment at all (the first load). Every part takes `loading` as the consumer passed it: `CalendarMonthGrid` and `CalendarTimeGrid` decide the skeleton themselves with `hasCalendarSegments` (`lib/calendar-layout.ts`), and the time grid sets `loading` on its day columns only in that empty case; the all-day row has no skeleton. `loading` still turns off drag, drop, resize and slot selection, and keeps `aria-busy` on the root.
- Skeleton cards come only from `lib/calendar-skeleton.ts`, seeded by each day's `calendarDateKey`: never `Math.random`, the clock or `useId`, so a re-render or a hydration never moves one and another week gets another arrangement. In the time grid each day gets 0 to 3 `block` cards snapped to half hours, apart from each other, between 07:00 and 19:00 (on screen at the opening scroll), and a range never comes out empty; a `CalendarDayColumn` without `skeletonBlocks` uses the arrangement of its day alone. The month grid puts its `loadingCount` chips on the days ranked first by the same seed. In a day column only the first card is a named `status`; the others are `aria-hidden`.
- `CalendarView` and the collection's loading fallback draw the grid through the same frames, labels, defaults and skeleton arrangement, and the time grid sets its opening scroll (07:00) in a layout effect, so headers, columns, cells and skeleton cards keep their place when the view replaces the fallback. The fallback sits in the collection's first chunk, so the frame files, `use-now.ts` and the two `lib/` files import no dnd-kit, no popover and nothing from `composition/`.
- The consumer's renderer runs in a memoized leaf below the stateful component: it re-runs only when its identity or inputs change, so a renderer that reads other state with a stable identity goes stale.

## Styling

| Attribute | Where | Read by |
| --- | --- | --- |
| `data-calendar-item-action` | controls inside `CalendarEventChip` | the chip variants raise them above the open trigger with `z-10` |
| `data-calendar-item-drag-id` | drag wrappers and handles | focus restore after a move; not styled |
| `data-calendar-date`, `data-today`, `data-outside-month`, `data-calendar-mode` | calendar cells, columns, root | consumers and tests |
| `data-calendar-item-resize="start\|end"` | the resize buttons on time-grid items | tests and the drag sensor, which never starts a move from an edge; the edge measures its `[data-calendar-date]` column to turn pixels into minutes |
| `data-density`, `data-display`, `data-variant`, `data-tone`, `data-completed` | `CalendarEventChip` | consumers; the chip styles through `calendarEventChipVariants` |

- Variants live in `calendarEventChipVariants`; every class is a complete string. A condition emits one class through a ternary.
- The positioned wrapper of each time-grid item (`calendar-day-column.tsx`) is the size container `calendar-item`, which the chip's `block` variant queries: the time follows the title, and below two lines of height (2.625rem) both share one wrapping row whose second line falls outside the block, so a short item always shows its title and shows the time only when it fits.
- Every mode fills the height its parent gives it, so switching day, week and month never changes the frame. The weekday header of the month, like the time grid's headers, sits outside its `ScrollArea` and stays put; the weeks share the rest in equal `1fr` rows and scroll only when the busiest week no longer fits. The month's scrollbar overlays the cells (no `scrollbarGutter`) because the header has no gutter of its own and would fall out of line with the columns.
- Colors only from theme tokens; the time-grid hour lines read `var(--border)`.
- Hover-only affordances pair `group-hover` with `group-focus-within` and `pointer-coarse:opacity-100`, because `hover:` does not fire on touch in v4.
- The chip draws `has-focus-visible:ring-2` on the `article` because the open trigger removes the native outline.
- Time-grid hour labels are `text-[0.625rem]` pending a `--text-2xs` token in the consumer's theme.
- Not findings: `outline-none` next to `focus-visible:` and the `dark:` opacity steps on chip tones follow COSS.

## Verify

```bash
bun test --isolate packages/patterns/src/calendar
bunx biome check packages/patterns/src/calendar
bun run typecheck && bun run boundaries:check && bun run overrides:check && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/calendar
bun scripts/bench/calendar.bench.ts --compare scripts/bench/results/calendar.base.json --gate
```

Run the bench when rendering changed: `--gate` exits 1 when a render counter rose or a scenario disappeared; timing only warns. Regenerate the baseline with `--json` on an idle machine and update `README.md` in the same change.

`Patterns/Calendar` follows `docs/architecture/pattern-stories.md`: `calendar.stories.tsx` is the root and `Doc`, and `default`, `states`, `layouts` and `behavior` `.stories.tsx` are the `Default`, `States`, `Layouts` and `Behavior` pages (the tests with `play`); `calendar-meta.tsx` is their shared meta. The `Behavior` stories read `events.ts` through `collection/fixtures/calendar-workspace.tsx` and `collection/fixtures/calendar-view-harness.tsx`, with the toolbar of `collection/fixtures/calendar-toolbar.tsx`.

## Pointers

- Public API: `index.ts` and the `patterns` entry of `docs/architecture/public-api-exports.json`.
- Sections "Calendar: `onSlotSelect` para criar a partir de um slot vazio" and "Calendar, Gallery, List e Data Table: o renderizador do consumidor numa folha memoizada" of the architecture doc.
- Decisions: `docs/architecture/tc96-ui.md`; accessibility: `docs/accessibility.md`, sections "Regras" and "Boas práticas".
- The collection outlet that mounts this layout, and the shared code it imports: `packages/patterns/src/collection/AGENTS.md`.
