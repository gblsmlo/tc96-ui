import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** Something a role can do, one switch. */
export interface SettingsRolePermission1Capability {
  /** Whether the selected role has the capability; drives its switch. */
  checked: boolean
  /** Secondary text shown under the capability. */
  description: string
  /** Identifies the capability in the callbacks. */
  id: string
  /** Title of the capability. */
  title: string
}

/** A role of the role select. */
export interface SettingsRolePermission1Role {
  /** Text shown for the role. */
  label: string
  /** Value reported when the role is picked. */
  value: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsRolePermission1Labels extends SettingsLoadLabels {
  description: string
  emptyDescription: string
  emptyTitle: string
  role: string
  title: string
}

/** Props of SettingsRolePermission1. */
export interface SettingsRolePermission1Props extends SettingsLoadProps {
  /** The capabilities of the selected role. An empty list shows the empty state. */
  capabilities: SettingsRolePermission1Capability[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsRolePermission1Labels>
  /**
   * Called with the capability id and the next value when its switch is
   * toggled.
   */
  onCapabilityChange?: (capabilityId: string, checked: boolean) => void
  /** Called with the role value when another role is picked. */
  onRoleChange?: (role: string) => void
  /** The choices of the role select. */
  roles: SettingsRolePermission1Role[]
  /** Value of the selected role. */
  selectedRole: string
}
