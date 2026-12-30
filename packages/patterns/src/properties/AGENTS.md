# Properties pattern

Controlled property displays (date, date range, editable text, email, flag, icon and label, people, person, phone, reference, schedule, select, tags, text, attachments) that render one value each on a shared surface, plus two compositions: `PropertyCollection` (a `fieldset` of the visible properties of a catalog and a menu to toggle them) and `AssignedProperty` (a `PersonProperty` with assignee defaults). The consumer passes the value and options and receives the next value through `onValueChange`, or through `action` with a context carrying `previousValue`. The pattern never fetches, filters, persists or ships CSS; its only state is popover and combobox open state, popup drafts, the `EditableText` draft, the uncontrolled visibility of `PropertyCollection`, the chose-the-empty-option flag of `SelectProperty` and the open section and visible month of the `ScheduleProperty` popup.

## Map

| Folder | Holds |
| --- | --- |
| `composition/` | `PropertyCollection`, `assigned/` (`AssignedProperty`) and `record-property-value/` (`RecordPropertyValue`, the display of one schema property) |
| `lib/` | `record-properties-schema.ts`: the React-free schema contract of record properties (`defineRecordProperties`, the value types, `defaultRecordPropertiesValue`, `selectRecordProperties`), re-exported by `core.ts` and the barrel; `.specs/record-properties-schema/design.md` |
| `display/<property>/` | one folder per display, each with its own `index.ts`; `display/index.ts` re-exports all but `phone-input/` |
| `hooks/` | `useEntryListEditor`: the popup session (drafts, row errors, save, diff) of email and phone |
| `shared/` | the surface, select, searchable select and multi-select shells, the option content (icon or image and label) of select and tags, calendar popover, tooltip, entry form, add trigger, row `fieldset` |
| `shared/property-catalog.ts` | the one public vocabulary: `PropertyIcon` (accepts a Phosphor `weight`), `PropertyOption`, `PropertyChangeContext`, `PropertyListChangeContext`, the three placement types (select, multi-select, popover) and the `propertyToneClassName` re-export |
| `shared/property-labels.ts` | React-free English defaults: `defaultPropertyLabels` keyed by display, each `<Display>Labels` type, the default `ariaLabel`s and `placeholder`s, and `resolvePropertyLabels` |
| `shared/lib/` | `isEditable`/`emitChange` (handler rule), option lookup and diff, zod entry parser |
| `core.ts` | catalog types, `defaultPropertyLabels`, `propertyToneClassName` and date formatters; reached by `@tc96/patterns/properties/core`, not from the barrel. The display icons, the reference kind icons and the attachment type appearance (`AttachmentType`, `ReferencePropertyKind`) live in `@tc96/primitives/lib/vocabulary` (`propertyIcons`, `referenceKindIcons`, `attachmentTypeAppearance`) |

Import direction: `composition/` → `display/`, `shared/`; `display/<property>/` → `hooks/`, `shared/`, other display folders; `display/editable-text/` → `editable/index.ts` (`Editable`, `EditableField`), the only import into another pattern; `hooks/` → `shared/lib/`; `shared/` → only COSS, Base UI, Phosphor, `@tc96/utils`, `@tc96/core/property-tone` (the tone it re-exports), `@tc96/primitives/lib/vocabulary` (the display icons) and zod types, never a display, hook or composition.

## Dependents

- `checklist` imports by file path, not through the barrel: `display/date/date-property.tsx`, `display/person/person-property.tsx` (`PersonProperty`, `PersonPropertyOption`) and `display/editable-text/editable-text.tsx` (`EditableText`, `EditableTextSize`). Renaming or moving these breaks `checklist`. The path is deliberate: an import through the barrel would make the `checklist` registry item ship every file of `properties`.
- `record-group` imports `shared/property-catalog.ts` (`PropertyIcon`) by file path, as a type, from its `core.ts`. Renaming or moving it breaks `record-group`.
- Blocks import files of this pattern by path; which ones is in `packages/blocks/src/AGENTS.md`, Dependents.
- `packages/patterns/src/record-properties/` imports `composition/record-property-value/record-property-value.tsx`, `display/person/person-property.tsx` and `core` by file path.
- `packages/patterns/src/index.ts` re-exports `properties/index`.

## Invariants

Handlers and surface:

- A display is read-only when `readOnly` is set or it has neither `action` nor `onValueChange` (`onCommit` for `TextProperty` and `EditableText`). With both, `action` runs and `onValueChange` does not. The rule lives in `shared/lib/property-change.ts`; `DateRangeProperty` has no `action` and keeps its own `!onValueChange` gate so the handler stays narrowed.
- `PropertySurface` with `aria-label` and no `role` or `render` gets `role="img"`; with `render={<button />}` the button keeps its role. Select shells render `role="img"` read-only and `role="combobox"` otherwise.
- `PropertyCollection` reports ids in catalog order, so a property turned back on returns to its place. With `visible` passed, a menu click only calls `onVisibleChange`.
- The `PropertyCollection` menu lists the catalog with no group label: the owner removed `Propriedades` and the `menuLabel` prop on 2026-10-09.
- `PropertyCollection` `loading` and `error` (asked by the owner on 2026-11-28) describe the record, which the consumer fetches: `loading` wins over `error`. Both replace the visible values and remove the menu trigger, because the menu toggles values that are not on screen. Loading renders one `h-6` skeleton per visible item, so the row keeps its height; the error renders `labels.error` as `role="alert"` and a retry badge button only with `onRetry`.

Dates:

- `locale` (a BCP 47 string, `en-US` by default) formats text through `Intl`. DayPicker does not accept a tag, so `calendarLocaleOf` (`lib/calendar-locale.ts`) gives the calendar grid the object of the same language, today only `pt`; `calendarLocale` overrides it and covers the other languages. `DateProperty`, `DateRangeProperty` and `ScheduleProperty` pass it to every `Calendar` they render, the `ScheduleProperty` until picker included, and spread `calendarProps` after it, so `calendarProps.locale` wins.
- `serializeDatePropertyValue` returns noon UTC of the picked day (`new Date(2026, 5, 19)` gives `2026-06-19T12:00:00.000Z`), so the day reads the same in the viewer's zone, the default `timeZone`, from UTC-11 to UTC+11. Picking the current value emits nothing; the `DateProperty` popover then stays open (reported to the owner as a bug, not locked in by a test).
- `DateProperty` with `tooltip` and a valid `value` shows the `dateTimeLong` format of `@tc96/core/helpers/date` (with `locale`, and `timeZone`, the viewer's zone by default) in a COSS `Tooltip` through `shared/property-tooltip.tsx`. The read-only surface becomes a `tabIndex={0}` span so the tooltip opens on keyboard focus, and it sets `data-slot="property-surface"` explicitly, because the COSS `TooltipTrigger` slot would replace it. Base UI wires no ARIA to a tooltip, so the same text goes in a `hidden` span the trigger names in `aria-describedby`. The editable trigger keeps its button and Popover, with the tooltip on the same element.
- `DateProperty` adds no overdue word, only `font-medium` and `data-overdue`: wording, order and separator depend on the language, so the consumer composes the text and passes it through `displayLabel`, which reaches the screen and the trigger's `aria-label`.
- `DateRangeProperty` formats without a time zone and stays open after the first click, because the calendar returns `from` and `to` on the same day; only the clear button closes it.
- `ScheduleProperty` holds one local day (`from`), `HH:mm` times, a recurrence and reminders; `until` is the string `DateProperty` serializes. A preset or a calendar day closes the popup unless the Hora, Repetir or Lembretes section is open, because then the user is not done; all three start closed even with a stored value. The footer lists the three sections as rows with their current value and opens one at a time, so the value reads without opening anything; its editor drops the heading the row already says (`schedule-recurrence-section.tsx` shows `labels.frequency`, not `labels.repeat`). `footerLayout="drill-in"` keeps the rows but a row replaces the whole popup with its editor and a Voltar button; `autoFocus` puts focus on Voltar and Voltar returns it to the row, through the ref callback `restoreFocus` in `schedule-popup.tsx`, because the row is not mounted when Voltar is pressed. A row without an anchor is disabled and keeps showing its placeholder summary. Picking the current day closes without emitting.
- Clearing the day (the no-date preset) also clears `frequency`, `until` and `reminders`. Repetir and Lembretes are disabled without a day unless the consumer passes `recurrenceEnabled` or `remindersEnabled`, for an anchor the pattern does not see (a deadline). Turning all-day on clears both times.
- Reminders are emitted and shown in the order of `reminderOptions`, unknown values last; the pattern never reads the option values, so the consumer orders the options from the closest to the farthest.
- `ScheduleProperty` composes its popup from `PopoverPrimitive` in `schedule-popup-frame.tsx`, not from COSS `PopoverPopup`. `PopoverPopup` wraps the content in `Popover.Viewport`, which locks `--positioner-height` at the first measure, so a section that opens inside the popup grew past its positioner and past the window. Without the Viewport the positioner follows the content; the popup is capped at `--available-height` and an inner `div` scrolls, so the `before:` highlight does not scroll with it. The skin classes are copied from `packages/primitives/src/components/popover.tsx`; mirror them after a `sync:coss` that changes the popup. `DateProperty` and `DateRangeProperty` keep `PopoverPopup`: their content does not grow.
- `SchedulePropertyDropdownPlacement` adds `collisionAvoidance` to the COSS placement props, because COSS `PopoverPopup` cannot forward it to the positioner. `{ side: 'none' }` keeps the popup below the trigger; without it the popup flips to the side when it does not fit below.
- `ScheduleProperty` blocks no day by itself: ported from the Lemind, where past days were disabled by default, that rule moved to the consumer through `calendarProps.disabled`. A frequency without `until` already shows as recurring, because an end date is the consumer's rule. Its `today` feeds the presets, the initial month and the calendar's today marker.

Select:

- A `null` from the consumer is absence (`muted`, `data-empty`, the `placeholder` label). When the user picks `emptyOptionLabel`, even over a `null`, the surface renders filled with that label, plus a `CircleDashedIcon` only when the catalog options carry icons, until a non-null `value` arrives. The flag is component state, so a remount that returns `null` shows absence again.

Tags:

- `chips` shows each choice with its own remove button; `count` and `summary` show one button, with the number or the names in one line, that opens the list. The number of `count` never truncates: its box is as wide as its text, so any rounding of the browser would cut a word of three letters. `icon` replaces the tag, and in `summary` a single choice shows its own icon (owner, 2026-12-29, for the visibility and the reminders of `record-preview`).
- An option with `exclusive` stays alone: choosing it clears the others, and choosing another clears it (`resolveExclusiveValues` of `shared/lib/property-options.ts`). `allowEmpty={false}` keeps the last choice, so an access never ends with nobody named.

Editing:

- `EditableText` is an adapter over `Editable` + `EditableField`: the focus session, the dirty check, Enter, Escape propagation, `emptyValue` and the read-only `span` belong to `Editable`. What stays here is the contract of `properties`: `value: string | null` becomes the draft, and the submitted draft is trimmed, `''` commits `null`, `revertWhenEmpty` puts the confirmed value back, and a draft equal to the confirmed value commits nothing.
- A new `value` replaces the draft only while not editing: `EditableText` controls `editing` and adjusts the draft during render when the confirmed value changes, with no Effect. A committed draft stays on screen until the consumer's `value` changes, so an asynchronous save does not flash the old value.
- The `Editable` root renders as a `span` with `contents`, so no box enters the inline layouts of `TextProperty`, `EmailProperty` and `checklist`.
- Email and phone popups copy drafts from `value` on open, so a `value` change while open does not overwrite typing. Enter saves and stops propagation, because the Base UI popup closes on Enter. The form sets `noValidate`: the browser bubble would block submit before the pattern's own message.
- `PhoneInput` takes the country from the number itself, even incomplete (`+551198`), before `defaultCountry`. `phoneNumberSchema` validates with the same library that formats the field; values are E.164. `PhoneProperty` shows every number through `internationalPhoneLabel` (same library, international format with country code; an unparseable value shows raw), in the label, the trigger summary and the remove button's name; the emitted value stays E.164.
- The `TextProperty` add button unmounts on click and mounts `EditableText` with `autoFocus`, which focuses the field during the commit, so the focus starts the edit session (`EditableField` never moves focus itself). Without it the focus fell with the removed button and a Base UI dialog pulled it to its popup, so keyboard users lost their place and typing went nowhere (the `Create Contact` story kept one character in CI). `EmailProperty` with `editing="inline"` does the same for its add trigger; the `TextProperty` inline field, which is already on screen, takes no focus on mount.
- `TextProperty` swallows a rejected clipboard promise. A resolved one swaps the copy icon for a check for 2 s (`data-copied` on `text-property-copy`); a failed copy shows no check. `copyText` gives the text in place of the value on screen, for one the server sends masked; its promise goes whole to the clipboard, because Safari lets only the click itself write. With the inline field the accessible name belongs to the field; a labelled `img` around it would announce the value twice.

Schema:

- A record properties schema holds only data (`JSON.stringify` keeps it whole): icons are names resolved through `propertyIcons` plus the `icons` prop, and an option's `appearance` points to `statusAppearance` or `priorityAppearance`; a name with no match renders no icon. `defineRecordProperties` throws on an empty or repeated id and on a repeated option value, because a bad `schema-ui.ts` is the author's bug.
- `RecordPropertyValue` picks the display by `kind` and names it with the property's `label`. Options passed by prop (the server's people, tags, types) win over the schema's. A property's `placeholder` wins over the `fallback` of `labels.text` and `labels.date`, so a schema's `Sem {propriedade}` is not replaced by a generic `Não informado` (owner, 2026-12-06); `RecordGroupView` applies the same order to `date` and `dateTime`. It is read-only with `readOnly`, with the property's own `readOnly` or without `onValueChange`; `text` commits through `onCommit`, so it has no read-only flag of its own. A `select` with `searchable` opens its list with a search field (`PropertySearchableSelectShell`), for a long list; read-only it draws as any other. With `display: 'choices'` it draws `SelectChoices`, every option as a button (`display/select/select-choices.tsx`), for a question with a few answers. `email` and `phone` hold one value, a string or `null`, or a list with `multiple: true`, whose entries keep the names of `labels`; with one value, they draw `EmailProperty` and `PhoneProperty` as a trigger with a single entry named by the property's `label`, and only a valid value is committed.

- `money` holds integer minor units (cents) and `number` an integer; both parse what is typed with the separators of `locale`, and text that is not a number stays on screen as typed and reaches the value as `NaN`, so the form can name the issue instead of dropping the input. A `date` with `calendarDay` reads and writes `YYYY-MM-DD` and shows it at noon UTC, so a calendar day never moves with the viewer's zone.
- `required`, `min`, `max`, `pattern`, `notAfterToday`, `visibleWhen` and `labelWhen` are data, not functions, so a schema stays serializable; `lib/record-property-rules.ts` reads them (`recordPropertyIssue`, `isRecordPropertyVisible`, `recordPropertyLabel`), and `defineRecordProperties` throws on a condition that names itself or a missing property. A rule across properties stays with the consumer (`validate` of `RecordDialogForm`).

Errors:

- `PropertyCollection` `error` is a failure to load the record, not an invalid value, so it does not break the rule below.
- A property has no invalid state: `PropertySurface` sets no `aria-invalid` or error styling, no display takes an `invalid` prop and `RecordGroupRow` has no message slot. Field-level errors stay with the consumer, who validates in its own handler and reports through the surface that owns the form (`RecordDialog` shows `errorMessage` as a `role="alert"` above the footer). The exception is the entry lists of `EmailProperty` and `PhoneProperty`: their popups parse typed text with zod, so `PropertyEntryForm` marks the bad row `invalid`. A pick from options or a calendar cannot be malformed, so what the consumer rejects is the record, not the value.
- The `Failed Submit` stories under `Patterns/RecordDialog` therefore show the alert and the kept values, not an error on a property.

Markup:

- `AttachmentProperty` puts the link inside the surface: a button inside an anchor is invalid markup. The right-hand affordance is always remove; `action` only decides how the target opens. The remove button is named `labels.remove`, or `removeLabel` per attachment, so a row of attachments has one distinct name for each button; the consumer passes the final text.
- A `plain` `PropertySurface` rendered as a `button` or `a` draws the `secondary` box on hover, on `focus-visible` and while `data-popup-open` (issue #424), so an editable plain value no longer looks like static text. `-ms-1.5 px-1.5` keep its text on the x of a read-only plain value in the same column and `-my-0.5 h-6` keep it at the 20px of a `text-sm` line, so neither the text nor the row moves; hover changes only colors. Only the start is pulled out: `-mx-1.5`, the issue's proposal, made a trigger at the end of a `RecordGroupItem` overflow the row by 6px (`Patterns/RecordGroup/Composition/Items`, `Behavior`). Because the start is pulled out, its `max-w-full` grows by the same 6px (`max-w-[calc(100%+--spacing(1.5))]`): a parent sized to the trigger's content (the people `stack` `fieldset`) measures it without the pulled 6px, and a 100% cap then cut the end of its text ("3 pess…", 2026-12-06). The read-only `span` never fills, and a muted trigger keeps `text-foreground` at rest.
- The multi-select add chip (`PeopleProperty`, `TagsProperty`, the `ScheduleProperty` reminders) is a `PropertySurface` button, the same surface as the empty chip of `PersonProperty`: outline with `text-foreground`, a `size-4` icon and `gap-1.5` while empty, and a filled `w-6` plus chip once there is a value. Its accessible name is the placeholder while empty and `addLabel` with a value. It is not a COSS `Button`, which differed in radius, icon size and fill.
- `PropertyAddTrigger` (email, phone, attachments) follows the same standard: `size-4` glyph, empty or with a value.
- The selected-value chip of `PeopleProperty` and `TagsProperty` stays the COSS `ComboboxChip`, which cannot take a `className` without losing its own. The chips container sets `text-sm` and `rounded-sm` on it, so text size and radius match a `PropertySurface` chip; the radius is an override. Fill and height stay COSS.
Copy:

- Every default text is an English fallback in `shared/property-labels.ts`; no display holds a literal. `ariaLabel` and `placeholder` stay top-level props; every other text goes through `labels?: Partial<<Display>Labels>`, merged by `resolvePropertyLabels`, which ignores `undefined` so a partial override keeps the other defaults.
- Texts that take a value are composed as today, with the words from `labels`: `${ariaLabel}: ${value}`, `${labels.remove} ${label}`, `${labels.from} ${date}`, `${frequency} · ${labels.until} ${date}`, `${labels.country}: ${name}`. `labels.count` (tags) and `labels.removeEntry` (email, phone) are functions because their word order differs by language.
- `SelectProperty` shows its empty option only with `allowEmpty`, and `TextProperty` its copy button only with `copyable`, because a default label can no longer switch them on. In a schema, `copyable` also works on an `email` or a `phone` with one value: `RecordPropertyValue` puts `shared/property-copy-button.tsx` after the trigger, and the copied number is the E.164 value.
- `link` in a `text` property ends the value with a button that opens the address in a new tab (`shared/property-link-button.tsx`, the open icon; owner, 2026-12-29). An address with no scheme gets `https`; a scheme other than `http` and `https` shows no button.
- `ScheduleProperty` builds its default recurrence and reminder options from `labels`; `locale` defaults to `en-US` like every display.
- `PhoneInput` country names default to the English locale file of `react-phone-number-input` and the list sorts with `en-US`; `countryNames` (by ISO code, a missing code keeps the English name) and `sortLocale` override them, and `PhoneProperty` passes both through.

## Styling

The pattern sets these attributes and styles none of them through a variant:

| Attribute | Where |
| --- | --- |
| `data-slot="property-surface"`, `data-variant="badge\|plain"` | every `PropertySurface`; a COSS trigger rendered through it replaces the slot (`menu-trigger` on the `PropertyCollection` trigger, `popover-trigger` on the calendar and add triggers, `tooltip-trigger` on a `DateProperty` trigger with `tooltip`), while the Base UI `Select` trigger keeps it |
| `data-slot="property-image"` | the `imageUrl` of a `SelectProperty` option (a bank or card logo), drawn in place of its icon |
| `data-slot="property-icon"` | the icon that names the value: `IconLabelProperty` (so date, date range, text, email, phone, reference), `SelectProperty` option icon, `ScheduleProperty` calendar, the calendar popover trigger, the email and phone trigger. Not the add, remove, copy or repeat icons. `RecordGroupRow` hides it when the row has `leading` |
| `data-hover-reveal` | the `IconLabelProperty` surface while its trailing control is `hover`; `DataTable` and `DataListRow` give it the pointer inside a row that opens |
| `data-slot="property-trailing"` | the wrapper of the trailing control while `trailingVisibility` is `hover` |
| `data-slot="property-link"` | the link of a `text` property with `link` |
| `data-slot="text-property-copy"`, `data-copied="true"` | the copy button of a text, an email or a phone; `data-copied` for 2 s after a copy |
| `data-empty="true"` | `PropertySurface` when `muted` |
| `data-slot="property-collection-loading\|property-collection-error"`, `aria-busy="true"` | the `output` of skeletons and the alert of `PropertyCollection`; `aria-busy` on its `fieldset` while `loading` |
| `data-overdue="true"` | the `DateProperty` surface (trigger, read-only value, tooltip value) when `isOverdue`, on the same element as `font-medium`; absent otherwise |
| `data-slot`, `data-variant` | the row of email, people, phone, tags |
| `data-display="chips\|count"` | `[data-slot=tags-property]` |
| `data-editing="inline\|popover"` | editable `[data-slot=email-property]` |
| `data-attachment-type="audio\|doc\|link\|pdf"` | `[data-slot=attachment-type-icon]` |
| `data-slot="schedule-popup\|schedule-preset\|schedule-sections\|schedule-section-row\|schedule-detail"` | the `ScheduleProperty` popup, its preset buttons, the footer list, one row of it and the drill-in view |
| `data-slot="schedule-time\|schedule-recurrence\|schedule-reminders"` | the editor of each footer section |

- Icon and text sit 6px apart on every surface (`gap-1.5` on the plain surface and in `propertyBadgeClassName`), so a select, a person, a date and a text value start their text at the same x.
- The count trigger of `TagsProperty` and the stack trigger of `PeopleProperty` sit in a `flex items-center` wrapper: in a block wrapper the `-my-0.5` of the plain button raised them 2px above a single value in the same row.
- `PropertySurface` draws a value and a placeholder in the text color of the surface under them: `text-foreground` on the plain surface, and the text of the `Badge` variant on the badge (`secondary-foreground` on the filled value, `foreground` on the `outline` placeholder), because `foreground` on `secondary` is unreadable in some presets (1.00:1 in `twitter`, light); a `className` after it (the select tone) wins. A value was `text-primary` until 2026-12-28, when the owner kept `primary` for actions and selection: in a preset with a colored `primary`, some columns of a table took the brand color and others did not. On the badge, the fill still sets a value (`secondary`) apart from a placeholder (`outline`). The placeholder was `text-muted-foreground` until the owner moved it on 2026-12-06: on the `card` record group shell in dark it measured 4.36:1.
- Colors only from theme tokens, never palette classes: `--*-foreground` is 700 in light and 400 in dark, while a literal `text-*-500` lost contrast on the light background.
- Every `SelectItem` and `ComboboxItem` in a property (select, person, people, tags, reminders, schedule time, phone country) takes `propertySelectItemClassName` from `shared/property-select-shell.tsx`, which puts the check in the right column with the `MenuRadioItem` grid (`.75rem`, `gap-4`, `pe-2.5`) whatever the child order: `[&>div]` is the text and `[&>span]` the indicator. The workspace `SelectItem` and `ComboboxItem` already render the check on the right (the `packages/ui` exception of 2026-10-20), but a consumer receives the published COSS, with the check on the left, so the class stays. `Patterns/Properties/SelectProperty/Measures` (`SelectedOptionCheckSitsOnTheRight`) asserts the position.
- The multi-select and phone country popups take `w-max`, so the list is as wide as its longest option; Select popups already grow from the COSS `min-w-(--anchor-width)`.
- `trailingVisibility` of `IconLabelProperty` and `TextProperty` is by default `hover` on `plain` and `always` on `badge` (owner, 2026-12-28), because the width kept for the hidden control shows as an empty end inside a badge. With `hover`, `shared/property-trailing.tsx` fades and scales the trailing control in, and keeps its width, so nothing moves. It shows on `:focus-visible`, not `focus-within`, because a mouse click focuses the button and would keep it on screen after the pointer leaves.
- The other hover-only affordances pair hover with `group-focus-within` and `pointer-coarse:opacity-100` (or `focus-visible:opacity-100` in popup rows).
- `PersonAvatar` is the `@tc96/primitives/avatar` `Avatar`, sized by its `size` prop; `PersonAvatarSize` is an alias of `AvatarSize`. Without a `size` it is 16px, the size of the icons in the other properties. The fallback is one letter at every size, the first of an explicit `fallback` included, over the COSS `bg-border` fallback with a token `border-input` outline, matching avatar-only records without overriding the fallback background.
- The `supportingLabel` of `PersonOptionContent` is `text-muted-foreground` and `in-data-[slot=combobox-chip]:text-foreground/72` inside a `PeopleProperty` chip: `muted-foreground` on the chip's `accent` measured 4.47:1 in dark (ratios in `docs/accessibility.md`).
- `PersonProperty`, `PersonPropertyBadge` and `PeopleProperty` draw the value (the trigger, the read-only badge and the chips) with the 16px Avatar and the option rows of their select or combobox with `sm` (24px). `PropertyMultiSelectShell` takes `renderChip` for the chips and falls back to `renderOption`. The value badge stays the `h-6` property badge, so no avatar-specific badge height exists.

## Verify

```bash
bun run test:scope properties/display/<display>                  # one display and its usage folder: the edit loop (date: 47 s)
bun run test:scope properties/display/<display> --scenario=watch # reruns on each edit (date: 12 s story, 21 s source)
bun run test:scope properties                                    # every node
bun run test:scope properties --deps                             # adds checklist
bun test --isolate packages/patterns/src/properties
bun fmt --check packages/patterns/src/properties && bun lint --no-script packages/patterns/src/properties
bun run typecheck && bun run lint && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/properties
```

A display sub-scope runs only that display's usage folder; a change under `shared/` or `hooks/` runs `bun run test:scope properties`. `--deps` stops at `checklist`: `record-group` imports only a type, which `typecheck` covers, and the 47 blocks that render a display run in CI.

Stories in `apps/storybook/src/patterns/properties/` run axe with `test: 'error'`. The pattern has no page of its own: each public component that renders alone has its title, `Patterns/Properties/<Component>` (`DateProperty`, `PropertyCollection`), with its groups under it, one file per group (`Layouts`, `Variants`, `Sizes`, `States`, `Behaviors`). The displays are in `usage/<display>/`, the folder `scripts/scopes.json` maps each display to; `property-collection/` and `property-surface/` sit beside them. `<folder>-fixtures.tsx` holds the controls, the canvas decorator and the `Composed<Display>` that keeps the consumer's state; `<folder>-data.ts` holds the options. `AssignedProperty`, `AssignedPropertyBadge` and `PersonPropertyBadge` are documented as subcomponents of `PersonProperty`, `DatePropertyBadge` of `DateProperty`, `AttachmentProperty` of `AttachmentsProperty` and `RecordPropertyValue` of `PropertyCollection`.

`shared/` and `hooks/` are not exported, so they are proved once, in the display that uses the part most: the add trigger and the entry form in `EmailProperty/Behaviors`, the multi-select in `TagsProperty/Behaviors`, the single select in `SelectProperty/Behaviors`, the calendar popover in `DateProperty/Behaviors`. A `play` needs an event of the person; what a component draws without one (role, name, text, data attribute) is a bun contract test next to the source (`display/<display>/<display>.test.tsx`, `composition/`, `shared/`). `PhoneInput` imports its component through the package subpath (`@tc96/patterns/properties/display/...`) because the barrel does not export it. No test reads the paint of `PropertySurface` (hover, focus, open popup).

## Pointers

- Public API: `index.ts` and the `properties` entry of `docs/architecture/public-api-exports.json`. Props and defaults are in each display's source. The registry ships every file the barrel reaches; exporting from `shared/property-select-shell.tsx` or `display/phone-input/` needs a reason recorded in the architecture doc.
- Accessibility: `docs/accessibility.md`, sections "Boas práticas" (the `EditableText` caret as focus indicator) and "Registros de contraste" (`ScheduleProperty`, the `PeopleProperty` chip and `TagsProperty` placeholder, and the plain hover box of `PropertySurface`).
