import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** The texts of the block; every key has an English default. */
export interface SettingsAccount4Labels extends SettingsLoadLabels {
  accountDescription: string
  accountTitle: string
  deleteAccount: string
  deleteAccountDescription: string
  deleteAccountTitle: string
  emailDescription: string
  emailInvalid: string
  emailLabel: string
  emailSave: string
  emailTitle: string
  sessionsDescription: (count: number) => string
  sessionsTitle: string
  signOutEverywhere: string
}

/** Props of SettingsAccount4. */
export interface SettingsAccount4Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /**
   * Starting value of the e-mail field; the form keeps its own value after
   * that.
   */
  email: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAccount4Labels>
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
  /**
   * Called when the sign-out button is clicked. Without it the button is not
   * rendered.
   */
  onSignOutEverywhere?: () => void
  /** Count shown in the sessions row, in the singular or the plural. */
  sessionCount: number
}
