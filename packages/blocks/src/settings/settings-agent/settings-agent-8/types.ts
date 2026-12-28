import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** How the agent talks to the server: a remote URL or a local process. */
export type SettingsAgent8Transport = 'http' | 'stdio'

/** Whether the server answers the agent. */
export type SettingsAgent8Status = 'failed' | 'offline' | 'online'

/** An MCP server of the agent. */
export interface SettingsAgent8Server {
  /** Whether the agent uses the server; drives its switch. */
  enabled: boolean
  /** Identifies the server in the callbacks. */
  id: string
  /** Name of the server, such as `zendesk-tickets`. */
  name: string
  /** State of the connection. */
  status: SettingsAgent8Status
  /** How many tools the server offers. */
  tools: number
  /** How the agent talks to the server; sets its icon. */
  transport: SettingsAgent8Transport
}

/** Action ids that `onServerAction` reports. */
export type SettingsAgent8Action = 'edit' | 'reconnect' | 'remove'

/** The texts of the block; every key has an English default. */
export interface SettingsAgent8Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  add: string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  reconnect: string
  remove: string
  /** Name of each connection status. */
  status: Record<SettingsAgent8Status, string>
  title: string
  toolCount: (count: number) => string
  /** Name of each transport. */
  transports: Record<SettingsAgent8Transport, string>
}

/** Props of SettingsAgent8. */
export interface SettingsAgent8Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent8Labels>
  /**
   * Called when the add button is clicked. Without it the button is not
   * rendered.
   */
  onAdd?: () => void
  /**
   * Called with the server id and the next value when its switch is toggled.
   * Without it the switches are disabled.
   */
  onEnabledChange?: (serverId: string, enabled: boolean) => void
  /**
   * Called with the server id and the action picked in its row menu. Without it
   * the menu is not rendered.
   */
  onServerAction?: (serverId: string, action: SettingsAgent8Action) => void
  /** The servers, in order. An empty list shows the empty state. */
  servers: SettingsAgent8Server[]
}
