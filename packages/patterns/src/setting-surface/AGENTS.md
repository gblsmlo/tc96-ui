# Settings pattern

The rows of a settings screen built from a schema: `defineSettings` describes each field (title, description, icon name and control: switch, input or select) with its defaults, or an empty `slot` for the consumer's own content, and `SettingsFields` renders one `SettingsRow` per field from one value, firing `onValueChange` only when a field's value changes, so the consumer saves on change. The frames around the rows stay separate and outside the schema: `SettingsSection` (a divided card of rows with an optional header), `SettingsSectionHeader`, `SettingsSectionTitle` and `SettingsSectionDescription` (the header above the card), `SettingsRow` (a title, optional description and control slots) and `SettingsCollapsed` (a titled row that expands its content while keeping actions available). The pattern never saves or ships CSS; `SettingsFields` keeps a value only when uncontrolled, and the collapsed row owns only its optional open state.

## Map

| Folder | Holds |
| --- | --- |
| `composition/settings-section/` | `SettingsSection`, the header parts, the context that hands the title id to `SettingsSectionTitle`, and the barrel |
| `composition/settings-row/` | `SettingsRow` and its barrel |
| `composition/settings-collapsed/` | `SettingsCollapsed`, a titled collapsible row with a separate actions slot |
| `composition/settings-fields/` | `SettingsFields`, the rows from a schema, with its internal input and select controls |
| `lib/` | `settings-schema.ts`: React-free schema types and pure functions (`defineSettings`, `defaultSettingsValue`, `restoreSettingsValue`, `setSettingsField`), tested next to it |
| `core.ts` | React-free surface: the prop types, and the re-export of `lib/` the barrel reads |

Import direction: `composition/` → `core.ts` → `lib/`; `composition/settings-fields/` also imports `lib/` and `composition/settings-row/`. Outgoing: `@tc96/primitives/text`, `@tc96/primitives/card`, `@tc96/primitives/collapsible`, `@tc96/primitives/switch`, `@tc96/primitives/input`, `@tc96/primitives/select`, `@tc96/primitives/lib/vocabulary`, `@tc96/utils`, `@phosphor-icons/react` and React.

## Dependents

- `packages/patterns/src/index.ts` re-exports `setting-surface/index`.
- `packages/registry/src/manifest.ts` (`patternSources`) and `scripts/test-patterns.ts` list the folder `setting-surface` for the registry item `settings`; `packages/registry/src/manifest.test.ts` builds the item and asserts it ships `elements/src/text.tsx`. Renaming the folder breaks the registry and the pattern test run.

## Invariants

- The schema is data: every field has `id`, `title`, `control` and optional `description` and `icon` (a name); a select lists its `options`. `defaults` holds one value per field (boolean, string, or an option value) and nothing else; `defineSettings` throws on the first problem (no fields, a repeated id, a select with no or repeated options, a missing, unknown or invalid default). `restoreSettingsValue` never throws: a stored value of the wrong type takes the default.
- A `slot` field has only `id`: no title, no value and no default. It is an empty place in the list where `SettingsFields` renders `slots[id]` with no row around it (`data-slot="settings-fields-slot"`), for content the schema does not describe, such as a list of `SettingsCollapsed` groups with rows (tags with subtags, funnel phases with stages); a slot with no content renders nothing.
- `onValueChange` receives the whole next value and `{ id }`, and fires only when the value differs from the current one: a switch or a select at once (choosing the selected option fires nothing), an input on blur or Enter; Escape puts the input back at the current value. `value` makes the fields controlled; without it they start from `defaultValue` or the schema defaults.
- What the save refuses comes back in `errors`, by field id: the text takes the place of the description with `role="alert"`, describes the control and marks it `aria-invalid`; the input keeps the refused text, so the person corrects it instead of typing it again. While a field is refused, going back to its current value (typing it or Escape) also fires `onValueChange`, so the consumer drops the error. `disabled` is one boolean or the ids of the fields a person may not change; a field with no control to show is a `SettingsRow`, not a disabled field.
- `null` is the value of a select with nothing chosen yet, and only a field with `placeholder` may hold it. `unit` ("days") sits after a narrow input and joins its accessible name.
- `SettingsFields` names each control with the field title (`aria-label`), unlike a hand-composed `SettingsRow`, whose control's name belongs to the consumer.
- Icon names resolve from the `icons` prop first, then `propertyIcons` of the vocabulary; an unknown name renders no icon.
- `SettingsFields` renders only the rows, in a `divide-y` wrapper; the card and the section header are not part of the schema (owner, 2026-12-06).
- Text versus slots was decided by the owner on 2026-10-08: `title` and `description` stay props with fixed typography, and the control goes in `trailing`. Do not turn the left side into a free slot.
- The row knows nothing about its control: select, switch, input or read-only text enter through `trailing`. The control's value, saving and accessible name (`aria-label`) belong to the consumer; the row does not link its title to the control.
- `leading`, `description` and `trailing` render their wrapper only when passed, so a title-only row draws no empty cell.
- `SettingsCollapsed` is a named `section` with an `h2` containing the collapse trigger. Its `actions` slot is a sibling of the trigger, so actions remain visible and do not toggle the content. It starts open unless `defaultOpen` or controlled `open` says otherwise; `onOpenChange` reports toggles. The component has no built-in status behavior or controls.
- With `header`, `SettingsSection` is a `section` whose `aria-labelledby` points at the `h2` of `SettingsSectionTitle` (`useId()` passed by context); without it, it is a plain `div` with no heading and no landmark, for a page whose own title names its single card. A `header` must hold a `SettingsSectionTitle`, or the label points at no element.
- Every section heading in the consumers and usages goes through `SettingsSectionHeader`; a story does not compose its own `h2` and description above a `SettingsSection`. Decided by the owner on 2026-10-11.
- A screen with one title over several cards (connections by type) ranks them: `SettingsSectionTitle` for the screen and `level={3}` for each card, an `h3` in the small muted text of a `SettingsCollapsed` title. Sibling sections with no title above them stay at level 2.
- The add action (invite a member, create a tag) always sits outside the card, at the top: one COSS `Button` in the `actions` slot of `SettingsSectionHeader`, per section. The catalog renders it primary (`size="sm"`) with a text label and no icon; the consumer picks the weight of what it renders there. The pattern ships no component or story for it. An add action never goes in a `SettingsCollapsed` `actions` slot or inside an empty `StateSurface`. Decided by the owner on 2026-11-02; the `PlusIcon` was dropped by the owner on 2026-11-04.
- Phases with subitems (Funnel Stages: Open with several stages, Won, Lost) use one `SettingsCollapsed` per phase and one `SettingsRow` per subitem, with the stage icon in an `IconFrame` and the lead count as the description: the same row as Project Statuses and Next Actions, so the three blocks share spacing, weight and height. A row menu that disables items (move up on the first stage) stays a `Menu` of the block, since the shared `SettingsRowActions` has no disabled item. The add action stays in the header and opens a `RecordDialog` where the user names the subitem and picks the phase. Decided by the owner on 2026-12-03, replacing the `RecordGroup` composition of 2026-11-02.
- A list with subitems (Categories with subcategories, Tags with subtags) is one `SettingsCollapsed` per item, all inside one child of `SettingsSection`, the same bar as Archived: the item's count, badge and row menu go in `actions`, its subitems are `SettingsRow`s inside with `nested`, and an item with no subitems is a `SettingsCollapsed` with no content, so it keeps the bar without the chevron. `nested` moves the rows under the title and under the actions (`ps-9 pe-3`), so a block that gives the header and the rows the same end grid gets aligned columns. Archived items stay plain rows inside the Archived group. A row nesting level on `SettingsRow` and a `SettingsRowGroup` with a guide line were both built and dropped by the owner the same day for how they looked. Decided by the owner on 2026-12-03.
- A danger action (delete the workspace or the account) is the COSS `Button` with `variant="destructive"` in the row's `trailing`, never `destructive-outline`. Decided by the owner on 2026-11-02.
- The pattern exports only generic settings frames. A screen named after a consumer domain (project statuses, billing) is a usage story composed from them, never a component here.
- No default copy: every label is a prop.

## Styling

| Attribute | Where |
| --- | --- |
| `data-slot="settings-section"` | the root, `section` or `div` |
| `data-slot="settings-section-header"`, `settings-section-actions` | the header row above the card and its right cell, drawn only when `actions` is passed |
| `data-slot="settings-section-title"`, `settings-section-description` | the `h2` and the `p` inside the header |
| `data-slot="settings-section-rows"` | the divided wrapper of the rows, inside the `Card` (`data-slot="card"`) |
| `data-slot="settings-fields"` | the wrapper of the rows `SettingsFields` renders |
| `data-slot="settings-fields-slot"`, `data-field` | the wrapper of a `slot` field's content and its field id |
| `data-slot="settings-row"` | every row |
| `data-slot="settings-row-start"`, `settings-row-heading`, `settings-row-end` | the three cells of a row, in that order |
| `data-slot="settings-row-title"`, `settings-row-description` | the two paragraphs inside the heading |
| `data-slot="settings-collapsed"` | the named collapsible `section` |
| `data-slot="settings-collapsed-title"`, `settings-collapsed-actions`, `settings-collapsed-items` | the heading, separate actions and panel content |

- The card is the COSS `Card` with no class: radius (the consumer theme's `[data-slot="card"]` rule), border, background and shadow stay the card's. `divide-y px-6 py-3` sits on the inner `settings-section-rows` wrapper because `divide-*` on the card is a border override; `px-6` is the horizontal padding of the COSS card sections, and `py-3` plus the row's own `py-3` puts the first and last row 24px from the card edge, the same as the sides (owner, 2026-12-03). When the wrapper holds a `SettingsCollapsed` or a `RecordGroup` (`has-[[data-slot=settings-collapsed]]:p-0 …:px-4`, `has-[[data-slot=record-group]]:p-0 …:px-4`), the vertical padding drops and the sides drop to 16px, the same as the space above the first group and below the last, so a grouped card has even spacing on all four sides. Decided by the owner on 2026-11-02. The settings blocks' `SettingsSectionSkeleton` repeats `px-6 py-3` so the loading card keeps the loaded size. `record-group` is the data contract of `record-group`; settings imports nothing from it.
- A `Table` in the section loses the side padding of its first and last cells (`first-child` `ps-0`, `last-child` `pe-0` on `table-head` and `table-cell`), so its text starts and ends where the text of a `SettingsRow` does.
- The 12px between `SettingsSectionHeader` and the card is `gap-3` on the `section`. Decided by the owner on 2026-11-04.
- `SettingsFields` sets the control widths (`w-56` on the input, `w-44` on the select trigger): layout, not an override.
- `leading` sizes only a direct `svg` child (`[&>svg]:size-4`), so an `IconFrame` keeps its own size.
- The 24px between the text and the control is `gap-3` on the row plus `ms-3` on the end cell. Besides the grouped-card padding above, classes keyed on a `data-slot` sit only in the `SettingsCollapsed` panel (its rows' padding).
- `SettingsCollapsed` uses the muted rounded header with a chevron next to its title; with no content a 16px blank takes the chevron's place, so the titles of sibling groups line up. The actions cell repeats the row end cell (`ms-3 gap-2`). The group carries `my-1 first:mt-4 last:mb-4`, and the usage wraps groups in one child of `SettingsSection`, leaving 16px inside the card without separators between groups. The panel (`settings-collapsed-items`) has no side padding, so its rows share the edges of the muted header and line up with the plain rows of the same card, as in an archive group below a list (owner, 2026-12-03).

## Verify

```bash
bun fmt --check packages/patterns/src/setting-surface && bun lint --no-script packages/patterns/src/setting-surface
bun run typecheck && bun run lint && bun run public-api:check
bun test --isolate packages/patterns/src/setting-surface packages/registry
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/setting-surface
```

The schema functions are tested by `lib/settings-schema.test.ts`, and what a prop gives with no event (names, landmarks, slots, icons) by `settings.test.tsx`. The stories are in `apps/storybook/src/patterns/setting-surface/`: `Default` is a section over `SettingsRow`s, `Groups` a body of `SettingsCollapsed`, both with a `leading` control (none, an icon or an `IconFrame`), and `Behaviors` renders `SettingsFields` and proves that each control reports only a real change.

## Pointers

- Public API: `index.ts` and the `settings` entry of `docs/architecture/public-api-exports.json`. Props are in `core.ts`.
- Decisions: `docs/architecture/tc96-ui.md`, the `settings/` paragraphs; measured contrast: `docs/accessibility.md`. Source: Lemind `packages/patterns/src/settings/`.
