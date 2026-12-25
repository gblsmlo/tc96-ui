import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** One choice of a select. */
export interface SettingsPreference3Option {
  /** Text shown for the option. */
  label: string
  /** Value reported when the choice is picked. */
  value: string
}

/** A group of color themes in the theme select. */
export interface SettingsPreference3ThemeGroup {
  /** Identifies the theme group in the callbacks. */
  id: string
  /** Text shown for the theme group. */
  label?: string
  /** The themes of the group. */
  options: SettingsPreference3Option[]
}

/** The texts of the block; every key has an English default. */
export interface SettingsPreference3Labels extends SettingsLoadLabels {
  mode: string
  modeDescription: string
  theme: string
  themeDescription: string
  title: string
}

/** Props of SettingsPreference3. */
export interface SettingsPreference3Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Value of the selected color theme. */
  colorTheme: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsPreference3Labels>
  /** Value of the selected mode. */
  mode: string
  /** Choices of the mode select (light, dark or system). */
  modeOptions: SettingsPreference3Option[]
  /** Called with the theme value when another theme is picked. */
  onColorThemeChange?: (value: string) => void
  /** Called with the mode value when another mode is picked. */
  onModeChange?: (value: string) => void
  /** The theme groups of the theme select, in order. */
  themeGroups: SettingsPreference3ThemeGroup[]
}
