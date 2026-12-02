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

/** The texts of the block; every key has a pt-BR default. */
export interface SettingsAccount1Labels extends SettingsLoadLabels {
  accountDescription: string
  accountTitle: string
  avatarDescription: string
  avatarTitle: string
  deleteAccount: string
  deleteAccountDescription: string
  deleteAccountTitle: string
  emailDescription: string
  emailInvalid: string
  emailLabel: string
  emailSave: string
  emailTitle: string
  profileDescription: string
  profileTitle: string
  sessionsDescription: (count: number) => string
  sessionsTitle: string
  signOutEverywhere: string
  uploadAvatar: string
}

/** Props of SettingsAccount1. */
export interface SettingsAccount1Props extends SettingsLoadProps {
  /** Initials shown in the avatar button. */
  avatarInitials: string
  /** Merged into the root element's classes. */
  className?: string
  /**
   * Starting value of the e-mail field; the form keeps its own value after
   * that.
   */
  email: string
  /** The editable rows of the profile section, in order. */
  fields: SettingsAccount1Field[]
  /** Overrides the pt-BR texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAccount1Labels>
  /**
   * Called when the delete button is clicked. Without it the button is not
   * rendered.
   */
  onDeleteAccount?: () => void
  /**
   * Called with the trimmed e-mail when the save button is clicked and the
   * address is valid.
   */
  onEmailSubmit?: (email: string) => void
  /** Called with the field id and its value when a field loses focus. */
  onFieldCommit?: (fieldId: string, value: string) => void
  /**
   * Called when the sign-out button is clicked. Without it the button is not
   * rendered.
   */
  onSignOutEverywhere?: () => void
  /** Called when the avatar button is clicked. */
  onUploadAvatar?: () => void
  /** Count shown in the sessions row, in the singular or the plural. */
  sessionCount: number
}
