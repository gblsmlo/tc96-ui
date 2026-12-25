import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** A choice of the time zone select. */
export interface SettingsWorkspace1TimeZone {
  /** Text shown for the time zone. */
  label: string
  /** Value reported when the time zone is picked. */
  value: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsWorkspace1Labels extends SettingsLoadLabels {
  dangerTitle: string
  deleteDescription: string
  deleteTitle: string
  deleteWorkspace: string
  logoDescription: string
  logoTitle: string
  nameLabel: string
  timeZoneDescription: string
  timeZoneLabel: string
  uploadLogo: string
  urlDescription: string
  urlLabel: string
  urlPrefix: string
  workspaceDescription: (name: string) => string
  workspaceTitle: string
}

/** Props of SettingsWorkspace1. */
export interface SettingsWorkspace1Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Initials shown in the logo avatar. */
  initials: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsWorkspace1Labels>
  /** Starting value of the name field. */
  name: string
  /**
   * Called when the delete button is clicked. Without it the button is not
   * rendered.
   */
  onDeleteWorkspace?: () => void
  /** Called with the value when the name field loses focus. */
  onNameCommit?: (value: string) => void
  /** Called with the value when the URL field loses focus. */
  onSlugCommit?: (value: string) => void
  /** Called with the time zone value when another one is picked. */
  onTimeZoneChange?: (value: string) => void
  /** Called when the logo button is clicked. */
  onUploadLogo?: () => void
  /** Starting value of the URL field. */
  slug: string
  /** Value of the selected time zone. */
  timeZone: string
  /** The choices of the time zone select. */
  timeZones: SettingsWorkspace1TimeZone[]
}
