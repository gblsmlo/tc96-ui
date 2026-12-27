import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import type {
  AnySettingsSchema,
  SettingsChangeDetails,
  SettingsFieldIdOf,
  SettingsIconName,
  SettingsSlotIdOf,
  SettingsValue,
} from './lib/settings-schema'

export type {
  AnySettingsSchema,
  SettingsChangeDetails,
  SettingsControl,
  SettingsDefinition,
  SettingsField,
  SettingsFieldIdOf,
  SettingsFieldValue,
  SettingsIconName,
  SettingsInputField,
  SettingsSchema,
  SettingsSchemaOption,
  SettingsSelectField,
  SettingsSlotField,
  SettingsSlotIdOf,
  SettingsSwitchField,
  SettingsValue,
  SettingsValueField,
} from './lib/settings-schema'
export {
  defaultSettingsValue,
  defineSettings,
  restoreSettingsValue,
} from './lib/settings-schema'

export type SettingsIconMap = Readonly<Record<SettingsIconName, PhosphorIcon>>

export interface SettingsFieldsProps<S extends AnySettingsSchema> {
  className?: string
  /** `true` disables every field; a list, the fields it names. */
  disabled?: boolean | readonly SettingsFieldIdOf<S>[]
  /** The refusal of a field, by field id: it takes the place of the description, is announced and marks the control invalid. The input keeps the refused text. */
  errors?: { readonly [Id in SettingsFieldIdOf<S>]?: ReactNode }
  /** Initial value when the component keeps its own; defaults to the schema defaults. */
  defaultValue?: SettingsValue<S>
  /** Phosphor icons by the names the schema uses, taking precedence over the vocabulary's `propertyIcons`; an unknown name renders no icon. */
  icons?: SettingsIconMap
  /** Called only when a field's value differs from the current one, or when a refused field goes back to it: a switch or a select at once, an input on blur or Enter (Escape restores it). */
  onValueChange?: (
    next: SettingsValue<S>,
    details: SettingsChangeDetails<S>,
  ) => void
  /** The rows as data: each field's title, description, icon name and control, and the defaults. */
  schema: S
  /** Content of each `slot` field, by field id, rendered in the field's place with no row around it; a slot with no content renders nothing. */
  slots?: { readonly [Id in SettingsSlotIdOf<S>]?: ReactNode }
  /** Makes the fields controlled. */
  value?: SettingsValue<S>
}

export interface SettingsSectionProps {
  /** The rows, or groups of rows, drawn inside the card. */
  children?: ReactNode
  /** Classes added to the root after its base classes. */
  className?: string
  /** A `SettingsSectionHeader` drawn above the card; it must hold a `SettingsSectionTitle`. Without it the section is a plain card. */
  header?: ReactNode
}

export interface SettingsSectionHeaderProps {
  /** The add action of the section, rendered at the right and outside the card; the cell renders only when passed. */
  actions?: ReactNode
  /** A `SettingsSectionTitle` and an optional `SettingsSectionDescription`. */
  children?: ReactNode
  /** Classes added to the header row after its base classes. */
  className?: string
}

export interface SettingsSectionTitleProps {
  /** The title text. */
  children?: ReactNode
  /** Classes added to the heading. */
  className?: string
  /** The rank of the heading: `2` names a section, `3` names a group under a section title, smaller and muted. Defaults to `2`. */
  level?: 2 | 3
}

export interface SettingsSectionDescriptionProps {
  /** The description text. */
  children?: ReactNode
  /** Classes added to the paragraph. */
  className?: string
}

export interface SettingsRowProps {
  /** Classes added to the row after its base classes. */
  className?: string
  /** Muted text under the title; the line renders only when passed. */
  description?: ReactNode
  /** The control or value at the end of the row, such as a switch, a select or read-only text; the cell renders only when passed. */
  trailing?: ReactNode
  /** An icon, sized to 16px when it is a direct `svg`, or an `IconFrame`, which keeps its own size; the cell renders only when passed. */
  leading?: ReactNode
  /** The row title. */
  title: ReactNode
}

export interface SettingsCollapsedProps {
  /** Content at the end of the header, such as a count, a badge and a row menu, spaced like the end cell of a `SettingsRow`; it stays visible while the group is closed and does not toggle it. */
  actions?: ReactNode
  /** The content shown while the group is open. Without it the header has no chevron and does not toggle, so an item with no subitems keeps the look of its siblings. */
  children?: ReactNode
  /** Classes added to the root after its base classes. */
  className?: string
  /** Whether the content holds subitems of the titled item, such as subcategories under a category: the rows then line up under the title and the actions instead of the header edges. */
  nested?: boolean
  /** Whether an uncontrolled group starts open. */
  defaultOpen?: boolean
  /** Called with the next open state when the user toggles the group. */
  onOpenChange?: (open: boolean) => void
  /** Controlled open state. */
  open?: boolean
  /** The title that names the group and labels its trigger. */
  title: ReactNode
}
