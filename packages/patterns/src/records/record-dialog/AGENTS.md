# Record dialog pattern

A dialog for creating or editing one record. `RecordDialog` puts the consumer's fields in a COSS `Form` inside an internal shell on the COSS `Dialog` (header with a breadcrumb-style trail `ancestor › title`, optional actions row, panel, error line, footer with an optional cancel and the submit) and settles itself from what `onSubmit` returns. Fields, validation, the save and the error text stay with the consumer; there is no form library in the pattern. `RecordDialogHeadline` (borderless title and description), `RecordDialogCreateMore` (the switch for `footerStart` with `keepOpenOnSuccess`), the body shells `RecordDialogInlineShell`, `RecordDialogRowShell` and `RecordDialogBarShell`, and `useRecordDraft` ship with it. A confirmation before an action that is hard to undo is the COSS `AlertDialog` (`UI/AlertDialog`): `RecordConfirmDialog` duplicated it and was removed on 2026-11-23.

## Map

| Folder | Holds |
| --- | --- |
| `composition/record-dialog/` | the public compounds: the dialog, the headline, the create-more switch and the three body shells |
| `components/` | the internal dialog shell on the COSS `Dialog`, the `role="alert"` error line, the menu of more properties and the discard question; never public |
| `hooks/` | the settled-action hook (pending, re-entry guard, settle rule, focus return), internal; `useRecordDraft`, public |
| `lib/variants.ts` | the class variants of the headline description and the three shells, so a block never writes those classes |
| `core.ts` | every prop type of the pattern, React-free |
| `test/` | the jsdom globals of the contract tests |

Import direction: `composition/` → `components/`, `hooks/`, `lib/` → `core.ts`.

## Dependents

- Blocks import `composition/record-dialog/*.tsx` and `hooks/use-record-draft.ts` by file path, not through the barrel; which ones is in the Dependents of `packages/blocks/src/AGENTS.md`. Renaming or moving these files breaks them and their registry items.
- `packages/patterns/src/index.ts` re-exports `record-dialog/index`.
- `collection/components/collection-kanban-sub-records.tsx` imports `composition/record-dialog/record-dialog.tsx`, `record-dialog-headline.tsx` and `record-dialog-shells.tsx` by file path (the kanban sub-record dialogs); the `collection` registry item ships them through that import.

## Invariants

Settling:

- The handler returning `true` calls `onOpenChange(false)`. `false`, a rejection or a synchronous throw keep the dialog open with the values untouched; errors are swallowed and the consumer reports them through `errorMessage`, which it clears at the start of its handler, since the pattern never does.
- Pending belongs to one open session: when `open` turns false the hook resets pending and ignores any settlement still in flight, so a late `true` never closes a reopened dialog, and nothing runs after unmount.
- While pending, Escape, an outside press and the close button do not close, cancel and submit are disabled, a second submit is ignored, and the submit shows `Spinner` with `submittingLabel`.
- When the submit had focus and the handler settles `false` or rejects, the hook refocuses it once it is enabled again, because the disabled button drops focus while pending. A synchronous throw never renders pending, so the button keeps focus on its own; a Mod+Enter submit from a field leaves focus where it was.
- `event.currentTarget` is null after the first `await`: `onSubmit` reads `FormData` or the form elements before awaiting.
- Base UI `Form` renders `noValidate`, so `required` or `type="email"` do not block the submit; validation is the consumer's, returning `false`. The pattern calls `preventDefault` before `onSubmit` and never calls `checkValidity`; Base UI blocks the submit first when one of its `Field`s is invalid.
- `keepOpenOnSuccess` calls `form.reset()` and focuses the first enabled `input`, `textarea` or `select`. `reset()` does not touch React-controlled inputs, so controlled fields reset their own state inside `onSubmit`.

Layout:

- The popup paints `background`, not the COSS `popover`, so a card inside keeps the step it has on the page (owner, 2026-12-28; ADR 0035).
- The submit sits outside the panel and points at the form with `form={id}`. Without `children` there is no panel, and an empty form still hosts the submit.
- `stretchBody` replaces the COSS `DialogPanel`, which has no stretch support, with a shell-owned `div[data-slot=dialog-panel][data-stretch]`; the COSS scroll fade does not apply there. The default size then gets `sm:min-h-96` and `large` gets `sm:min-h-136`, so there is height to stretch. Without `stretchBody` every size follows its content, so a short body in a `large` popup leaves no empty band above the footer.
- `bodyWidth="readable"` centers the form in a 672px column, not the panel, so the panel keeps scrolling at the popup's width. It is a prop, not a wrapper of one body, so every body in a `large` popup reuses it. The header's title group takes the same column, so the trail and the form start at one left edge.
- Property values have one place, the body: `RecordDialogBarShell` puts them in a bar over the content, `RecordDialogInlineShell` pins them side by side to the bottom of a stretched body, and `RecordDialogRowShell` pins one row per property there.
- The shells put `headline` first and pin the properties, rows or bar after it; without `headline` the inline and row shells add `pt-3`.
- Without `groups` the row layout still puts its rows in a `RecordGroup` with no title, so a dialog without steps has the same 4px gap between rows (36px from row to row) as one with steps.
- A schema with a headline and no properties still renders `RecordDialogInlineShell`, so the gap under the title is the one a dialog with values has; the inline shell drops its values row when it has no `children`.
- The footer is `sm:items-center` so `footerStart` content lines up with the buttons. Below `sm` the footer stacks in reverse and `footerStart` takes `order-last`, so the create-more switch sits above the submit it changes.
- With `submitOnModEnter` the submit trims its end padding so the key hint sits as far from the button's end as from its top and bottom.
- Below `sm` the popup is full width whatever the size.

Header and labels:

- The ancestor of the trail is outside `DialogTitle`, so the accessible name is the title only, and the trail is not a `nav`.
- `actions` are consumer-owned shortcuts left of the close button, such as opening the full record; navigation stays with the consumer.
- Labels have no defaults; a missing `cancelLabel` means no cancel button. The close button is the exception: without `closeLabel` (`texts.close` in a schema) it keeps the "Close" of `DialogPopup`.
- `submitOnModEnter` is ignored while pending or with `submitDisabled`. The key hint shows `⌘` on Apple platforms and `Ctrl` elsewhere, decided after mount so the server render matches; it is `aria-hidden` and the button carries `aria-keyshortcuts="Meta+Enter Control+Enter"`.

Parts:

- `RecordDialogHeadline` always autofocuses the title, with no prop to turn it off, because the Base UI `Dialog` focuses the first tabbable field on open anyway. `DialogShell` keeps the focused element in state while it renders the opening, before the title mounts, and passes it as `finalFocus`, so focus returns to the opener on close even though the title takes focus first. The title is controlled so the consumer can drive `submitDisabled`; an uncontrolled description is cleared by `form.reset()`.
- `RecordDialogCreateMore` only renders the switch; the consumer passes its state to `keepOpenOnSuccess` and resets its fields after a save.
- `useRecordDraft` writes `latest` inside `update`, so a Mod+Enter submit in the same event as a blur commit reads the committed value. `reset()` puts back the first draft; `reset(next)` puts back `next`, which a block uses to return to the values of the record being edited, recomputed from its props.

Discard and extension:

- `RecordDialogForm` asks before closing only when the schema's texts carry `discardTitle`, `discardConfirm` and `discardCancel` (`defineRecordDialog` refuses one without the others, since labels have no defaults). It compares the draft with the values it opened with; a body in `children` reports its own change through `dirty`. A successful submit closes without asking.
- A consumer adds, changes or removes properties of a block's schema with `extendRecordDialog` and passes the result to the block's `schema` prop, never by editing the installed copy; `change` never changes a property's `kind`, because the value type follows it.
- On a schema with steps, an added property joins `add.group` or, without it, the last step with properties; `add.groups` adds steps before a closing step with no properties, which is kept, because it is the preview a block renders as `children` (the alvará division). A step emptied by `remove` is dropped; `change.groups` replaces every step.
- The title in the header trail and the headline title field truncate with an ellipsis instead of wrapping, so a long name keeps the header on one line.
- A headline title with `kind: 'money'` is the record's amount, not its name: its value goes under its own `id` (`amountCents`), never under `title`, so a block sends the amount where the domain keeps it, in minor units (cents) or `null`; without a placeholder it shows zero in `currency` (`R$ 0,00`); typed text is kept until it parses and is shown in `currency` once the field loses focus, and `min`, `max` and `required` are checked on submit with the money rules of a property, so a transfer reads as its value.

Steps and rules:

- `groups` turns the row body into steps, one group each, with the group label as the heading; `texts.stepCount` ("1 de 2") is the `footerStatus` of `RecordDialog`, at the far start of the footer, so the step stays in view at the same place on every step. Every property sits in exactly one group, so no property can be hidden behind a step nobody reaches, and a grouped schema has no more-properties menu. The submit reads `texts.next` until the last step; `texts.previous` is a ghost button in the footer start. Advancing and saving go through the form's own submit, so Mod+Enter and the settle rules stay the same; a blocked step returns `false`, which keeps the values and refocuses the button. The dialog opens on the first step; new `defaultValues` while it is open, such as the fields a picked contract fills, keep the step.
- `sections` is the other placement: titled groups on one screen, each drawn as a step is, with `children` after them. A schema has `groups` or `sections`, never both.
- `slots` are rows of custom content for what no property kind edits, such as a number checked against a court. The schema places a slot by its id in a group or a section and the `slots` prop brings the node; it holds no value, and without content or `label` it has no row or no label. Try a property kind first.
- `values` writes from the app into the open form: when one changes, its field takes it and the step, the attempt and the other fields stay. `onValuesChange` reports texts as typed, so an app that gives them back never eats a space; `onCreate` gets them trimmed. While `onCreate` is pending the headline and the properties are read-only, because a value typed then would be lost; an app locks the content of its slots and `children`.
- A step advances only when its shown properties have no issue (the property rules plus the consumer's `validate`). The save checks every step again and jumps to the first with an issue, because a value of an earlier step can change after it was left. A `required` issue and a `validate` message show only after an attempt to advance or save, so a fresh step is not already red; a format issue (range, pattern, future) shows while typing.
- The last group may list no properties: that step shows only `children`, for a preview or a review that follows the values of the steps before it, such as a division of an amount. `children` brings its own heading there, since the group heading would repeat it.
- `onCreateOption` gives a `searchable` select the command that creates an option. It returns the value of the new option and the form picks it, because the app only knows the value after it saves; the app adds the option to `options` and reports its own failure.
- A property hidden by `visibleWhen` leaves the values with its empty default, so a choice that hid it never sends a stale value. `children` renders under the last step only, and as a function it gets those same values.
- A finance or any other domain with more than 5 rows on one screen splits them into groups of at most 5; the blocks test that rule next to their schemas.

Scope:

- Every create or edit case is a block (catalog in `packages/blocks/src/AGENTS.md`), so the pattern has no `Usages` page. Editing is a use of the same dialog: `RecordDialogForm` takes the record's values in `defaultValues` and the edit's title and submit label in `texts`, which replaces the schema's.

## Styling

`data-slot="dialog-popup"` stays the COSS one, because COSS selectors depend on it.

| Attribute | Where | Meaning |
| --- | --- | --- |
| `data-pending` | the popup | the handler has not settled |
| `data-size` | the popup | `small`, `default` or `large` |
| `data-stretch` | the body wrapper | `stretchBody` is set |
| `data-body-width` | the form | `fill` or `readable` |
| `aria-busy` | the form | the handler has not settled |
| `data-slot=dialog-actions` | the actions row | only with `actions` |
| `data-slot=dialog-heading` | the title and description group | always |
| `data-slot=dialog-title-trail` | the ancestor and title | only with `titleAncestor` |
| `data-slot=dialog-footer-status` | the `footerStatus` wrapper, pushed to the start of the footer | only with `footerStatus` |
| `data-slot=dialog-footer-start` | the `footerStart` wrapper | only with `footerStart` |
| `data-slot=dialog-error` | the error line | only with `errorMessage` |

Part slots: `record-dialog-form`, `record-dialog-cancel`, `record-dialog-submit`, `record-dialog-submit-hint` (the key hint inside the submit), `record-dialog-headline`, `record-dialog-create-more`, `record-dialog-inline-shell`, `record-dialog-row-shell`, `record-dialog-bar-shell`.

COSS overrides:

- `DialogPopup` in `components/dialog-shell.tsx`: `bg-background` over `bg-popover` (Invariants, Layout).
- `DialogTitle` in `components/dialog-shell.tsx`: `text-foreground`, so the title matches the muted ancestor in size and keeps the theme's text token.
- The title `Input` and description `Textarea` of `RecordDialogHeadline` (the textarea classes live in `lib/variants.ts`): `placeholder:text-muted-foreground/60`, back to `muted-foreground` on focus. The fields are `unstyled`, so the placeholder is the only sign of an empty field and recedes until focus.
- The key hint `Kbd` in `record-dialog.tsx`: `bg-primary-foreground/16 text-primary-foreground`, because the COSS `Kbd` pair is meant for `background` and `muted` and measured 2.69:1 (light) and 3.00:1 (dark) on the `primary` submit. Ratios in `docs/accessibility.md`, Registros de contraste (`RecordDialog`).

## Record dialog blocks

How a block builds on `RecordDialogForm` (schema first, generic kinds, badges, stories without `play`) is in `packages/blocks/src/AGENTS.md`, Guardrails.

## Verify

```bash
bun run test:scope record-dialog
bun fmt --check packages/patterns/src/record-dialog && bun lint --no-script packages/patterns/src/record-dialog
bun run typecheck && bun run lint && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/record-dialog
cd apps/storybook && bunx vitest run --project=storybook-dark src/patterns/record-dialog
```

Run both theme projects, one at a time: contrast differs per theme, and the key hint failed only in `storybook-dark`. The bun tests cover the schema, the settling rules, the names and what each prop renders; `Behaviors` holds what needs a real browser (focus, keys, menus), `Measures` the positions and widths, and every story runs axe with `test: 'error'`. A change to a file a block imports by path also needs the stories of those blocks (`packages/blocks/src/AGENTS.md`, Dependents).

## Pointers

- When to use it, and in which layer: `docs/RECORDS.md`.
- Public API: `index.ts` and the `record-dialog` entry of `docs/architecture/public-api-exports.json`; props and defaults are in `core.ts`.
- Stories: every group renders `RecordDialogForm` from a `defineRecordDialog` schema; `States` and part of `Measures` compose `RecordDialog` by hand.
- Accessibility: `docs/accessibility.md`, Registros de contraste (`RecordDialog`).
