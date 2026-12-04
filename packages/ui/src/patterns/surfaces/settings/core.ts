import type { ReactNode } from 'react'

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
  endSlot?: ReactNode
  /** A leading icon, sized to 16px when it is a direct `svg`; the cell renders only when passed. */
  startSlot?: ReactNode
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
