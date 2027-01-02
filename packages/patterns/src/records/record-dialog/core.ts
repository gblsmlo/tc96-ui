import type { FormEvent, ReactNode } from 'react'
import type {
  RecordPropertyDisplayLabels,
  RecordPropertyIconMap,
} from '../../properties/composition/record-property-value/record-property-value'
import type { PersonPropertyOption } from '../../properties/display/person/person-property'
import type {
  RecordPropertyIdOf,
  RecordPropertyRuntimeIdOf,
} from '../../properties/lib/record-properties-schema'
import type { PropertyVariant } from '../../properties/shared/property-surface'
import type {
  RecordDialogDefinition,
  RecordDialogSlotIdOf,
  RecordDialogTexts,
  RecordDialogValue,
} from './lib/record-dialog-schema'

export type RecordDialogSettlement = boolean | Promise<boolean>

export type RecordDialogSize = 'small' | 'default' | 'large'

export type RecordDialogBodyWidth = 'fill' | 'readable'

export interface RecordDialogProps {
  /** Renders consumer shortcuts at the top end of the popup, left of the close button. */
  actions?: ReactNode
  /** Sets the width of the form: the whole panel, or a centered 672px column, which shows at `"large"` size. */
  bodyWidth?: RecordDialogBodyWidth
  /** Sets the text of a ghost cancel button before the submit; without it there is no cancel button. */
  cancelLabel?: string
  /** Sets the accessible name of the close button; without it the name is "Close". */
  closeLabel?: string
  /** Sets the fields inside the form; without it no panel renders. */
  children?: ReactNode
  /** Adds classes to the popup. */
  className?: string
  /** Sets the text under the title, which describes the dialog. */
  description?: ReactNode
  /** Renders an alert above the footer. */
  errorMessage?: ReactNode
  /** Renders content before the footer buttons, such as `RecordDialogCreateMore`. */
  footerStart?: ReactNode
  /** Renders muted text at the start of the footer, away from the buttons, such as the current step of a multi-step form. */
  footerStatus?: ReactNode
  /** When true, an accepted save resets the form and focuses its first field instead of closing. */
  keepOpenOnSuccess?: boolean
  /** Called with `false` when the dialog asks to close, an accepted save included unless `keepOpenOnSuccess`. */
  onOpenChange: (open: boolean) => void
  /** Called on submit, after `preventDefault`; `true` accepts the save, `false`, a rejection or a throw keeps the dialog open. */
  onSubmit: (event: FormEvent<HTMLFormElement>) => RecordDialogSettlement
  /** Controls whether the dialog is open. */
  open: boolean
  /** Controls the width of the popup: 448px, 672px or 896px, with a 544px minimum height for `"large"`. */
  size?: RecordDialogSize
  /** When true, the panel and the form become a flex column that fills the popup. */
  stretchBody?: boolean
  /** When true, disables the submit button and Mod+Enter. */
  submitDisabled?: boolean
  /** When true, the default, Cmd+Enter or Ctrl+Enter inside the form submits it, and the submit button shows the key hint. */
  submitOnModEnter?: boolean
  /** Sets the text of the submit button. */
  submitLabel: string
  /** Sets the text of the submit button while the save has not settled. */
  submittingLabel?: string
  /** Sets the title, which names the dialog. */
  title: ReactNode
  /** Sets a muted ancestor before a chevron, as `ancestor › title`, or a trail of them; without it only the title shows. */
  titleAncestor?: string | readonly string[]
}

export interface RecordDialogHeadlineProps {
  /** Sets the value of the description, which makes it controlled. */
  description?: string
  /** Sets the hidden label of the description field, whose `name` is `description`; without it there is no description field. */
  descriptionLabel?: string
  /** When true, the description starts at 88px in place of one line. */
  descriptionMinHeight?: boolean
  /** Sets the placeholder of the description. */
  descriptionPlaceholder?: string
  /** Called on every change of the description. */
  onDescriptionChange?: (description: string) => void
  /** Called when the title field loses focus, such as to format an amount the user typed. */
  onTitleBlur?: () => void
  /** Called on every change of the title. */
  onTitleChange: (title: string) => void
  /** When true, the title and the description show their text and take no change. */
  readOnly?: boolean
  /** Sets the value of the title field. */
  title: string
  /** Sets the hidden label of the title field, whose `name` is `title`. */
  titleLabel: string
  /** Sets the on-screen keyboard of the title field; `decimal` for an amount. */
  titleInputMode?: 'decimal' | 'text'
  /** Sets the placeholder of the title field. */
  titlePlaceholder?: string
}

export interface RecordDialogInlineShellProps {
  /** The values, side by side at the foot of the body. */
  children?: ReactNode
  /** Rendered first, usually a `RecordDialogHeadline`; without it the shell adds top padding. */
  headline?: ReactNode
}

export interface RecordDialogRowShellProps {
  /** The `RecordGroupRow`s, at the foot of the body. */
  children?: ReactNode
  /** Rendered first, usually a `RecordDialogHeadline`; without it the shell adds top padding. */
  headline?: ReactNode
}

export interface RecordDialogBarShellProps {
  /** The values, in a bar under the headline. */
  bar?: ReactNode
  /** The body under the bar, which grows to fill the popup. */
  children?: ReactNode
  /** Rendered first, usually a `RecordDialogHeadline`. */
  headline?: ReactNode
}

export interface RecordDialogCreateMoreProps {
  /** Controls whether the switch is on. */
  checked: boolean
  /** When true, disables the switch. */
  disabled?: boolean
  /** Sets the label, which names the switch. */
  label: string
  /** Called when the switch or its label is clicked, with the new state. */
  onCheckedChange: (checked: boolean) => void
}

export type RecordDialogFormLayout = 'inline' | 'row' | 'bar'

export interface RecordDialogFormProps<
  S extends RecordDialogDefinition = RecordDialogDefinition,
> {
  /** Renders consumer shortcuts at the top end of the popup, such as an open-as-page button. */
  actions?: ReactNode
  /** Sets the width of the form: the whole panel, or a centered 672px column, which shows at `"large"` size. */
  bodyWidth?: RecordDialogBodyWidth
  /** Sets content the schema does not describe, such as a rich text brief or a rename input: under the property bar in `bar`, under the headline otherwise (in `inline`, above the values, which sit at the foot of the body), and the whole body when the schema has neither headline nor properties. With `groups` it renders under the last step only. A function receives the current values, for content that follows them, such as a preview. Its own values stay with the consumer. */
  children?: ReactNode | ((values: RecordDialogValue<S>) => ReactNode)
  /** Adds classes to the popup. */
  className?: string
  /** Sets the values the form starts with, and returns to after a create with create-more on. */
  defaultValues?: Partial<RecordDialogValue<S>>
  /** Sets the properties shown when the dialog first opens, in this order; without it, the schema's `defaults`. Ids the schema lacks are skipped. */
  defaultVisible?: readonly string[]
  /** Marks `children` as changed, so closing asks for the discard confirmation of `texts.discardTitle` even when the schema values are untouched. */
  dirty?: boolean
  /** Sets the texts of the displays, by display. */
  displayLabels?: RecordPropertyDisplayLabels
  /** Adds icons for option icon names the vocabulary's `propertyIcons` lacks. */
  icons?: RecordPropertyIconMap
  /** Sets the body: `inline` puts the values side by side under the headline, `row` gives each property a labeled row, `bar` puts the values in a bar between the headline and `children`. The property icon sits inside the value, never beside the label. Defaults to `inline`. */
  layout?: RecordDialogFormLayout
  /** Renders content over the headline, such as why an import found nothing. */
  notice?: ReactNode
  /** Sets the start of the footer, before the previous button and the create-more switch, such as a button that goes back to the screen that opened the form. */
  footerStart?: ReactNode
  /** BCP 47 locale of the dates. */
  locale?: string
  /** Called with the values when the user submits a valid title; a rejection shows its message in the dialog and keeps the values. */
  onCreate: (values: RecordDialogValue<S>) => void | Promise<void>
  /** Adds a command under the list of a `searchable` select, by property id. It receives the searched text, trimmed, and returns the value of the new option, which the form then picks; `null` picks nothing. The app adds the option to `options`. */
  onCreateOption?: Readonly<
    Partial<
      Record<
        RecordPropertyRuntimeIdOf<S>,
        (search: string) => string | null | Promise<string | null>
      >
    >
  >
  /** Called with `false` when the dialog asks to close. */
  onOpenChange: (open: boolean) => void
  /** Called with all the current values after each change by the user, on any step, such as to load what the picked contract needs. The texts are as typed; `onCreate` gets them trimmed. New `defaultValues` or `values` do not call it. */
  onValuesChange?: (values: RecordDialogValue<S>) => void
  /** Called with the shown property ids when the user adds or removes one, so the app can store the choice. */
  onVisibleChange?: (visible: readonly RecordPropertyIdOf<S>[]) => void
  /** Controls whether the dialog is open. */
  open: boolean
  /** Sets the options that come from the server, by property id; they win over the options of the schema. */
  options?: Readonly<
    Partial<
      Record<RecordPropertyRuntimeIdOf<S>, readonly PersonPropertyOption[]>
    >
  >
  /** Sets the schema written with `defineRecordDialog`. */
  schema: S
  /** Sets the content of each slot of the schema, by slot id; a slot without content does not show. */
  slots?: Readonly<Partial<Record<RecordDialogSlotIdOf<S>, ReactNode>>>
  /** Controls the width of the popup: 448px, 672px or 896px, with a 544px minimum height for `"large"`. */
  size?: RecordDialogSize
  /** Disables the submit from the current values, for a rule the schema cannot describe, such as an amount that is not fully divided yet. */
  submitDisabled?: (values: RecordDialogValue<S>) => boolean
  /** When false, Cmd+Enter or Ctrl+Enter no longer submits and the submit button drops the key hint. */
  submitOnModEnter?: boolean
  /** Sets the IANA time zone of the dates. */
  timeZone?: string
  /** Replaces texts of the schema from runtime data, such as the title and submit label of an edit, or the name of the record as the title; the rest stay the schema's. */
  texts?: Partial<RecordDialogTexts>
  /** The calendar day (`2026-06-19`) that a `notAfterToday` date property stops at, and that its issue compares with. */
  today?: string
  /** Rules across properties, such as two accounts that must differ: a message by property id. A step with a message on one of its shown properties neither advances nor submits, and the message shows under that property. */
  validate?: (
    values: RecordDialogValue<S>,
  ) => Readonly<Partial<Record<RecordPropertyIdOf<S>, string>>> | null
  /** Sets a muted ancestor before the title, as `ancestor › title`, or a trail of them. */
  titleAncestor?: string | readonly string[]
  /** Sets values from the app while the dialog is open, such as what a lookup found: each time one changes, its field takes it and the rest of the form stays. Give back what `onValuesChange` reports to control the whole form. */
  values?: Partial<RecordDialogValue<S>>
  /** Sets the look of the property values; without it, the schema's `variant`, else `badge`. */
  variant?: PropertyVariant
}

export {
  extendRecordDialog,
  type RecordDialogExtended,
  type RecordDialogExtension,
  type RecordDialogPropertyPatch,
} from './lib/extend-record-dialog'
export {
  defineRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogGroup,
  type RecordDialogHeadlineFields,
  type RecordDialogHeadlineValue,
  type RecordDialogMoneyTitleField,
  type RecordDialogProperty,
  type RecordDialogSchema,
  type RecordDialogSlot,
  type RecordDialogSlotIdOf,
  type RecordDialogTextField,
  type RecordDialogTexts,
  type RecordDialogTitleField,
  type RecordDialogValue,
} from './lib/record-dialog-schema'
