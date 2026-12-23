import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** An editable row of the profile section. */
export interface SettingsAccount1Field {
  /** Secondary text shown under the field. */
  description?: string
  /** Identifies the field in the callbacks. */
  id: string
  /** Text shown for the field. */
  label: string
  /** Starting value of the input. */
  value: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsAccount1Labels extends SettingsLoadLabels {
  avatarDescription: string
  avatarTitle: string
  profileDescription: string
  profileTitle: string
  uploadAvatar: string
}

/** Props of SettingsAccount1. */
export interface SettingsAccount1Props extends SettingsLoadProps {
  /** Initials shown in the avatar button. */
  avatarInitials: string
  /** Merged into the root element's classes. */
  className?: string
  /** The editable rows of the profile section, in order. */
  fields: SettingsAccount1Field[]
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAccount1Labels>
  /** Called with the field id and its value when a field loses focus. */
  onFieldCommit?: (fieldId: string, value: string) => void
  /**
   * Called when the avatar button is clicked. Without it the avatar row is not
   * rendered.
   */
  onUploadAvatar?: () => void
}
