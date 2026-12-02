import type { CollectionDensity } from '@tc96/ui/patterns/data-table/data-table-types'
import type { DataPriority } from '../../shared/properties/data-priority'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type {
  TableColumnVisibility,
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
  TablePerson,
  TableSettingsLabels,
  TableSort,
} from '../../shared/table/types'

export type Team2ColumnId =
  | 'activity'
  | 'joined'
  | 'lastSeen'
  | 'location'
  | 'member'
  | 'priority'
  | 'rating'
  | 'role'
  | 'team'

export type Team2ToggleColumnId = Exclude<Team2ColumnId, 'member'>

export type Team2SortKey = 'joined' | 'lastSeen' | 'member' | 'rating' | 'role'

export type Team2Presence = 'away' | 'offline' | 'online'

export type Team2Density = CollectionDensity

export type Team2Person = TablePerson

export type Team2Priority = DataPriority

export interface Team2Role {
  label: string
  tone?: DataOptionAppearance['tone']
}

export interface Team2Team {
  members: Team2Person[]
  name: string
}

export interface Team2Member {
  activity: number
  email: string
  id: string
  imageUrl?: string
  isCurrentUser?: boolean
  joined: string
  lastSeen: string
  location: string
  name: string
  presence: Team2Presence
  priority: Team2Priority
  rating: number
  role: Team2Role
  team: Team2Team
}

export type Team2Sort = TableSort<Team2SortKey>

export type Team2ColumnVisibility = TableColumnVisibility<Team2ToggleColumnId>

export interface Team2Settings {
  columnVisibility: Team2ColumnVisibility
  density: Team2Density
  showPaused: boolean
  sort: Team2Sort | null
}

export interface Team2Labels extends TableLoadLabels, TableSettingsLabels {
  activity: (percent: string) => string
  clearFilters: string
  columns: Record<Team2ColumnId, string>
  density: string
  display: string
  displayedProperties: string
  empty: string
  filterAll: string
  filters: string
  pageSize: string
  pausedMembers: string
  presence: Record<Team2Presence, string>
  priorities: Record<Team2Priority, string>
  rating: (rating: string) => string
  save: string
  settings: string
  sorting: string
  teamMembers: (team: string) => string
  summary: (count: number) => string
  title: string
  toolbar: string
  you: string
}

export type Team2LabelsOverride = Partial<
  Omit<Team2Labels, 'columns' | 'densities' | 'presence' | 'priorities'>
> & {
  columns?: Partial<Team2Labels['columns']>
  densities?: Partial<Team2Labels['densities']>
  presence?: Partial<Team2Labels['presence']>
  priorities?: Partial<Team2Labels['priorities']>
}

export interface Team2Props extends TableFormatProps, TableLoadProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: Team2ColumnVisibility
  /**
   * The row height: `short`, `medium`, `tall` or `extra-tall`. Controlled only
   * with `onDensityChange`.
   */
  density?: Team2Density
  /**
   * Overrides the texts of the block; `columns`, `densities`, `presence` and
   * `priorities` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: Team2LabelsOverride
  /** The rows. Keep the array stable between renders. */
  members: Team2Member[]
  /** Called once per change, from the Propriedades exibidas submenu. */
  onColumnVisibilityChange?: (visibility: Team2ColumnVisibility) => void
  /** Called when the Altura das linhas submenu changes the density. */
  onDensityChange?: (density: Team2Density) => void
  /**
   * Called by Salvar preferência with the sort, the full column visibility, the
   * density and `showPaused`; the item renders only with it.
   */
  onSave?: (settings: Team2Settings) => void
  /**
   * The item renders only with this callback. The block does not filter
   * `members`.
   */
  onShowPausedChange?: (showPaused: boolean) => void
  /**
   * Called once per sort change, from the Ordenação submenu; the table has no
   * column menu.
   */
  onSortChange?: (sort: Team2Sort | null) => void
  /** Initial rows per page of the footer. */
  pageSize?: number
  /**
   * The choices of the Linhas por página selector; `pageSize` joins them when
   * it is not listed.
   */
  pageSizeOptions?: readonly number[]
  /** The state of the Mostrar membros pausados item. */
  showPaused?: boolean
  /**
   * Controls the sort. When it changes the table follows it; without it the
   * table sorts locally.
   */
  sort?: Team2Sort | null
}
