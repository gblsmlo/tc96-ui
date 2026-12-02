export type Flow4Kind = 'initiative' | 'metric' | 'north-star'

export interface Flow4Node {
  id: string
  kind: Flow4Kind
  owner?: string
  progress: number
  title: string
  valueText?: string
}

export interface Flow4Link {
  id: string
  source: string
  target: string
}

export interface Flow4Labels {
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  kinds: Record<Flow4Kind, string>
  loading: string
  map: string
  owner: (name: string) => string
  progress: (title: string, value: number) => string
  retry: string
  title: string
}

export interface Flow4Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Renders the error surface with a retry action. */
  error?: boolean
  /** Overrides any of the block texts. */
  labels?: Partial<Flow4Labels>
  /** Links between nodes, from source (child) to target (parent). */
  links: Flow4Link[]
  /** Nodes of the map; an empty list renders the empty state. */
  nodes: Flow4Node[]
  /** Called with the node id when a node is pressed. */
  onNodeSelect?: (id: string) => void
  /** Called by the retry action of the error surface. */
  onRetry?: () => void
  /** Renders the skeleton; it wins over `error` and an empty `nodes`. */
  pending?: boolean
  /** Id of the highlighted node; `null` leaves none selected. */
  selectedId?: string | null
}
