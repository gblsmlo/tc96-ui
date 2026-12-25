import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** Plan tag shown next to a control. */
export type SettingsSecurity1Plan = 'pro' | 'beta'

/** A privacy control: a switch, or a button when it has an action label. */
export interface SettingsSecurity1Control {
  /** Text of the control button. When set the row shows the button instead of the switch. */
  actionLabel?: string
  /** Whether the control is on; drives its switch. Off when omitted. */
  checked?: boolean
  /** Secondary text shown under the control. */
  description: string
  /** Identifies the control in the callbacks. */
  id: string
  /** Shows a Pro or Beta badge next to the title. */
  plan?: SettingsSecurity1Plan
  /** Title of the control. */
  title: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsSecurity1Labels extends SettingsLoadLabels {
  beta: string
  description: string
  pro: string
  title: string
}

/** Props of SettingsSecurity1. */
export interface SettingsSecurity1Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** The controls, one row each. */
  controls: SettingsSecurity1Control[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsSecurity1Labels>
  /** Called with the control id when its button is clicked. */
  onAction?: (controlId: string) => void
  /** Called with the control id and the next value when its switch is toggled. */
  onCheckedChange?: (controlId: string, checked: boolean) => void
}
