# Checklist pattern

A controlled checklist in two public components: `Checklist`, a `section` with a header, and `ChecklistGroup`, the same list inside a collapsible `RecordGroup` (split by the owner on 2026-12-15 from the four `variant` values of `Checklist`, `card`, `plain`, `trigger` and `complete`, which answered three questions: the frame, the structure and what an empty list shows). The consumer passes `items`, the draft title and callbacks, and the pattern renders rows with a checkbox, a title that is a button, an editable field or plain text, author and due-date metadata, a delete button, drag-and-drop ordering (dnd-kit) and a draft row that creates items. The pattern never fetches, persists, reorders `items` itself or ships CSS; its only state is what dnd-kit keeps during a drag and the `EditableText` draft of a title being edited.

## Map

| Folder | Holds |
| --- | --- |
| `composition/checklist/` | `Checklist`: the `section`, the header and the body; its barrel |
| `composition/checklist-group/` | `ChecklistGroup`: the `div` root, the `composing` state of `emptyState="add-button"` with its focus restore, and the choice between the group and the add button; its barrel |
| `components/` | the header, body (read-only or sortable list plus draft row), list (`ol`, wrapped in `Card` in `card`), sortable row, read-only row, draft row, item card with `ChecklistTitle`, metadata, `ChecklistRecordGroup` (the `RecordGroup` with count, `actions`, filter and `+` around the body) and the add button (`ChecklistTrigger`); never public |
| `lib/` | due-date functions, the progress label, `checklistFilterNarrows` (with `filter.test.ts`), dnd-kit sensors and drag handlers, every class string and `cva` variant |
| `test/` | `dom.ts`, the document the bun tests of the components draw into |
| `types/` | `ChecklistItem`, `ChecklistBaseProps` (the props both components share), `ChecklistProps`, `ChecklistGroupProps` and the `ChecklistDensity` and `ChecklistVariant` re-exports |
| `core.ts` | React-free surface: the types, `ChecklistDueStatus` and the due-date functions; workspace only, not reached from the barrel |

Import direction: `composition/` → `components/`, `lib/`, `types/`; `components/` → `lib/`, `types/`; `types/` → `lib/variants.ts`; `lib/` never imports `components/` or `composition/`. Outgoing, by file path into `properties`: `display/date/date-property.tsx` (`DateProperty`), `display/person/person-property.tsx` (`PersonProperty`, `PersonPropertyOption`) and `display/editable-text/editable-text.tsx` (`EditableText`, `EditableTextSize`). `editable-text.tsx` imports `editable/index.ts`, so the registry item also ships the four `editable` files. Also by file path, from `components/checklist-record-group.tsx`: `record-group/composition/record-group/record-group.tsx` (`RecordGroup`), `record-group/composition/record-group-action/record-group-action.tsx` (`RecordGroupAction`) and `record-group/composition/record-group-filter/record-group-filter.tsx` (`RecordGroupFilter`, which brings the COSS `Menu`), which pull `record-group/core.ts`, `record-group/lib/variants.ts` and `properties/shared/property-catalog.ts`; `types/index.ts` and `lib/filter.ts` import the `RecordGroupFilterProps` type from `record-group/core.ts`. The imports stay by path on purpose: one import through the `properties` or `record-group` barrel would make the item ship every file of that pattern (decided 2026-10-11, `docs/architecture/tc96-ui.md`).

## Dependents

- `packages/patterns/src/index.ts` re-exports `checklist/index`.
- `collection/components/collection-kanban-sub-records.tsx` imports `composition/checklist/checklist.tsx` and `types/index.ts` by path for the sub-records dialog, so the `collection` registry item ships this folder.
- `packages/registry/src/manifest.ts` (`patternSources`) and `scripts/test-patterns.ts` list the folder `checklist`. Renaming the folder breaks the registry and the pattern test run.
- The stories import through `@tc96/patterns`, not by file path.
- `record-group/composition/record-group/record-group.tsx`, `record-group-action/record-group-action.tsx`, `record-group-filter/record-group-filter.tsx` and `record-group/core.ts` are imported by path; moving or renaming any of them breaks the checklist.
- `record-group/lib/variants.ts` defines the CSS variables that `checklist/lib/variants.ts` reads in `plain` (also the frame of the `ChecklistGroup` rows): `--record-group-hover-offset` (`recordGroupHoverOffset`, read by `checklistItemVariants`), `--record-group-row-height` (read by `checklistRowVariants`) and `--record-group-row-gap` (read by `checklistListVariants`). Renaming any there breaks the checklist without a type error.

## Invariants

Handlers:

- `onItemClick` wins: with it the title is a button, even in an editable row; without it the title is an `EditableText` when the row is editable and plain `Text` when read-only. All three live in `ChecklistTitle`.
- An empty rename is not emitted: `EditableText` gets `revertWhenEmpty` and the commit calls `onItemRename` only with a non-empty title.
- `onItemDelete` shows the delete button; without `onItemAuthorChange` or `onItemDueDateChange` the matching property is read-only.
- `readOnly` renders no `DragDropProvider` and no draft row, and disables every checkbox; `onItemClick` still opens items.

Metadata:

- `authorId` and `dueDate` are three-state: `undefined` hides the property, `null` shows it empty (`No due date` for the date). With both `undefined` the metadata area is not rendered.
- A due date within one day of today renders as a relative label (`formatRelativeDay`); otherwise as a short date. `dueStatus` maps the day offset to `overdue`, `today` or `upcoming`, and a missing date to `upcoming`. The offset is computed in `timeZone` against `new Date()` at render.

Columns:

- The `ol` declares five columns (checkbox, title, author, due date, delete) and every `li`, draft row wrapper, row and metadata span is a `grid-cols-subgrid` of it, so author, date and delete line up across rows whatever the title length; the date and the delete button take an explicit `col-start`, so a row without an author keeps its date in the date column. A dragged `li` sits in the top layer with `data-dnd-dragging` and has no grid parent, so `checklistItemVariants` restates the five columns there. `PersonProperty` and the date take `max-w-none`: inside an `auto` track, their `max-w-full` together with the `plain` negative start margin truncated the text.

Ordering:

- dnd-kit pointer and keyboard sensors are attached to the handle, plus Alt+ArrowUp and Alt+ArrowDown through `handleMoveShortcut`. With fewer than two items the handle is disabled.
- `onItemMove` receives the item id and the target index; a cancelled drag or a drop on the same index emits nothing.

Creating:

- Enter in the draft input creates the item; the draft row is not a `form`, so the checklist can sit inside a consumer's form (`RecordDialog`) without nesting one. Checking the draft checkbox creates the item already completed. The title is trimmed, and an empty or whitespace title is ignored.
- `creating` disables the draft input and checkbox while the consumer persists. With no items the draft checkbox is replaced by a plus icon, so it cannot create a completed item.

Variant:

- `card` (default) wraps the `ol[data-slot="checklist-items"]` in a `Card` (`data-slot="card"`, the only card in the section; the `ol` carries no radius, border or background) and pads the section; the first and last rows read `--card-radius` (falling back to `--radius-lg`, as `Card` does) minus 1px, so the row corners follow the card. The list must not get `overflow-hidden`: the drag handle sits outside the card, on the left at `-left-9` (`left: -36px`, set by the owner on 2026-11-23; it was `-right-6` from 2026-10-15, and `-left-8` before), so the whole button (32px, 28px from `sm`) stays clear of the card border. The `card` item carries a transparent `before:` bridge of the same 36px on its left, so the pointer crossing the gap to the handle keeps the row hovered and the handle visible.
- `plain` drops the frame and the section padding, so a parent frame, such as `RecordGroup` `inset`, holds the rows. With `md` its row height is `--record-group-row-height`, defined by `RecordGroup` (set by the owner on 2026-10-15): 32px in every group variant (`card` and `inset` were 36px until the owner lowered them on 2026-10-18), the height of a `RecordGroupItem`; outside a group the variable is unset and the row falls back to 36px. The row keeps `px-2`. `card` with `md` stays 40px (`h-10 px-3`) and `sm` stays 32px (`h-8 px-2`), whatever the group. `checklistRowVariants` sets these through compound variants. A parent with `overflow-hidden` (the `RecordGroup` panel) would clip a handle outside the row, so the `RecordGroup` panel clips only vertically (`overflow-x-visible overflow-y-clip`, see `record-group/AGENTS.md`). The handle is outside the row at the start in every variant (set by the owner on 2026-11-23; `plain` had it in the row's action area, after the delete button): the first child of the `li`, absolute at `-left-9` (`left: -36px`), so the row keeps its layout and gets no indent, and the checkbox still lines up with a `RecordGroupItem` icon. Both variants hide the handle with `opacity-0` until hover or focus and never with `invisible`, so Tab reaches it for keyboard reordering. Both `li` variants carry the same transparent 36px `before:` bridge on the left, so the pointer crossing to the handle keeps the row hovered. A parent that clips the inline axis (`overflow-hidden`) hides the handle in either variant.
- The `plain` item (the `li`, which carries the hover) takes `-mx-[var(--record-group-hover-offset,0px)]`, set by the owner on 2026-10-15. `RecordGroup` defines that variable as 8px in every variant, so inside a group the hover extends 8px past the content edge while the row keeps its `px-2` and the checkbox lines up with a `RecordGroupItem` icon; outside a group the variable is unset and the margin is 0. The draft row and the read-only row use the same `li` classes. `card` has no offset: its hover stays inside the frame.

ChecklistGroup:

- `ChecklistGroup` renders the list in a `RecordGroup` (`plain`, so its rows take the `plain` frame) inside a `div` root, not a `section`, because `RecordGroup` is already the named `region` and an `aria-label` on a plain `div` fails axe. `ariaLabel` is the group title only when `title` is `null` or `undefined`; the region name then includes the count text (`Etapas 1 de 2 concluídos`), so a query matches it by prefix. `Checklist` has no group header, so `actions`, `filter`, `showAddAction`, `addLabel` and `emptyState` exist only on `ChecklistGroup`.
- `emptyState` (default `draft`) decides what an empty list shows: `draft` always renders the group with its draft row; `add-button` renders the group only once there are items, while `composing`, or while the filter narrows.
- `chevron` goes to the `RecordGroup`: `end` (default) after the title and the count, `start` before the title, as the groups of a record page draw it.
- The rows keep the gap of the group (`--record-group-row-gap`, 4px), so they line up with the rows of a `RecordGroupItem` list; outside a group the plain list falls back to 2px.
- `showAddAction` (default `true`) leaves out the `+` in the group header; the draft row stays the way to create items, and the add button of `emptyState="add-button"` is unaffected.
- `filter` takes the `RecordGroupFilter` props and renders that filter in the group header, after `actions` and right before the `+` (also with `readOnly`, where the filter stays enabled and the `+` is disabled). It is controlled and filters nothing: the consumer filters the `items` it passes, as every pattern does, so the count reflects the filtered items. With `emptyState="add-button"`, a filter that narrows (`checklistFilterNarrows`: a `filterValue` or a section `value` with fewer values than options; a sort alone does not) keeps the group with no items, so filtering everything out never swaps the group for the add button and hides the filter.
- The group is controlled by the checklist (`open` state in `ChecklistRecordGroup`). The `+` action sets it open and focuses the draft input after the commit: an effect focuses a mounted input once the panel is no longer `inert`, and the input's callback ref focuses it when a closed panel, which Base UI unmounts, mounts it again. With `readOnly` it stays in place, disabled (set by the owner on 2026-11-23), so the header keeps its shape.
- The group header shows `ChecklistCount` (`checklist-count`), the same pill as `ChecklistHeader`, which is not rendered. The ring is an inline `svg` (`checklist-count-ring`), not the widgets `ProgressRing`, whose `div` root is not allowed inside the group trigger `button`; it is `aria-hidden`, and the visible `completed/total` is `aria-hidden` too. Inside the trigger the pill carries the progress label as `sr-only` text (a `progressbar` role would sit inside a `button`); in `ChecklistHeader` (`meter`) it is a `progressbar` named by that label, with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`.
- `emptyState="add-button"` with no items shows only the add button (`checklist-trigger`), a `secondary` `Button` (`ghost` until the owner changed it on 2026-11-28). Its click sets `composing`, which mounts the group with the draft input focused. While `composing` with no items, Escape in an empty draft or the empty draft input losing focus to an element outside the root goes back to the button; Escape also returns focus to it. The blur is observed on the draft input, not on the root, so the root `div` carries no handler. `composing` clears when the list gets items, so deleting the last item shows the button again. `readOnly` with no items renders the button disabled.

Count:

- The count is always the pill (`ChecklistCount`: a ring and `completed/total`), set by the owner on 2026-11-23 to standardize it; the text count at the end of the header (`1 de 2 concluídos`) and the `progress` prop with its bar were removed, along with the `progress` and `progress-track` slots. The header renders only with `title`: the title, then the pill when there are items. Without `title` there is no header and no count.

Copy:

- Default copy is English and lives in `lib/labels.ts` (the progress label, the row and draft `aria-label`s, the handle tooltip); `labels` replaces it key by key, and `addLabel` the text of the add button.

## Styling

State lives in `data-*` attributes and is styled by their variants, never by a parallel class:

| Attribute | Where | Styled by |
| --- | --- | --- |
| `data-completed` | the `li` | `group-data-completed:line-through` and `group-data-completed:text-muted-foreground` on the title |
| `data-dragging` | the sortable `li` | `data-dragging:opacity-40` in `checklistItemVariants` |
| `data-due="overdue\|today\|upcoming"` | `[data-slot=checklist-actions]` | `checklistDueDateVariants({ status })` on the `DateProperty` |
| `data-density`, `data-readonly`, `data-variant` | the `section` of `Checklist`; the `div` of `ChecklistGroup` has `data-density` and `data-readonly` and no `data-variant`, since it has no `variant` | consumers; the pattern uses the `density` and `variant` variants instead |

`data-slot` names: `checklist`, `checklist-header`, `checklist-items`, `checklist-item`, `checklist-draft-item`, `checklist-row`, `checklist-drag-handle`, `checklist-title`, `checklist-actions`, `checklist-delete`, `checklist-trigger`, `checklist-count`, `checklist-count-ring`.

- Design axes are `cva` variants in `lib/variants.ts`: `density` on the row, the checkbox hit area and the draft input; `variant` on the section padding (`ChecklistGroup` takes only the shared root classes, `CHECKLIST_ROOT_CLASSNAME`), the row gap of the plain list (the card frame is `Card`), the item radius and the drag handle placement; `status` on the due date. Every class is a complete string, so the Tailwind scanner always sees it.
- `cn` appears only on the root (the `section` of `Checklist` or the `div` of `ChecklistGroup`), where the consumer's `className` enters.
- Colors only from theme tokens (`text-destructive-foreground`, `text-warning-foreground`, `text-muted-foreground`, `bg-primary`, `bg-muted`); `Card` supplies `bg-card` and the frame; no palette colors.

## Verify

```bash
bun fmt --check packages/patterns/src/checklist && bun lint --no-script packages/patterns/src/checklist
bun run typecheck && bun run lint && bun run public-api:check
bun test --isolate packages/patterns/src/checklist/
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/checklist/ src/patterns/checklist-group/
```

Each component has its own story folder: `apps/storybook/src/patterns/checklist/` (`Patterns/Checklist`) and `apps/storybook/src/patterns/checklist-group/` (`Patterns/ChecklistGroup`). The root file of each holds `Default` and the `Doc` page; `variants` (only in `checklist/`), `sizes`, `states` and `behaviors` are `!autodocs` group files, and the shared data is in `checklist/checklist-fixtures.tsx`. Interface tests are the `play` functions of the `Behaviors` stories; the hidden `checklist/measures.stories.tsx` checks where the drag handle sits. All run axe with `test: 'error'`. The bun tests are `lib/filter.test.ts`, for `checklistFilterNarrows`, and one file beside each component, for what a prop gives with no event: the count, the empty list, the metadata, the due dates and the disabled handle.

## Pointers

- Public API: `index.ts` and the `checklist` entry of `docs/architecture/public-api-exports.json`. Props and defaults are in `types/index.ts`, `composition/checklist/checklist.tsx` and `composition/checklist-group/checklist-group.tsx`. The registry ships every file the barrel reaches; exporting anything from `lib/` or `components/` needs a reason recorded in the architecture doc.
- Decisions: `docs/architecture/tc96-ui.md`, sections "Estrutura interna dos patterns" (the layered split, the due-date tokens, `data-*` over conditional classes, `cn` only on the root), "Organização e fronteiras" (`Text` for titles and items) and "Estrutura do consumidor" (due-date functions from `@tc96/core/helpers/date`); contrast ratios: `docs/accessibility.md`.
