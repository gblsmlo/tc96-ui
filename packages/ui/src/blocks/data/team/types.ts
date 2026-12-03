import type { CollectionDensity } from '@tc96/ui/patterns/data-table/data-table-types'
import type { DataPriority } from '../shared/properties/data-priority'
import type { DataOptionAppearance } from '../shared/properties/types'
import type {
  TableColumnVisibility,
  TableFormatProps,
  TableLoadLabels,
  TableLoadProps,
  TablePerson,
  TableSettingsLabels,
  TableSort,
} from '../shared/table/types'

export type TeamColumnId =
  | 'activity'
  | 'joined'
  | 'lastSeen'
  | 'location'
  | 'member'
  | 'priority'
  | 'rating'
  | 'role'
  | 'team'

export type TeamToggleColumnId = Exclude<TeamColumnId, 'member'>

export type TeamSortKey = 'joined' | 'lastSeen' | 'member' | 'rating' | 'role'

export type TeamPresence = 'away' | 'offline' | 'online'

export type TeamDensity = CollectionDensity

export type TeamPerson = TablePerson

export type TeamPriority = DataPriority

export interface TeamRole {
  label: string
  tone?: DataOptionAppearance['tone']
}

export interface TeamTeam {
  members: TeamPerson[]
  name: string
}

export interface TeamMember {
  activity: number
  email: string
  id: string
  imageUrl?: string
  isCurrentUser?: boolean
  joined: string
  lastSeen: string
  location: string
  name: string
  presence: TeamPresence
  priority: TeamPriority
  rating: number
  role: TeamRole
  team: TeamTeam
}

export type TeamSort = TableSort<TeamSortKey>

export type TeamColumnVisibility = TableColumnVisibility<TeamToggleColumnId>

export interface TeamSettings {
  columnVisibility: TeamColumnVisibility
  density: TeamDensity
  showPaused: boolean
  sort: TeamSort | null
}

export interface TeamLabels extends TableLoadLabels, TableSettingsLabels {
  activity: (percent: string) => string
  clearFilters: string
  columns: Record<TeamColumnId, string>
  density: string
  display: string
  displayedProperties: string
  empty: string
  filterAll: string
  filters: string
  pageSize: string
  pausedMembers: string
  presence: Record<TeamPresence, string>
  priorities: Record<TeamPriority, string>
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

export type TeamLabelsOverride = Partial<
  Omit<TeamLabels, 'columns' | 'densities' | 'presence' | 'priorities'>
> & {
  columns?: Partial<TeamLabels['columns']>
  densities?: Partial<TeamLabels['densities']>
  presence?: Partial<TeamLabels['presence']>
  priorities?: Partial<TeamLabels['priorities']>
}

export interface TeamProps extends TableFormatProps, TableLoadProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: TeamColumnVisibility
  /**
   * The row height: `short`, `medium`, `tall` or `extra-tall`. Controlled only
   * with `onDensityChange`.
   */
  density?: TeamDensity
  /**
   * Overrides the texts of the block; `columns`, `densities`, `presence` and
   * `priorities` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: TeamLabelsOverride
  /** The rows. Keep the array stable between renders. */
  members: TeamMember[]
  /** Called once per change, from the Propriedades exibidas submenu. */
  onColumnVisibilityChange?: (visibility: TeamColumnVisibility) => void
  /** Called when the Altura das linhas submenu changes the density. */
  onDensityChange?: (density: TeamDensity) => void
  /**
   * Called by Salvar preferência with the sort, the full column visibility, the
   * density and `showPaused`; the item renders only with it.
   */
  onSave?: (settings: TeamSettings) => void
  /**
   * The item renders only with this callback. The block does not filter
   * `members`.
   */
  onShowPausedChange?: (showPaused: boolean) => void
  /**
   * Called once per sort change, from the Ordenação submenu; the table has no
   * column menu.
   */
  onSortChange?: (sort: TeamSort | null) => void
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
  sort?: TeamSort | null
}
