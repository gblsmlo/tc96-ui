import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** The kind of a two-factor method; it picks the icon of its row. */
export type SettingsSecurity2MethodKind = 'app' | 'key' | 'sms'

/** An item of the menu of a configured two-factor method. */
export type SettingsSecurity2MethodAction = 'prefer' | 'remove'

/** An item of the recovery codes menu. */
export type SettingsSecurity2RecoveryAction = 'generate' | 'view'

/** An item of the menu of a passkey. */
export type SettingsSecurity2PasskeyAction = 'remove' | 'rename'

/** One two-factor method the account can use. */
export interface SettingsSecurity2Method {
  /** Whether the method is set up; a method that is not shows the set up button. */
  configured: boolean
  /** Secondary text shown under the title, such as when it was added. */
  description: string
  /** Identifies the method in the callbacks. */
  id: string
  /** Picks the icon of the row. */
  kind: SettingsSecurity2MethodKind
  /** The method asked first at sign in; shows a badge and drops the make preferred item. */
  preferred?: boolean
  /** Name of the method. */
  title: string
}

/** One passkey of the account. */
export interface SettingsSecurity2Passkey {
  /** Date it was added, already formatted for display. */
  addedAt: string
  /** Identifies the passkey in the callbacks. */
  id: string
  /** When it last signed in, already formatted for display. */
  lastUsed?: string
  /** Name the person gave it. */
  name: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsSecurity2Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  addPasskey: string
  changePassword: string
  description: string
  emptyDescription: string
  emptyTitle: string
  generateCodes: string
  makePreferred: string
  passkeyAdded: (date: string) => string
  passkeyLastUsed: (date: string) => string
  passkeyNeverUsed: string
  passkeysDescription: string
  passkeysTitle: string
  passwordChanged: (date: string) => string
  passwordTitle: string
  preferred: string
  recoveryCodesLeft: (count: number) => string
  recoveryCodesTitle: string
  removeMethod: string
  removePasskey: string
  renamePasskey: string
  setUp: string
  setUpMethod: (name: string) => string
  title: string
  twoFactorDescription: string
  twoFactorTitle: string
  viewCodes: string
}

/** Props of SettingsSecurity2. */
export interface SettingsSecurity2Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsSecurity2Labels>
  /** The two-factor methods the account can use, one row each. */
  methods: SettingsSecurity2Method[]
  /**
   * Called when the add passkey button is clicked. Without it the button is not
   * rendered.
   */
  onAddPasskey?: () => void
  /**
   * Called when the change password button is clicked. Without it the button is
   * not rendered.
   */
  onChangePassword?: () => void
  /**
   * Called with the method id and the picked item of its menu. Without it the
   * menus of the configured methods are not rendered.
   */
  onMethodAction?: (
    methodId: string,
    action: SettingsSecurity2MethodAction,
  ) => void
  /**
   * Called with the method id when its set up button is clicked. Without it the
   * buttons are not rendered.
   */
  onMethodSetup?: (methodId: string) => void
  /**
   * Called with the passkey id and the picked item of its menu. Without it the
   * menus are not rendered.
   */
  onPasskeyAction?: (
    passkeyId: string,
    action: SettingsSecurity2PasskeyAction,
  ) => void
  /**
   * Called with the picked item of the recovery codes menu. Without it the menu
   * is not rendered.
   */
  onRecoveryCodesAction?: (action: SettingsSecurity2RecoveryAction) => void
  /** The passkeys of the account, one row each. An empty list shows the empty state. */
  passkeys: SettingsSecurity2Passkey[]
  /** Date the password was last changed, already formatted for display. */
  passwordChangedAt?: string
  /** Unused recovery codes. Without it the recovery codes row is not rendered. */
  recoveryCodesLeft?: number
}
