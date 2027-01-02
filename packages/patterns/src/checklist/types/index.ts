import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import type { PersonPropertyOption } from '../../properties/display/person/person-property'
import type {
  RecordGroupFilterProps,
  RecordGroupProps,
} from '../../records/record-group/core'
import type { ChecklistLabels } from '../lib/labels'
import type { ChecklistDensity, ChecklistVariant } from '../lib/variants'

export type { ChecklistLabels } from '../lib/labels'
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

/** Props shared by `Checklist` and `ChecklistGroup`. */
export interface ChecklistBaseProps {
  /** Accessible name of the checklist; `ChecklistGroup` also shows it as the group title when `title` is empty. */
  ariaLabel: string
  /** People an item author can be picked from. */
  authorOptions?: readonly PersonPropertyOption[]
  /** Disables the draft row while the consumer persists a new item. */
  creating?: boolean
  /** Row height and checkbox hit area. */
  density?: ChecklistDensity
  /** Content after the list, such as an error message. */
  feedback?: ReactNode
  /** Items to show, in display order. */
  items: readonly ChecklistItem[]
  /** Texts of the checklist. Each one is by default in the language of the `LocaleProvider`, or in English. */
  labels?: Partial<ChecklistLabels>
  /** Locale of due-date labels. */
  locale?: string
  /** Placeholder of the draft row. Defaults to `labels.draftPlaceholder`. */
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
  /** Title shown with the progress count. Without it `Checklist` renders no header and `ChecklistGroup` takes `ariaLabel` as the group title. */
  title?: ReactNode
  /** Time zone used to compare due dates with today. */
  timeZone?: string
}

/** Props of `Checklist`. */
export interface ChecklistProps
  extends
    ChecklistBaseProps,
    Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  /** `card` frames the list and `plain` leaves the frame to a parent. */
  variant?: ChecklistVariant
}

/** Props of `ChecklistGroup`. */
export interface ChecklistGroupProps
  extends ChecklistBaseProps, Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Content placed in the group header, before the filter and the add button. */
  actions?: ReactNode
  /** Text of the add button of `emptyState="add-button"` and label of the `+` action. */
  addLabel?: string
  /** Places the chevron of the group header after the title and the count (`"end"`, the default) or before the title (`"start"`), as in `RecordGroup`. */
  chevron?: RecordGroupProps['chevron']
  /** What an empty list shows: `draft` renders the group with its draft row; `add-button` shows only an add button, which opens the group with the draft focused, until there are items or the filter narrows them. */
  emptyState?: 'draft' | 'add-button'
  /** Filter rendered in the group header beside the add button. It filters nothing: the consumer filters `items`. */
  filter?: RecordGroupFilterProps
  /** Renders the `+` action in the group header; the draft row still creates items when it is `false`. Defaults to `true`. */
  showAddAction?: boolean
}
