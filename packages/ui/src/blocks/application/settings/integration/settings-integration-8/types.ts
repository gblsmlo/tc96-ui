import type {
  SettingsAppLogoData,
  SettingsLoadLabels,
  SettingsLoadProps,
} from '../../shared/types'

/** An API integration, one row of the grid. */
export interface SettingsIntegration8Item {
  /** Daily calls text, already formatted for display. */
  callsLabel: string
  /** Daily call count behind the calls column. */
  calls: number
  /** Whether the integration is on; drives its switch. */
  enabled: boolean
  /** Identifies the item in the callbacks. */
  id: string
  /** The API key with its middle hidden. */
  keyPreview: string
  /** Logo of the integration; the initials of its name are shown when omitted. */
  logo?: SettingsAppLogoData
  /** Name shown for the item. */
  name: string
}

/** The texts of the block; every key has a pt-BR default. */
export interface SettingsIntegration8Labels extends SettingsLoadLabels {
  callsColumn: string
  copyAction: (name: string) => string
  description: string
  emptyDescription: string
  emptyTitle: string
  enableAction: (name: string) => string
  enabledColumn: string
  integrationColumn: string
  keyColumn: string
  pauseAll: string
  rowsPerPage: string
  title: string
}

/** Props of SettingsIntegration8. */
export interface SettingsIntegration8Props extends SettingsLoadProps {
  /**
   * Whether every integration is paused; drives the pause-all switch and
   * disables the row switches.
   */
  allPaused?: boolean
  /** Merged into the root element's classes. */
  className?: string
  /** The rows of the grid. An empty list shows the empty state. */
  integrations: SettingsIntegration8Item[]
  /** Overrides the pt-BR texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration8Labels>
  /**
   * Called with the next value when the pause-all switch is toggled. Without it
   * the switch is not rendered.
   */
  onAllPausedChange?: (paused: boolean) => void
  /** Called with the integration id when its copy button is clicked. */
  onCopyKey?: (integrationId: string) => void
  /**
   * Called with the integration id and the next value when its switch is
   * toggled.
   */
  onEnabledChange?: (integrationId: string, enabled: boolean) => void
  /** Rows per page at first. Defaults to 10. */
  pageSize?: number
  /** The choices of the rows-per-page select. */
  pageSizeOptions?: readonly number[]
}
