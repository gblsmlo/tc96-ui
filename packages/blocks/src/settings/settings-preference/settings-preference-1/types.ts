import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** One choice of a select. */
export interface SettingsPreference1SettingOption {
  /** Text of the choice. */
  label: string
  /** Value reported when the choice is picked. */
  value: string
}

/** The current value of every preference. */
export interface SettingsPreference1Values {
  /** Value of the display-names select. */
  displayNames: string
  /** Value of the font-size select. */
  fontSize: string
  /** Value of the theme select. */
  theme: string
  /** Whether list titles are always underlined; drives its switch. */
  underlineLinks: boolean
}

/** The choices of every select. */
export interface SettingsPreference1Options {
  /** Choices of the display-names select. */
  displayNames: SettingsPreference1SettingOption[]
  /** Choices of the font-size select. */
  fontSize: SettingsPreference1SettingOption[]
  /** Choices of the theme select. */
  theme: SettingsPreference1SettingOption[]
}

/** The texts of the block; every key has an English default. */
export interface SettingsPreference1Labels extends SettingsLoadLabels {
  displayNames: string
  displayNamesDescription: string
  fontSize: string
  fontSizeDescription: string
  generalTitle: string
  interfaceTitle: string
  theme: string
  themeDescription: string
  underlineLinks: string
  underlineLinksDescription: string
}

/** Props of SettingsPreference1. */
export interface SettingsPreference1Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsPreference1Labels>
  /**
   * Called with the preference key and its next value when a select or the
   * switch changes.
   */
  onValueChange?: <K extends keyof SettingsPreference1Values>(
    key: K,
    value: SettingsPreference1Values[K],
  ) => void
  /** The choices of every select. */
  options: SettingsPreference1Options
  /** The current value of every preference. */
  values: SettingsPreference1Values
}
