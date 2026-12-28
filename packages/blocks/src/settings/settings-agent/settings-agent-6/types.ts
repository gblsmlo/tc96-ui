import type { Icon } from '@phosphor-icons/react'
import type {
  SettingsLoadLabels,
  SettingsLoadProps,
  SettingsOption,
} from '../../shared/types'

/** A choice of the approval select. */
export type SettingsAgent6Approval = SettingsOption

/** Something the agent can do by itself, such as searching the web. */
export interface SettingsAgent6Capability {
  /** Value of the approval mode; its select shows only while the capability is on. */
  approval: string
  /** Text under the title: what the agent does with the capability. */
  description?: string
  /** Whether the agent has the capability; drives its switch. */
  enabled: boolean
  /** Icon before the title. */
  icon?: Icon
  /** Identifies the capability in the callbacks. */
  id: string
  /** Name of the capability. */
  title: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsAgent6Labels extends SettingsLoadLabels {
  approval: (title: string) => string
  description: string
  emptyDescription: string
  emptyTitle: string
  title: string
}

/** Props of SettingsAgent6. */
export interface SettingsAgent6Props extends SettingsLoadProps {
  /** The choices of each approval select, such as always allow or ask first. */
  approvals: SettingsAgent6Approval[]
  /** The capabilities, in order. An empty list shows the empty state. */
  capabilities: SettingsAgent6Capability[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent6Labels>
  /**
   * Called with the capability id and the approval value when another approval
   * mode is picked. Without it the mode is text.
   */
  onApprovalChange?: (capabilityId: string, approval: string) => void
  /**
   * Called with the capability id and the next value when its switch is
   * toggled. Without it the switches are disabled.
   */
  onEnabledChange?: (capabilityId: string, enabled: boolean) => void
}
