import type {
  DataCollectionFormatProps,
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionModeLabels,
  DataCollectionPerson,
} from '../../shared/collection/types'

export type Agenda1Mode = 'calendar' | 'list' | 'table'

export type Agenda1Period = 'day' | 'month' | 'week'

export type Agenda1Kind = 'appointment' | 'deadline' | 'due' | 'task'

export type Agenda1Modality = 'in-person' | 'phone' | 'video'

export type Agenda1GroupBy = 'day' | 'kind'

export type Agenda1Person = DataCollectionPerson

export interface Agenda1Entry {
  allDay: boolean
  caption?: string | null
  completed?: boolean
  end: string | null
  id: string
  kind: Agenda1Kind
  location?: string | null
  modality?: Agenda1Modality | null
  ownerId?: string | null
  start: string
  title: string
}

export interface Agenda1Slot {
  end: string
  start: string
}

export interface Agenda1Reschedule {
  allDay: boolean
  end: string | null
  entry: Agenda1Entry
  start: string
}

export interface Agenda1Window {
  from: string
  to: string
}

export type Agenda1ColumnId =
  | 'actions'
  | 'kind'
  | 'location'
  | 'modality'
  | 'owner'
  | 'title'
  | 'when'

export interface Agenda1Labels extends DataCollectionLoadLabels {
  allDay: string
  cancel: string
  cancelEntry: (title: string) => string
  columns: Record<Agenda1ColumnId, string>
  completed: string
  create: string
  empty: string
  emptyGroup: string
  entryName: (kind: string, title: string) => string
  groupings: Record<Agenda1GroupBy, string>
  groupToggle: (group: string, collapsed: boolean) => string
  kinds: Record<Agenda1Kind, string>
  modalities: Record<Agenda1Modality, string>
  modes: DataCollectionModeLabels
  next: string
  noResult: string
  openEntry: (title: string) => string
  period: string
  periods: Record<Agenda1Period, string>
  previous: string
  title: string
  today: string
  toolbar: string
  unassigned: string
}

type Agenda1LabelGroup =
  | 'columns'
  | 'groupings'
  | 'kinds'
  | 'modalities'
  | 'modes'
  | 'periods'

export type Agenda1LabelsOverride = Partial<
  Omit<Agenda1Labels, Agenda1LabelGroup>
> & {
  [TGroup in Agenda1LabelGroup]?: Partial<Agenda1Labels[TGroup]>
}

export interface Agenda1Props
  extends DataCollectionLoadProps,
    DataCollectionFormatProps {
  /** Anchor day of the window as `YYYY-MM-DD`; the block keeps it locally when absent. */
  anchor?: string
  /** Extra classes merged into the root element. */
  className?: string
  /** Ids of the collapsed groups; the block keeps them locally when absent. */
  collapsedGroupIds?: string[]
  /** Entries of the current page or window, already filtered and in display order. */
  entries: Agenda1Entry[]
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: Agenda1GroupBy | null
  /** The active kind filter. */
  kindFilter?: Agenda1Kind[]
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Agenda1LabelsOverride
  /** The active layout. The block keeps it locally when absent. */
  mode?: Agenda1Mode
  /** Instant treated as now, as an ISO string; defaults to the mount time. */
  now?: string
  /** Called with the new anchor day, `YYYY-MM-DD`, when the user moves through periods. */
  onAnchorChange?: (anchor: string) => void
  /** Called with the id of the entry the user cancels; Cancelar shows only when set. */
  onCancel?: (entryId: string) => void
  /** Called with the collapsed group ids when the user collapses or expands a group. */
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: (slot?: Agenda1Slot) => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: Agenda1GroupBy | null) => void
  /** Called with the new kind filter when the user changes it. */
  onKindFilterChange?: (kinds: Agenda1Kind[]) => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: Agenda1Mode) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (entry: Agenda1Entry) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange?: (ownerId: string | null) => void
  /** Called with the new period when the user changes it. */
  onPeriodChange?: (period: Agenda1Period) => void
  /** Called with the new time when the user drags or resizes an entry; return `false` or reject to roll the item back. */
  onReschedule?: (change: Agenda1Reschedule) => boolean | Promise<boolean>
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter?: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners?: Agenda1Person[]
  /** Shows skeleton rows in the owner catalog while it loads. */
  ownersLoading?: boolean
  /** The active period. */
  period?: Agenda1Period
  /** First day of the week: `0` Sunday, `1` Monday. */
  weekStartsOn?: 0 | 1
}
