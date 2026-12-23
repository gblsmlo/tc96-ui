/** A service the user can connect. */
export interface EmptyState5Connector {
  /** Shows the connected badge instead of the connect action. */
  connected?: boolean
  id: string
  name: string
}

/** Texts of `EmptyState5`; every key has an English default. */
export interface EmptyState5Labels {
  connect: string
  connected: string
  connectors: string
  description: string
  title: string
}

/** Props of `EmptyState5`. */
export interface EmptyState5Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Services shown as tiles, in order. */
  connectors: readonly EmptyState5Connector[]
  /** Overrides any of the block texts. */
  labels?: Partial<EmptyState5Labels>
  /** Called with the connector id; without it the connect actions are not rendered. */
  onConnect?: (id: string) => void
}
