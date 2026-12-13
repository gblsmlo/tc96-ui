# Record preview pattern

A controlled, modal right-side sheet that previews a record (`RecordPreview`) with its three header actions, more, open and close, and the column that stacks the groups of its body (`RecordPreviewBody`), plus the parts every record preview assembles: `RecordPreviewFrame` (the sheet with the lookup rules), `RecordPreviewCover`, `RecordPreviewRegister` and `RecordPreviewDecisions`, and `RecordPreviewView`, which builds a whole preview from a schema made with `defineRecordPreview` and a value (decided by the owner on 2026-12-06, after the record group schema). Besides the view, it has no content of its own. The consumer owns the open state, the URL, the record lookup, widgets and any confirmation; the pattern shows the error and not found states of that lookup from `status`, `RecordPreviewFrame` shows its loading through a loading `RecordGroup`, and the pattern never fetches or ships CSS, and keeps no state besides a ref to its popup.

## Map

| Folder | Holds |
| --- | --- |
| `core.ts` | React-free surface: the prop types and the schema contract re-exported from `lib/record-preview-schema.ts` |
| `composition/record-preview-view/` | `RecordPreviewView`, the schema renderer on `RecordPreview` and the COSS `Tabs`, and its barrel |
| `lib/` | `record-preview-schema.ts`: the React-free schema contract (`defineRecordPreview`, the section, tab and value types, `recordPreviewSections`) with its bun test; `view.ts`: the default English texts of `RecordPreviewView` |
| `composition/record-preview/` | `RecordPreview` on the COSS `Sheet` and its barrel |
| `composition/record-preview-body/` | `RecordPreviewBody` and its barrel |
| `composition/record-preview-frame/` | `RecordPreviewFrame` on `RecordPreview`, `RecordPreviewBody` and `RecordGroup`, and its barrel |
| `composition/record-preview-cover/` | `RecordPreviewCover` and its barrel |
| `composition/record-preview-register/` | `RecordPreviewRegister` on `RecordGroup` and the properties displays, and its barrel |
| `composition/record-preview-decisions/` | `RecordPreviewDecisions` and its barrel |
| `components/` | `RecordPreviewAction` (the open button, on the COSS `Button` and `Tooltip`), `RecordPreviewMoreMenu` (the more button, on the COSS `Menu`) and `RecordPreviewSections` (the sections of one column: a `RecordGroupView` per `group`, the `slots` node per `slot`, inside `RecordPreviewBody`); not exported |
| `hooks/` | `useRecordPreviewTimestamp`, the timestamp formatter of the register; not exported |

Import direction: `composition/` → `components/`, `hooks/`, `lib/` and `core.ts`; `components/record-preview-sections.tsx` → `composition/record-preview-body/`; `RecordPreview` → `components/`; `RecordPreviewFrame` → `RecordPreview` and `RecordPreviewBody`. The pattern imports COSS (`button`, `menu`, `sheet`, `tooltip`), `StateSurface` from `patterns/surfaces/state`, `RecordGroup` from `patterns/record-group` (in `RecordPreviewFrame` and `RecordPreviewRegister`), `RecordGroupView` from `patterns/record-group/composition/record-group-view` (in `components/record-preview-sections.tsx`) with the record group view props and schema types (`core.ts`, `lib/record-preview-schema.ts`), `RecordGroupRow` and the `TextProperty`, `DateProperty` and `PersonProperty` displays from `patterns/properties` (only in `RecordPreviewRegister`), all by file path, `@tc96/utils` (`cn`) and `@phosphor-icons/react`. The registry ships what a pattern imports by path, so the `record-preview` item carries those properties files.

## Dependents

- `packages/ui/src/patterns/index.ts` re-exports `record-preview/index`.
- `packages/registry/src/manifest.ts` maps the registry item `record-preview` to the folder `record-preview` in `patternSources`, and `scripts/test-patterns.ts` lists that folder.
- The blocks `RecordPreview1`, `RecordPreview2` and `RecordPreview3` import `composition/record-preview-view/record-preview-view` by file path and the view props, the `RecordPreviewGroupsDefinition` and `RecordPreviewTabsDefinition` types and `defineRecordPreview` from `core.ts`.
- `RecordPreview3` imports `composition/record-preview-cover/record-preview-cover` by file path and mounts `RecordPreviewCover` in the `cover` slot of its schemas. No block mounts `RecordPreviewFrame`, `RecordPreviewRegister` or `RecordPreviewDecisions` since the former `RecordPreview3` to `RecordPreview11` were removed (owner, 2026-12-06); they stay public for a consumer that composes a preview by hand. `hooks/use-record-preview-timestamp` stays internal to `RecordPreviewRegister`. The pattern replaced the former detail sheet pattern; see the break note in `docs/architecture/tc96-ui.md`.

## Invariants

- The props do not extend `Dialog.Root.Props`, so the Base UI surface stays out of the public API baseline.
- The title is the accessible name of the dialog and wraps instead of truncating. The close button is always rendered and its label has no default.
- The COSS `SheetPopup` renders its own close button by default; the pattern passes `showCloseButton={false}` so there is exactly one.
- Initial focus goes to the popup (`initialFocus` on its ref, `tabIndex={-1}`). Opened by keyboard, the focus otherwise stayed on the trigger and `Escape` went to the trigger's tooltip, leaving no way to close.
- The sheet is modal: `Escape` and an outside press call `onOpenChange(false)`. Closing returns focus to the element that was focused on open.
- When the trigger is unmounted while the preview is open (a card that moves to another column), Base UI returns focus to the detached node and focus falls to `body`. The consumer resolves the target at close time through `finalFocus`; a `null` return keeps the Base UI default. Covered by the `FinalFocus*` plays of `Patterns/RecordPreview/Behavior`. Decided in D27 of the plan. Below `md` the Kanban renders only the active column, so the moved card may not be in the DOM; the recommended fallback is the moved card's column option, `[data-kanban-column-option="<column id>"]` (always rendered on mobile, survives an empty column), after the visible `[data-record-id]` trigger. There is no Kanban story for this (D33 of the plan); `FinalFocusFallsBackToTheColumnOption` in `behavior.stories.tsx` is the proof.
- `RecordPreviewFrame` owns the rules the blocks used to repeat: the title is `title ?? fallbackTitle`; a `hasRecord` of `false` with `status` `'ready'` is shown as `'not-found'`; a `status` of `'loading'` renders the sheet with a `RecordGroup` in `loading` (not collapsible, no title, named by `statusLabels.loading`) in place of `children`, without more, open or footer. It never decides which actions a record may have. Without `statusLabels` it renders a `RecordPreview` that is always ready.
- `RecordPreviewCover` renders the image only with `src`, in a 16:9 box, and `fallback` in a fixed 112px box otherwise. `RecordPreviewCover` and `RecordPreviewDecisions` are plain elements that take their attributes after their own, so a block replaces `data-slot` and adds `data-*`; the decisions group never hides itself, the consumer decides when there is a decision to take, and it goes in `footer` (the `Decisions` story), so the decisions stay in view below the scrolling panel.
- `RecordPreviewRegister` renders ID, created, updated and author in that order, each only when passed, all read-only and `plain`, the timestamps formatted by `locale` and `timeZone` with the value icon hidden. It names no record kind: every label comes from the consumer.
- The footer renders only with `footer`, in a COSS `SheetFooter` outside the scrolling panel. The pattern never confirms a destructive action; confirmation belongs to the consumer.
- The header has exactly three actions, in this order: more (`DotsThreeIcon`, a menu aligned to the end), open (`ArrowsOutSimpleIcon`, with its label in a tooltip) and close (`XIcon`). The icons are the pattern's, decided by the owner on 2026-11-28: a consumer passes only `more` (`actions`, `label`, `onAction(id)`) and `expand` (`label`, `onClick`), never a node or an icon. More renders only with at least one action, open only with `expand`, and their wrapper only when one of them does; a disabled more action stays in the menu and is not called.
- `side="right"` and `variant="inset"` are COSS props, not overrides, and `className` goes to the popup. There is no size prop; the width is the COSS one.
- Default copy does not exist: every label is a prop, `statusLabels` included.
- `RecordPreview` has no loading state (decided by the owner on 2026-11-28: the loading feedback belongs to `RecordGroup`); its `status` is `'ready'`, `'error'` or `'not-found'`. While it is not `'ready'`, more, open and `footer` do not render and the panel replaces `children` with the `StateSurface` of kind `error` (with a retry button only when `onRetry` is passed) or `not-found`. The types require `statusLabels` (without `loading`) whenever `status` is not `'ready'`. 

Schema:

- The schema is data only: `defineRecordPreview` takes `display` (`groups`, one column, or `tabs`, one tab per category with its own sections), the sections (`kind: 'group'` with a record group schema, and its `collapsible` and `defaultOpen`; `kind: 'slot'`, a place for a node the consumer passes in `slots`) and the preview texts in `labels`. It throws on an empty or repeated section id (across every tab, since the value is keyed by section id), on a repeated tab id and on a `tabs` schema without tabs.
- The value is one object keyed by group section id, each entry the `RecordGroupValue` of that group; `onValueChange` returns the whole object with the changed group replaced and names the group and the field. Handlers, server options and state of one group (add, view all, item open and actions, filters, sort, open, error) go in `groups`, by section id, so an action renders only on the group that receives its handler.
- Every group is a `card` by default (owner, 2026-12-06; the blocks had `plain`), and `variant` changes all of them at once.
- `status` `"loading"` keeps the sheet, the tabs and every group label and swaps the values for skeletons through the group's own `loading`, hides the slots, more, open and the footer; there is no single placeholder group as in `RecordPreviewFrame`. A `null` value with `status` `"ready"` is shown as not found; `title` falls back to `labels.fallbackTitle`.
- Texts default to English (`lib/view.ts`), unlike `RecordPreview`, which has no default copy; the view's `labels` prop wins over the defaults and the schema's `labels` win over the prop, as in `RecordGroupView`. `groupLabels` overrides the shell texts of every group.
- The tabs are the Base UI `Tabs` of COSS with the list rendered as the COSS `SegmentedControl`, full width, each tab a `SegmentedControlItem` with an equal share (owner, 2026-12-06; it was the `underline` list). The indicator follows `data-checked`, which the view sets from the tab's `active` state. A tab may name an `icon` in the schema, resolved through the `icons` prop like the group icons. The list is named by `labels.tabs`, uncontrolled from `defaultTab` (the first tab) or controlled by `tab`; only the active panel is mounted.

## Styling

| Attribute | Where |
| --- | --- |
| `data-slot="record-preview-header-actions"` | the wrapper of the more and open buttons, only when one of them renders |
| `data-slot="record-preview-body"` | the `RecordPreviewBody` column, a `div` with `flex flex-col gap-4`; `className` merges after it |
| `data-slot="record-preview-cover"` | the `RecordPreviewCover` tile; the consumer can replace it |
| `data-slot="record-preview-slot"`, `data-section` | the wrapper of the node of a `slot` section of `RecordPreviewView`, with its section id; it renders only when the node is not `null` or `undefined` and the record is not loading |
| `data-slot="record-preview-decisions"` | the `RecordPreviewDecisions` `fieldset`; the consumer can replace it |

- `data-slot` names on the popup, panel, footer and title are left to COSS (`sheet-popup`, `sheet-panel`, `sheet-footer`, `sheet-title`).
- The tab items take `text-foreground` over the COSS `text-muted-foreground/96`, registered in `scripts/override-exceptions.json` (4.31:1 in dark inside the sheet). No other class overrides COSS.
- Colors come from theme tokens. Measured contrast is in `docs/accessibility.md`.

## Verify

```bash
bunx biome check packages/ui/src/patterns/record-preview
bun run typecheck && bun run boundaries:check && bun run overrides:check && bun run public-api:check
bun test packages/ui/src/patterns/record-preview
cd apps/storybook && bunx vitest run --project=storybook src/patterns/record-preview
```

The stories are in `apps/storybook/src/patterns/record-preview/preview.stories.tsx` (`Patterns/RecordPreview`, no `Usages`: previews with real content are the blocks `RecordPreview1` to `RecordPreview3`, `Blocks/Application/Record Preview`; `Groups` and `Tabs` render `RecordPreviewView` from `record-preview-schema-ui.ts`), and run axe with `test: 'error'`. `Default` is the composed sheet; `ErrorRetry` and `NotFound` each have a `play`; there is no `Loading` story, the loading is `RecordGroup`'s (`FrameLoading` proves the frame delegates to it). `Frame`, `Cover`, `Register` and `Decisions` show one part each, built by `record-preview-parts.tsx`. Interface tests are the `play` functions of the test-only stories in the same file (`RecordPreview`, the header actions, `RecordPreviewBody` and the parts); `lib/record-preview-schema.test.ts` is the only bun test.

## Pointers

- Public API: `index.ts` and the `record-preview` entry of `docs/architecture/public-api-exports.json`. Props are in `core.ts`.
- Decisions and the break note: `docs/architecture/tc96-ui.md`; contrast: `docs/accessibility.md`.
