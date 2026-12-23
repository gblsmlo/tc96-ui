import type { DayPickerLocale } from '@daypicker/react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import type { PersonPropertyOption } from '../properties/display/person/person-option-content'
import type { PropertyIcon } from '../properties/shared/property-catalog'
import type {
  RecordGroupDisplayLabels,
  RecordGroupVariant,
  RecordGroupViewLabels,
  RecordGroupViewProps,
} from '../record-group/core'
import type {
  RecordGroupDefinition,
  RecordGroupIconName,
} from '../record-group/lib/record-group-schema'
import type {
  RecordPreviewDefinition,
  RecordPreviewGroupIdOf,
  RecordPreviewGroupOf,
  RecordPreviewSlotIdOf,
  RecordPreviewTabIdOf,
  RecordPreviewValue,
} from './lib/record-preview-schema'

/** Lookup state of the record: `"loading"` is only handled by `RecordPreviewFrame`. */
export type RecordPreviewStatus = 'error' | 'loading' | 'not-found' | 'ready'

export interface RecordPreviewStatusLabels {
  /** Sets the text under the error title. */
  errorDescription?: string
  /** Sets the title of the error state. */
  errorTitle: string
  /** Names the loading state of `RecordPreviewFrame`. */
  loading: string
  /** Sets the text under the not found title. */
  notFoundDescription?: string
  /** Sets the title of the not found state. */
  notFoundTitle: string
  /** Sets the text of the retry button. */
  retry: string
}

export interface RecordPreviewExpand {
  /** Names the open button and fills its tooltip. */
  label: string
  /** Called when the open button is pressed. */
  onClick: () => void
}

export interface RecordPreviewMoreAction {
  /** Keeps the action in the menu without calling `onAction`. */
  disabled?: boolean
  /** Identifies the action in `onAction`. */
  id: string
  /** Sets the text of the menu row. */
  label: string
  /** Shows the row as destructive. */
  variant?: 'destructive'
}

export interface RecordPreviewMore {
  /** Lists the menu rows; with none the menu does not render. */
  actions: readonly RecordPreviewMoreAction[]
  /** Names the more button. */
  label: string
  /** Called with the `id` of the chosen action. */
  onAction: (actionId: string) => void
}

interface RecordPreviewBaseProps {
  /** Sets the content of the panel, which scrolls between the header and the footer. */
  children?: ReactNode
  /** Adds classes to the popup. */
  className?: string
  /** Sets the accessible name of the close button, which always renders. */
  closeLabel: string
  /** Sets the text under the title, which describes the sheet. */
  description?: ReactNode
  /** Renders the open button before the close button; without it no open button renders. */
  expand?: RecordPreviewExpand
  /** Returns the element that takes focus when the sheet closes; a `null` return keeps the Base UI default. Use it when the trigger unmounts while the sheet is open. */
  finalFocus?: () => HTMLElement | null
  /** Renders content in a footer below the scrolling panel, for actions that stay in view. */
  footer?: ReactNode
  /** Renders the more menu, the first header action; without actions no menu renders. */
  more?: RecordPreviewMore
  /** Called with `false` when Escape, an outside press or the close button asks to close. */
  onOpenChange: (open: boolean) => void
  /** Called by the retry button of the error state; without it the error state has no retry button. */
  onRetry?: () => void
  /** Controls whether the sheet is open. */
  open: boolean
  /** Sets the title, which names the dialog and wraps instead of truncating. */
  title: ReactNode
}

export type RecordPreviewProps = RecordPreviewBaseProps &
  (
    | {
        /** Sets the lookup state; anything but `"ready"` replaces the content with the state and hides more, open and the footer. */
        status?: 'ready'
        /** Sets the copy of the error and not found states; required when `status` is not `"ready"`. */
        statusLabels?: Omit<RecordPreviewStatusLabels, 'loading'>
      }
    | {
        /** Sets the lookup state; anything but `"ready"` replaces the content with the state and hides more, open and the footer. */
        status: 'error' | 'not-found'
        /** Sets the copy of the error and not found states; required when `status` is not `"ready"`. */
        statusLabels: Omit<RecordPreviewStatusLabels, 'loading'>
      }
  )

export interface RecordPreviewBodyProps {
  /** Sets the groups to stack, in a column with a 16px gap. */
  children?: ReactNode
  /** Adds classes after the column classes. */
  className?: string
}

interface RecordPreviewFrameBaseProps {
  /** Sets the content of the panel, which scrolls between the header and the footer. */
  children?: ReactNode
  /** Adds classes to the popup. */
  className?: string
  /** Sets the accessible name of the close button, which always renders. */
  closeLabel: string
  /** Sets the text under the title, which describes the sheet. */
  description?: ReactNode
  /** Renders the open button before the close button; without it no open button renders. */
  expand?: RecordPreviewExpand
  /** Sets the title when `title` is not passed, as while the record is not found. */
  fallbackTitle?: ReactNode
  /** Returns the element that takes focus when the sheet closes; a `null` return keeps the Base UI default. Use it when the trigger unmounts while the sheet is open. */
  finalFocus?: () => HTMLElement | null
  /** Renders content in a footer below the scrolling panel, for actions that stay in view. */
  footer?: ReactNode
  /** Renders the more menu, the first header action; without actions no menu renders. */
  more?: RecordPreviewMore
  /** Called with `false` when Escape, an outside press or the close button asks to close. */
  onOpenChange: (open: boolean) => void
  /** Called by the retry button of the error state; without it the error state has no retry button. */
  onRetry?: () => void
  /** Controls whether the sheet is open. */
  open: boolean
  /** Sets the title of the record; `fallbackTitle` is used without it. */
  title?: ReactNode
}

export type RecordPreviewFrameProps = RecordPreviewFrameBaseProps &
  (
    | {
        /** When false with `status` `"ready"`, the frame shows the not found state. */
        hasRecord?: true
        /** Sets the lookup state; anything but `"ready"` replaces the content with the state and hides more, open and the footer. */
        status?: 'ready'
        /** Sets the copy of the error and not found states; required when `status` is not `"ready"`. */
        statusLabels?: RecordPreviewStatusLabels
      }
    | {
        /** When false with `status` `"ready"`, the frame shows the not found state. */
        hasRecord: boolean
        /** Sets the lookup state; anything but `"ready"` replaces the content with the state and hides more, open and the footer. */
        status: RecordPreviewStatus
        /** Sets the copy of the error and not found states; required when `status` is not `"ready"`. */
        statusLabels: RecordPreviewStatusLabels
      }
  )

export interface RecordPreviewCoverProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'children'
> {
  /** Sets the text alternative of the image. */
  alt: string
  /** Renders in a fixed 112px box when there is no `src`. */
  fallback: ReactNode
  /** Sets the image, shown in a 16:9 box; without it the `fallback` shows. */
  src?: string | null
}

export interface RecordPreviewDecisionsProps extends Omit<
  ComponentPropsWithoutRef<'fieldset'>,
  'aria-label'
> {
  /** Names the group of decisions. */
  label: string
}

export interface RecordPreviewRegisterField {
  /** Sets the label of the row. */
  label: string
  /** Sets the read-only value. */
  value: string
}

export interface RecordPreviewRegisterAuthor {
  /** Sets the label of the author row. */
  label: string
  /** Lists the people the author can be. */
  options: readonly PersonPropertyOption[]
  /** Sets the text shown without an author. */
  placeholder: string
  /** Sets the id of the author, or `null` without one. */
  value: string | null
}

export interface RecordPreviewRegisterProps {
  /** Renders the author row, last. */
  author?: RecordPreviewRegisterAuthor
  /** When false, the group stays open with no trigger. */
  collapsible?: boolean
  /** Names the button that copies the ID. */
  copyLabel: string
  /** Renders the created row, after the ID. */
  createdAt?: RecordPreviewRegisterField
  /** Sets whether the group starts open. */
  defaultOpen?: boolean
  /** Sets the ID row, always first. */
  id: RecordPreviewRegisterField
  /** Sets the locale of the timestamps, `pt-BR` or `en`. */
  locale: string
  /** Sets the time zone of the timestamps; without it they show in the viewer's zone. */
  timeZone?: string
  /** Sets the title of the group. */
  title: ReactNode
  /** Renders the updated row, after the created one. */
  updatedAt?: RecordPreviewRegisterField
}

export interface RecordPreviewViewLabels {
  /** Names the close button. */
  close: string
  /** Sets the text under the error title. */
  errorDescription?: string
  /** Sets the title of the error state. */
  errorTitle: string
  /** Names the open button and fills its tooltip. */
  expand: string
  /** Sets the title while the record has none, as while it loads or is not found. */
  fallbackTitle: string
  /** Names the status announced while the record loads. */
  loading: string
  /** Names the more button. */
  more: string
  /** Sets the text under the not found title. */
  notFoundDescription?: string
  /** Sets the title of the not found state. */
  notFoundTitle: string
  /** Sets the text of the retry button. */
  retry: string
  /** Names the list of tabs of a `tabs` schema. */
  tabs: string
}

export type RecordPreviewGroupProps<
  G extends RecordGroupDefinition = RecordGroupDefinition,
> = Pick<
  RecordGroupViewProps<G>,
  | 'actionsAlign'
  | 'count'
  | 'error'
  | 'filterValues'
  | 'onAdd'
  | 'onFilterValuesChange'
  | 'onItemAction'
  | 'onItemOpen'
  | 'onOpenChange'
  | 'onSortChange'
  | 'onViewAll'
  | 'open'
  | 'options'
  | 'sortValue'
>

export type RecordPreviewGroupsProps<S> = {
  readonly [Id in RecordPreviewGroupIdOf<S>]?: RecordPreviewGroupOf<
    S,
    Id
  > extends infer G extends RecordGroupDefinition
    ? RecordPreviewGroupProps<G>
    : never
}

export interface RecordPreviewViewProps<
  S extends RecordPreviewDefinition = RecordPreviewDefinition,
> {
  /** DayPicker locale of the calendars of the groups, such as `ptBR` from `@daypicker/react/locale`; follows `locale` by default. */
  calendarLocale?: DayPickerLocale
  /** Adds classes to the popup. */
  className?: string
  /** Sets the tab that starts active when `tab` is not passed; the first tab by default. */
  defaultTab?: RecordPreviewTabIdOf<S>
  /** Sets the text under the title, which describes the sheet. */
  description?: ReactNode
  /** Texts of the property displays of the `fields` groups, by display. */
  displayLabels?: RecordGroupDisplayLabels
  /** Returns the element that takes focus when the sheet closes; a `null` return keeps the Base UI default. */
  finalFocus?: () => HTMLElement | null
  /** Renders content in a footer below the scrolling panel; hidden unless the record is ready. */
  footer?: ReactNode
  /** Overrides the texts of every group; the schema `labels` of a group still win. */
  groupLabels?: Partial<RecordGroupViewLabels>
  /** Handlers, options and state of one group, by section id. A header action or item action renders only with its handler here. */
  groups?: RecordPreviewGroupsProps<S>
  /** Adds names to the icon names the vocabulary resolves, for every group. */
  icons?: Readonly<Record<RecordGroupIconName, PropertyIcon>>
  /** Overrides the default English texts; the schema's `labels` win over this prop. */
  labels?: Partial<RecordPreviewViewLabels>
  /** BCP 47 locale of the dates. */
  locale?: string
  /** Lists the rows of the more menu; with none the menu does not render. */
  moreActions?: readonly RecordPreviewMoreAction[]
  /** Called with the `id` of the chosen more action. */
  onMoreAction?: (actionId: string) => void
  /** Called by the open button, which renders only with it. */
  onExpand?: () => void
  /** Called with `false` when Escape, an outside press or the close button asks to close. */
  onOpenChange: (open: boolean) => void
  /** Called by the retry button of the error state; without it the error state has no retry button. */
  onRetry?: () => void
  /** Called with the next active tab. */
  onTabChange?: (tab: RecordPreviewTabIdOf<S>) => void
  /** Called with the whole value, the changed group replaced, and the ids of the group and the field; without it every field is read-only. */
  onValueChange?: (
    next: RecordPreviewValue<S>,
    details: {
      readonly field: string
      readonly group: RecordPreviewGroupIdOf<S>
    },
  ) => void
  /** Controls whether the sheet is open. */
  open: boolean
  /** The preview to render, built with `defineRecordPreview`. */
  schema: S
  /** Renders the content of each `slot` section, by section id; a slot without content renders nothing. */
  slots?: Readonly<Partial<Record<RecordPreviewSlotIdOf<S>, ReactNode>>>
  /** Sets the lookup state: `"loading"` keeps the group labels and swaps every value for a skeleton; `"error"` and `"not-found"` replace the content. Defaults to `"ready"`. */
  status?: RecordPreviewStatus
  /** Controls the active tab of a `tabs` schema. */
  tab?: RecordPreviewTabIdOf<S>
  /** IANA time zone of the dates; the viewer's zone by default. */
  timeZone?: string
  /** Sets the title, which names the dialog; `labels.fallbackTitle` without it. */
  title?: ReactNode
  /** The record, by group section id; `null` with `status` `"ready"` shows the not found state. */
  value?: RecordPreviewValue<S> | null
  /** Sets the surface of every group. Defaults to `"card"`. */
  variant?: RecordGroupVariant
}

export {
  defineRecordPreview,
  type RecordPreviewDefinition,
  type RecordPreviewDisplay,
  type RecordPreviewGroupIdOf,
  type RecordPreviewGroupOf,
  type RecordPreviewGroupSection,
  type RecordPreviewGroupsDefinition,
  type RecordPreviewSchema,
  type RecordPreviewSchemaLabels,
  type RecordPreviewSection,
  type RecordPreviewSectionOf,
  type RecordPreviewSlotIdOf,
  type RecordPreviewSlotSection,
  type RecordPreviewTabDefinition,
  type RecordPreviewTabIdOf,
  type RecordPreviewTabsDefinition,
  type RecordPreviewValue,
} from './lib/record-preview-schema'
