import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** One choice of a select. */
export interface SettingsPreference2SettingOption {
  /** Text of the choice. */
  label: string
  /** Value reported when the choice is picked. */
  value: string
}

/** The current value of every preference. */
export interface SettingsPreference2Values {
  /** Whether the daily summary e-mail is on; drives its switch. */
  emailNotifications: boolean
  /** Value of the font-size select. */
  fontSize: string
  /** Value of the language select. */
  language: string
}

/** The choices of every select. */
export interface SettingsPreference2Options {
  /** Choices of the font-size select. */
  fontSize: SettingsPreference2SettingOption[]
  /** Choices of the language select. */
  language: SettingsPreference2SettingOption[]
}

/** The texts of the block; every key has an English default. */
export interface SettingsPreference2Labels extends SettingsLoadLabels {
  emailNotifications: string
  emailNotificationsDescription: string
  fontSize: string
  fontSizeDescription: string
  language: string
  languageDescription: string
  title: string
}

/** Props of SettingsPreference2. */
export interface SettingsPreference2Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsPreference2Labels>
  /**
   * Called with the preference key and its next value when a select or the
   * switch changes.
   */
  onValueChange?: <K extends keyof SettingsPreference2Values>(
    key: K,
    value: SettingsPreference2Values[K],
  ) => void
  /** The choices of every select. */
  options: SettingsPreference2Options
  /** The current value of every preference. */
  values: SettingsPreference2Values
}
