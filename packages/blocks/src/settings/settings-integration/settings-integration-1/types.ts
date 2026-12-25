import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** A webhook endpoint. */
export interface SettingsIntegration1Endpoint {
  /** Whether the endpoint receives deliveries; drives its switch. */
  enabled: boolean
  /** Count of event types the endpoint subscribes to. */
  events: number
  /** Marks the endpoint as failing; shows a badge and the alert at the top. */
  failing?: boolean
  /** Identifies the endpoint in the callbacks. */
  id: string
  /** Time of the last delivery, already formatted for display. */
  lastDelivery: string
  /** Endpoint URL, shown as the row title. */
  url: string
}

/** Action ids that `onEndpointAction` reports. */
export type SettingsIntegration1Action = 'edit' | 'send-test' | 'delete'

/** The texts of the block; every key has an English default. */
export interface SettingsIntegration1Labels extends SettingsLoadLabels {
  actions: (url: string) => string
  delete: string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  enable: (url: string) => string
  eventCount: (count: number) => string
  failing: string
  failingDescription: (count: number) => string
  failingTitle: string
  lastDelivery: (value: string) => string
  newEndpoint: string
  sendTest: string
  title: string
}

/** Props of SettingsIntegration1. */
export interface SettingsIntegration1Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** The endpoints to list. An empty list shows the empty state. */
  endpoints: SettingsIntegration1Endpoint[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration1Labels>
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /** Called with the endpoint id and the next value when its switch is toggled. */
  onEnabledChange?: (endpointId: string, enabled: boolean) => void
  /** Called with the id of the endpoint and the action picked in its row menu. */
  onEndpointAction?: (
    endpointId: string,
    action: SettingsIntegration1Action,
  ) => void
}
