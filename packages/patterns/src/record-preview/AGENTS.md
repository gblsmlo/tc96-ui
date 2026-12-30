# Record preview pattern

A controlled, modal right-side sheet that previews a record (`RecordPreview`) with its three header actions, more, open and close, and the column that stacks the groups of its body (`RecordPreviewBody`), plus the parts every record preview assembles: `RecordPreviewCover`, and `RecordPreviewView`, which builds a whole preview from a schema made with `defineRecordPreview` and a value (decided by the owner on 2026-12-06, after the record group schema). `RecordPreviewContent` is the body of that view without the sheet, for a panel that stays on the page (added on 2026-12-27, for the fixed panel of `customer-conversation-1`, which `customer-conversation-2` also mounts). Besides these two, it has no content of its own. The consumer owns the open state, the URL, the record lookup, widgets and any confirmation; the pattern shows the error and not found states of that lookup from `status`, and the pattern never fetches or ships CSS, and keeps no state besides a ref to its popup.

## Map

| Folder | Holds |
| --- | --- |
| `core.ts` | React-free surface: the prop types and the schema contract re-exported from `lib/record-preview-schema.ts` |
| `composition/record-preview-view/` | `RecordPreviewView`, `RecordPreviewContent` inside `RecordPreview`, and its barrel |
| `composition/record-preview-content/` | `RecordPreviewContent`, the schema renderer on the COSS `Tabs`, with no sheet, and its barrel |
| `lib/` | `record-preview-schema.ts`: the React-free schema contract (`defineRecordPreview`, the section, tab and value types, `recordPreviewSections`) with its bun test; `view.ts`: the default English texts of `RecordPreviewView` |
| `composition/record-preview/` | `RecordPreview` on the COSS `Sheet` and its barrel |
| `composition/record-preview-body/` | `RecordPreviewBody` and its barrel |
| `composition/record-preview-cover/` | `RecordPreviewCover` and its barrel |
| `components/` | `RecordPreviewAction` (the open button, on the COSS `Button` and `Tooltip`), `RecordPreviewMoreMenu` (the more button, on the COSS `Menu`) and `RecordPreviewSections` (the sections of one column: a `RecordGroupView` per `group`, the `slots` node per `slot`, inside `RecordPreviewBody`) and `RecordPreviewStatusBody` (the error and not found states, for `RecordPreview` and `RecordPreviewContent`); not exported |

Import direction: `composition/` → `components/`, `lib/` and `core.ts`; `components/record-preview-sections.tsx` → `composition/record-preview-body/`; `RecordPreview` → `components/`. The pattern imports COSS (`button`, `menu`, `sheet`, `tooltip`), `StateSurface` from `patterns/state-surface`, `RecordGroupView` from `patterns/record-group/composition/record-group-view` (in `components/record-preview-sections.tsx`) with its props, schema types and `resolveRecordGroupIcon`, all by file path, `@tc96/utils` (`cn`) and `@phosphor-icons/react`.

## Dependents

- `packages/patterns/src/index.ts` re-exports `record-preview/index`.
- `packages/registry/src/manifest.ts` maps the registry item `record-preview` to the folder `record-preview` in `patternSources`, and `scripts/test-patterns.ts` lists that folder.
- Blocks import files of this pattern by path; which ones is in `packages/blocks/src/AGENTS.md`, Dependents.
- There is one sheet, `RecordPreview`, and one schema renderer, `RecordPreviewContent`, which `RecordPreviewView` mounts in that sheet and a page mounts in a fixed panel. A preview composed by hand passes `status` from its own lookup and a loading `RecordGroup` as `children` while the record loads; a register is a `fields` group and the decisions go in `footer`. `RecordPreviewFrame`, `RecordPreviewRegister` and `RecordPreviewDecisions` were removed on 2026-12-24: nothing mounted them. The pattern replaced the former detail sheet pattern; see the break note in `docs/architecture/tc96-ui.md`.

## Invariants

- The props do not extend `Dialog.Root.Props`, so the Base UI surface stays out of the public API baseline.
- The title is the accessible name of the dialog and wraps instead of truncating. The close button is always rendered and its label has no default.
- The COSS `SheetPopup` renders its own close button by default; the pattern passes `showCloseButton={false}` so there is exactly one.
- Initial focus goes to the popup (`initialFocus` on its ref, `tabIndex={-1}`). Opened by keyboard, the focus otherwise stayed on the trigger and `Escape` went to the trigger's tooltip, leaving no way to close.
- The sheet is modal: `Escape` and an outside press call `onOpenChange(false)`. Closing returns focus to the element that was focused on open.
- When the trigger is unmounted while the preview is open (a card that moves to another column), Base UI returns focus to the detached node and focus falls to `body`. The consumer resolves the target at close time through `finalFocus`; a `null` return keeps the Base UI default. Covered by `FocusGoesToFinalFocusWhenTheTriggerLeaves` of `Patterns/RecordPreview/Behaviors`. Decided in D27 of the plan. Below `md` the Kanban renders only the active column, so the moved card may not be in the DOM; the recommended fallback is the moved card's column option, `[data-kanban-column-option="<column id>"]` (always rendered on mobile, survives an empty column), after the visible `[data-record-id]` trigger. There is no Kanban story for this (D33 of the plan): the same story returns a column button.
- `RecordPreviewCover` renders the image only with `src`, in a 16:9 box, and `fallback` in a fixed 112px box otherwise. It takes its attributes after its own, so a block replaces `data-slot` and adds `data-*`.
- The footer renders only with `footer`, in a COSS `SheetFooter` outside the scrolling panel. The pattern never confirms a destructive action; confirmation belongs to the consumer.
- The header has exactly three actions, in this order: more (`DotsThreeIcon`, a menu aligned to the end), open (`ArrowsOutSimpleIcon`, with its label in a tooltip) and close (`XIcon`). The icons are the pattern's, decided by the owner on 2026-11-28: a consumer passes only `more` (`actions`, `label`, `onAction(id)`) and `expand` (`label`, `onClick`), never a node or an icon. More renders only with at least one action, open only with `expand`, and their wrapper only when one of them does; a disabled more action stays in the menu and is not called.
- The panel paints `background`, not the COSS `popover`, so a card inside keeps the step it has on the page (owner, 2026-12-28; ADR 0035). `className` merges after it.
- `side="right"` and `variant="inset"` are COSS props, not overrides, and `className` goes to the popup. There is no size prop; the width is the COSS one.
- Default copy does not exist: every label is a prop, `statusLabels` included.
- `RecordPreview` has no loading state (decided by the owner on 2026-11-28: the loading feedback belongs to `RecordGroup`); its `status` is `'ready'`, `'error'` or `'not-found'`. While it is not `'ready'`, more, open and `footer` do not render and the panel replaces `children` with the `StateSurface` of kind `error` (with a retry button only when `onRetry` is passed) or `not-found`. The types require `statusLabels` whenever `status` is not `'ready'`. 

Schema (`RecordPreviewView` and `RecordPreviewContent`):

- The schema is data only: `defineRecordPreview` takes `display` (`groups`, one column, or `tabs`, one tab per category with its own sections), the sections (`kind: 'group'` with a record group schema, and its `collapsible` and `defaultOpen`; `kind: 'slot'`, a place for a node the consumer passes in `slots`, which stays while the record loads only with `keepWhileLoading`) and the preview texts in `labels`. It throws on an empty or repeated section id (across every tab, since the value is keyed by section id), on a repeated tab id and on a `tabs` schema without tabs.
- The value is one object keyed by group section id, each entry the `RecordGroupValue` of that group; `onValueChange` returns the whole object with the changed group replaced and names the group and the field. Handlers, server options and state of one group (add, view all, item open and actions, filters, sort, open, error) go in `groups`, by section id, so an action renders only on the group that receives its handler.
- Every group is a `card` by default (owner, 2026-12-06; the blocks had `plain`), and `variant` changes all of them at once.
- `status` `"loading"` keeps the sheet, the tabs and every group label and swaps the values for skeletons through the group's own `loading`, hides the slots (except the ones with `keepWhileLoading`), more, open and the footer. A `null` value with `status` `"ready"` is shown as not found; `title` falls back to `labels.fallbackTitle`.
- `RecordPreviewContent` has no title, no close, more or open button and no footer: the surface around it, such as a `SidePanel`, brings them. It draws the error and not found states itself; inside `RecordPreviewView` the sheet draws them and the content does not mount.
- Texts default to English (`lib/view.ts`), unlike `RecordPreview`, which has no default copy; the view's `labels` prop wins over the defaults and the schema's `labels` win over the prop, as in `RecordGroupView`. `groupLabels` overrides the shell texts of every group.
- The tabs are the Base UI `Tabs` of COSS with the list rendered as the COSS `SegmentedControl`, full width, each tab a `SegmentedControlItem` with an equal share (owner, 2026-12-06; it was the `underline` list). The indicator follows `data-checked`, which the content sets from the tab's `active` state. A tab may name an `icon` in the schema, resolved like the group icons: the `icons` prop, then the vocabulary. The list is named by `labels.tabs`, uncontrolled from `defaultTab` (the first tab) or controlled by `tab`; only the active panel is mounted.

## Styling

| Attribute | Where |
| --- | --- |
| `data-slot="record-preview-header-actions"` | the wrapper of the more and open buttons, only when one of them renders |
| `data-slot="record-preview-body"` | the `RecordPreviewBody` column, a `div` with `flex flex-col gap-4`; `className` merges after it |
| `data-slot="record-preview-cover"` | the `RecordPreviewCover` tile; the consumer can replace it |
| `data-slot="record-preview-slot"`, `data-section` | the wrapper of the node of a `slot` section of a schema, with its section id; it renders only when the node is not `null` or `undefined` and the record is not loading, or the section has `keepWhileLoading` |

- `data-slot` names on the popup, panel, footer and title are left to COSS (`sheet-popup`, `sheet-panel`, `sheet-footer`, `sheet-title`).
- The tab items take `text-foreground` over the COSS `text-muted-foreground/96` (4.31:1 in dark inside the sheet), and the popup takes `bg-background` over the COSS `bg-popover` (Invariants). No other class overrides COSS.
- Colors come from theme tokens. Measured contrast is in `docs/accessibility.md`.

## Verify

```bash
bun fmt --check packages/patterns/src/record-preview && bun lint --no-script packages/patterns/src/record-preview
bun run typecheck && bun run lint && bun run public-api:check
bun test packages/patterns/src/record-preview
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/record-preview
```

The stories are in `apps/storybook/src/patterns/record-preview/`, a file per group: `Default` composes the sheet by hand, `Compositions` splits it in tabs through `RecordPreviewView`, `States` has `Failed` and `NotFound`, and `Measures` is hidden from the sidebar. What a prop gives with no event is a bun test beside each part. Previews with real content are blocks, catalog in `packages/blocks/src/AGENTS.md`.

## Pointers

- When to use it, and in which layer: `docs/RECORDS.md`.
- Public API: `index.ts` and the `record-preview` entry of `docs/architecture/public-api-exports.json`. Props are in `core.ts`.
- Decisions and the break note: `docs/architecture/tc96-ui.md`; contrast: `docs/accessibility.md`.
