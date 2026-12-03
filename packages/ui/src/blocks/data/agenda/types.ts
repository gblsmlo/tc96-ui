import type {
  DataCollectionFormatProps,
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionModeLabels,
  DataCollectionPerson,
} from '../shared/collection/types'

export type AgendaMode = 'calendar' | 'list' | 'table'

export type AgendaPeriod = 'day' | 'month' | 'week'

export type AgendaKind = 'appointment' | 'deadline' | 'due' | 'task'

export type AgendaModality = 'in-person' | 'phone' | 'video'

export type AgendaGroupBy = 'day' | 'kind'

export type AgendaPerson = DataCollectionPerson

export interface AgendaEntry {
  allDay: boolean
  caption?: string | null
  completed?: boolean
  end: string | null
  id: string
  kind: AgendaKind
  location?: string | null
  modality?: AgendaModality | null
  ownerId?: string | null
  start: string
  title: string
}

export interface AgendaSlot {
  end: string
  start: string
}

export interface AgendaReschedule {
  allDay: boolean
  end: string | null
  entry: AgendaEntry
  start: string
}

export interface AgendaWindow {
  from: string
  to: string
}

export type AgendaColumnId =
  | 'actions'
  | 'kind'
  | 'location'
  | 'modality'
  | 'owner'
  | 'title'
  | 'when'

export interface AgendaLabels extends DataCollectionLoadLabels {
  allDay: string
  cancel: string
  cancelEntry: (title: string) => string
  columns: Record<AgendaColumnId, string>
  completed: string
  create: string
  empty: string
  emptyGroup: string
  entryName: (kind: string, title: string) => string
  groupings: Record<AgendaGroupBy, string>
  groupToggle: (group: string, collapsed: boolean) => string
  kinds: Record<AgendaKind, string>
  modalities: Record<AgendaModality, string>
  modes: DataCollectionModeLabels
  next: string
  noResult: string
  openEntry: (title: string) => string
  period: string
  periods: Record<AgendaPeriod, string>
  previous: string
  title: string
  today: string
  toolbar: string
  unassigned: string
}

type AgendaLabelGroup =
  | 'columns'
  | 'groupings'
  | 'kinds'
  | 'modalities'
  | 'modes'
  | 'periods'

export type AgendaLabelsOverride = Partial<
  Omit<AgendaLabels, AgendaLabelGroup>
> & {
  [TGroup in AgendaLabelGroup]?: Partial<AgendaLabels[TGroup]>
}

export interface AgendaProps
  extends DataCollectionLoadProps,
    DataCollectionFormatProps {
  /** Anchor day of the window as `YYYY-MM-DD`; the block keeps it locally when absent. */
  anchor?: string
  /** Extra classes merged into the root element. */
  className?: string
  /** Ids of the collapsed groups; the block keeps them locally when absent. */
  collapsedGroupIds?: string[]
  /** Entries of the current page or window, already filtered and in display order. */
  entries: AgendaEntry[]
  /** Whether a filter or search is active; picks the no-result text instead of the empty one. */
  filtered?: boolean
  /** The grouping of the records; `null` means no grouping. The block keeps it locally when absent. */
  groupBy?: AgendaGroupBy | null
  /** The active kind filter. */
  kindFilter?: AgendaKind[]
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: AgendaLabelsOverride
  /** The active layout. The block keeps it locally when absent. */
  mode?: AgendaMode
  /** Instant treated as now, as an ISO string; defaults to the mount time. */
  now?: string
  /** Called with the new anchor day, `YYYY-MM-DD`, when the user moves through periods. */
  onAnchorChange?: (anchor: string) => void
  /** Called with the id of the entry the user cancels; Cancelar shows only when set. */
  onCancel?: (entryId: string) => void
  /** Called with the collapsed group ids when the user collapses or expands a group. */
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  /** Called when the user clicks the primary create action; the action shows only when set. */
  onCreate?: (slot?: AgendaSlot) => void
  /** Called with the new grouping when the user changes it. */
  onGroupByChange?: (groupBy: AgendaGroupBy | null) => void
  /** Called with the new kind filter when the user changes it. */
  onKindFilterChange?: (kinds: AgendaKind[]) => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: AgendaMode) => void
  /** Called with the record the user opens; rows and titles open only when set. */
  onOpen?: (entry: AgendaEntry) => void
  /** Called with the new owner id, or `null`, when the user changes the owner filter. */
  onOwnerFilterChange?: (ownerId: string | null) => void
  /** Called with the new period when the user changes it. */
  onPeriodChange?: (period: AgendaPeriod) => void
  /** Called with the new time when the user drags or resizes an entry; return `false` or reject to roll the item back. */
  onReschedule?: (change: AgendaReschedule) => boolean | Promise<boolean>
  /** Id of the owner the list is filtered by; `null` means every owner. */
  ownerFilter?: string | null
  /** Owner catalog for the Responsável filter and the owner cells. */
  owners?: AgendaPerson[]
  /** Shows skeleton rows in the owner catalog while it loads. */
  ownersLoading?: boolean
  /** The active period. */
  period?: AgendaPeriod
  /** First day of the week: `0` Sunday, `1` Monday. */
  weekStartsOn?: 0 | 1
}
