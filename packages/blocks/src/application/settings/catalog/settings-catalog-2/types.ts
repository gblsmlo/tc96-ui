import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** The texts of the block; every key has an English default. */
export interface SettingsCatalog2Labels extends SettingsLoadLabels {
  description: string
  enable: string
  title: string
}

/** Props of SettingsCatalog2. */
export interface SettingsCatalog2Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Whether SLAs are on; drives the switch. */
  enabled?: boolean
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog2Labels>
  /** Called with the next value when the switch is toggled. */
  onEnabledChange?: (enabled: boolean) => void
}
