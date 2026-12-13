import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'
/** The kind of an account: a bank or cash. */
export type SettingsCatalog8AccountType = 'bank' | 'cash'

/** A bank or cash account where entries are settled. */
export interface SettingsCatalog8Account {
  /** Identifies the account in the callbacks. */
  id: string
  /** Name shown for the account. */
  name: string
  /** Balance the account opened with, formatted with `currency` and `locale`. */
  openingBalance: number
  /** Date the account opened, already formatted for display. */
  openingOn: string
  /** Whether the account is a bank or cash. */
  type: SettingsCatalog8AccountType
}

/** The texts of the block; every key has a pt-BR default. */
export interface SettingsCatalog8Labels extends SettingsLoadLabels {
  accountType: (type: SettingsCatalog8AccountType) => string
  actions: (name: string) => string
  archive: string
  archived: string
  default: string
  description: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  makeDefault: string
  newAccount: string
  opening: (type: string, balance: string, date: string) => string
  restore: string
  title: string
}

/** Action ids that `onAccountAction` reports. */
export type SettingsCatalog8Action =
  | 'edit'
  | 'make-default'
  | 'archive'
  | 'restore'

/** Props of SettingsCatalog8. */
export interface SettingsCatalog8Props extends SettingsLoadProps {
  /** The active accounts. An empty list shows the empty state. */
  accounts: SettingsCatalog8Account[]
  /**
   * Archived accounts, shown in a collapsed group; the group is hidden when the
   * list is empty.
   */
  archivedAccounts?: SettingsCatalog8Account[]
  /** Merged into the root element's classes. */
  className?: string
  /** ISO 4217 currency code used to format amounts. Defaults to `BRL`. */
  currency?: string
  /** Id of the account that new entries start in; it carries the default flag. */
  defaultAccountId?: string
  /** Overrides the pt-BR texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsCatalog8Labels>
  /** BCP 47 locale used to format amounts. Defaults to `pt-BR`. */
  locale?: string
  /** Called with the id of the account and the action picked in its row menu. */
  onAccountAction?: (accountId: string, action: SettingsCatalog8Action) => void
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
}
