import type { UseDataGridOptions } from '@tc96/ui/patterns/data-grid/hooks/use-data-grid'
import type {
  GridColumnVisibility,
  GridFormatProps,
  GridLoadLabels,
  GridLoadProps,
  GridPerson,
  GridSettingsLabels,
  GridSort,
} from '../../shared/grid/types'
import type { DataPriority } from '../../shared/properties/data-priority'
import type { DataOptionAppearance } from '../../shared/properties/types'

export type Team1ColumnId =
  | 'activity'
  | 'joined'
  | 'lastSeen'
  | 'location'
  | 'member'
  | 'priority'
  | 'rating'
  | 'role'
  | 'team'

export type Team1ToggleColumnId = Exclude<Team1ColumnId, 'member'>

export type Team1SortKey = 'joined' | 'lastSeen' | 'member' | 'rating' | 'role'

export type Team1Presence = 'away' | 'offline' | 'online'

export type Team1Density = NonNullable<
  UseDataGridOptions<Team1Member>['density']
>

export type Team1Person = GridPerson

export type Team1Priority = DataPriority

export interface Team1Role {
  label: string
  tone?: DataOptionAppearance['tone']
}

export interface Team1Team {
  members: Team1Person[]
  name: string
}

export interface Team1Member {
  activity: number
  email: string
  id: string
  imageUrl?: string
  isCurrentUser?: boolean
  joined: string
  lastSeen: string
  location: string
  name: string
  presence: Team1Presence
  priority: Team1Priority
  rating: number
  role: Team1Role
  team: Team1Team
}

export type Team1Sort = GridSort<Team1SortKey>

export type Team1ColumnVisibility = GridColumnVisibility<Team1ToggleColumnId>

export interface Team1Settings {
  columnVisibility: Team1ColumnVisibility
  density: Team1Density
  showPaused: boolean
  sort: Team1Sort | null
}

export interface Team1Labels extends GridLoadLabels, GridSettingsLabels {
  activity: (percent: string) => string
  clearFilters: string
  columns: Record<Team1ColumnId, string>
  density: string
  display: string
  displayedProperties: string
  empty: string
  filterAll: string
  filters: string
  pageSize: string
  pausedMembers: string
  presence: Record<Team1Presence, string>
  priorities: Record<Team1Priority, string>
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

export type Team1LabelsOverride = Partial<
  Omit<Team1Labels, 'columns' | 'densities' | 'presence' | 'priorities'>
> & {
  columns?: Partial<Team1Labels['columns']>
  densities?: Partial<Team1Labels['densities']>
  presence?: Partial<Team1Labels['presence']>
  priorities?: Partial<Team1Labels['priorities']>
}

export interface Team1Props extends GridFormatProps, GridLoadProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls the visible columns; a column is hidden only when its value is
   * `false`.
   */
  columnVisibility?: Team1ColumnVisibility
  /**
   * The row height: `short`, `medium`, `tall` or `extra-tall`. Controlled only
   * with `onDensityChange`.
   */
  density?: Team1Density
  /**
   * Overrides the texts of the block; `columns`, `densities`, `presence` and
   * `priorities` merge key by key. Keep the object stable, because the columns
   * are rebuilt when it changes.
   */
  labels?: Team1LabelsOverride
  /** The rows. Keep the array stable between renders. */
  members: Team1Member[]
  /**
   * Called once per change, from the Propriedades exibidas submenu or from a
   * column menu.
   */
  onColumnVisibilityChange?: (visibility: Team1ColumnVisibility) => void
  /** Called when the Altura das linhas submenu changes the density. */
  onDensityChange?: (density: Team1Density) => void
  /**
   * Called by Salvar preferência with the sort, the full column visibility, the
   * density and `showPaused`; the item renders only with it.
   */
  onSave?: (settings: Team1Settings) => void
  /**
   * The item renders only with this callback. The block does not filter
   * `members`.
   */
  onShowPausedChange?: (showPaused: boolean) => void
  /**
   * Called once per sort change, from the Ordenação submenu or from a column
   * menu.
   */
  onSortChange?: (sort: Team1Sort | null) => void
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
   * Controls the sort. When it changes the grid follows it; without it the grid
   * sorts locally.
   */
  sort?: Team1Sort | null
}
