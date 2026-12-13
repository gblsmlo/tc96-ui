import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import type { PersonPropertyOption } from '../../properties/display/person/person-property'
import type { RecordGroupFilterProps } from '../../record-group/core'
import type { ChecklistDensity, ChecklistVariant } from '../lib/variants'

export type { ChecklistDensity, ChecklistVariant } from '../lib/variants'

/** One item of a checklist. */
export interface ChecklistItem {
  /** Author id; `undefined` hides the property and `null` shows it empty. */
  authorId?: string | null
  /** Whether the item is done. */
  completed: boolean
  /** ISO due date; `undefined` hides the property and `null` shows it empty. */
  dueDate?: string | null
  /** Stable id of the item. */
  id: string
  /** Text of the item. */
  title: string
}

/** Props of `Checklist`. */
export interface ChecklistProps
  extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** Content placed in the group header, before the filter and the add button. Shown by `trigger` and `complete`. */
  actions?: ReactNode
  /** Text of the trigger button and label of the `+` action. */
  addLabel?: string
  /** Accessible name of the checklist, also used as the group title when `title` is empty. */
  ariaLabel: string
  /** People an item author can be picked from. */
  authorOptions?: readonly PersonPropertyOption[]
  /** Disables the draft row while the consumer persists a new item. */
  creating?: boolean
  /** Row height and checkbox hit area. */
  density?: ChecklistDensity
  /** Content after the list, such as an error message. */
  feedback?: ReactNode
  /** Filter rendered in the group header beside the add button. It filters nothing: the consumer filters `items`. */
  filter?: RecordGroupFilterProps
  /** Items to show, in display order. */
  items: readonly ChecklistItem[]
  /** Renders the `+` action in the group header of `trigger` and `complete`; the draft row still creates items when it is `false`. Defaults to `true`. */
  showAddAction?: boolean
  /** Locale of due-date labels. */
  locale?: string
  /** Placeholder of the draft row. Defaults to `Adicionar uma nova etapa`. */
  newItemPlaceholder?: string
  /** Controlled text of the draft row. */
  newItemTitle: string
  /** Called with the trimmed title when the draft is submitted; `completed` is true when the draft checkbox was checked. */
  onCreate: (title: string, completed: boolean) => void
  /** Turns every title into a button that opens the item. */
  onItemClick?: (item: ChecklistItem) => void
  /** Called when an author is picked; without it the author is read-only. */
  onItemAuthorChange?: (id: string, authorId: string) => void
  /** Called when a checkbox is toggled. */
  onItemCompletionChange: (id: string, completed: boolean) => void
  /** Adds a delete button to every row. */
  onItemDelete?: (id: string) => void
  /** Called when a due date is picked or cleared; without it the due date is read-only. */
  onItemDueDateChange?: (id: string, dueDate: string | null) => void
  /** Called with the item id and the target index after a drag or an Alt+Arrow move. */
  onItemMove: (id: string, targetIndex: number) => void
  /** Called with a non-empty title when a rename is committed. */
  onItemRename: (id: string, title: string) => void
  /** Called as the draft text changes. */
  onNewItemTitleChange: (title: string) => void
  /** Disables checkboxes and removes the draft row and drag handles. */
  readOnly?: boolean
  /** Title shown in the header with the progress count. Without it there is no header. */
  title?: ReactNode
  /** Time zone used to compare due dates with today. */
  timeZone?: string
  /** `card` frames the list, `plain` leaves the frame to a parent, `trigger` shows only an add button until there are items and `complete` renders the list in a collapsible `RecordGroup` with a count. */
  variant?: ChecklistVariant
}
