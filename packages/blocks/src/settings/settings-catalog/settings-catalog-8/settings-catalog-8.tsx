import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { BankIcon, StarIcon, WalletIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { FlagProperty } from '@tc96/patterns/properties/display/flag/flag-property'
import { SettingsCollapsed } from '@tc96/patterns/setting-surface/composition/settings-collapsed/settings-collapsed'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { defaultSettingsCatalog8Labels } from './labels'
import { SettingsCatalog8Skeleton } from './settings-catalog-8-skeleton'
import type {
  SettingsCatalog8Account,
  SettingsCatalog8AccountType,
  SettingsCatalog8Action,
  SettingsCatalog8Labels,
  SettingsCatalog8Props,
} from './types'

const accountIcons = {
  bank: BankIcon,
  cash: WalletIcon,
} satisfies Record<SettingsCatalog8AccountType, typeof BankIcon>

interface AccountRowProps {
  account: SettingsCatalog8Account
  archived?: boolean
  currency: string
  isDefault?: boolean
  labels: SettingsCatalog8Labels
  locale: string
  onAccountAction?: SettingsCatalog8Props['onAccountAction']
}

function AccountRow({
  account,
  archived,
  currency,
  isDefault,
  labels,
  locale,
  onAccountAction,
}: Readonly<AccountRowProps>) {
  const AccountIcon = accountIcons[account.type]
  const actions = archived
    ? [{ id: 'restore', label: labels.restore }]
    : [
        { id: 'edit', label: labels.edit },
        ...(isDefault
          ? []
          : [
              { id: 'make-default', label: labels.makeDefault },
              { destructive: true, id: 'archive', label: labels.archive },
            ]),
      ]

  return (
    <SettingsRow
      description={labels.opening(
        labels.accountType(account.type),
        formatAmount(account.openingBalance, { currency, locale }),
        formatDate(new Date(`${account.openingOn}T00:00:00Z`), 'date', {
          locale,
          timeZone: 'UTC',
        }),
      )}
      trailing={
        <div className="flex items-center gap-3">
          <FlagProperty
            active={Boolean(isDefault)}
            activeIcon={StarIcon}
            label={labels.default}
          />
          {onAccountAction ? (
            <SettingsRowActions
              actions={actions}
              label={labels.actions(account.name)}
              onAction={(action) =>
                onAccountAction(account.id, action as SettingsCatalog8Action)
              }
            />
          ) : null}
        </div>
      }
      leading={
        <IconFrame shape="rounded">
          <AccountIcon aria-hidden="true" className="size-4" />
        </IconFrame>
      }
      title={account.name}
    />
  )
}

/**
 * Accounts section: bank and cash accounts with their opening balance, a
 * default flag and a row menu, active and archived. Composes `SettingsSection`,
 * `SettingsCollapsed`, `SettingsRow` and `FlagProperty`. It takes prepared
 * data, calls the handlers and never fetches, filters or stores anything.
 */
export function SettingsCatalog8({
  error,
  onRetry,
  pending,
  accounts,
  archivedAccounts = [],
  className,
  currency = 'BRL',
  defaultAccountId,
  labels: labelsProp,
  locale: localeProp,
  onAccountAction,
  onCreate,
}: Readonly<SettingsCatalog8Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultSettingsCatalog8Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsCatalog8Skeleton />,
  })

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader
          actions={
            onCreate ? (
              <Button onClick={onCreate} size="sm">
                {labels.newAccount}
              </Button>
            ) : undefined
          }
        >
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
          <SettingsSectionDescription>
            {labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      {loadState ?? (
        <>
          {accounts.length === 0 ? (
            <StateSurface
              description={labels.emptyDescription}
              kind="empty"
              title={labels.emptyTitle}
            />
          ) : (
            accounts.map((account) => (
              <AccountRow
                account={account}
                currency={currency}
                isDefault={account.id === defaultAccountId}
                key={account.id}
                labels={labels}
                locale={locale}
                onAccountAction={onAccountAction}
              />
            ))
          )}
          {archivedAccounts.length > 0 ? (
            <div>
              <SettingsCollapsed defaultOpen={false} title={labels.archived}>
                {archivedAccounts.map((account) => (
                  <AccountRow
                    account={account}
                    archived
                    currency={currency}
                    key={account.id}
                    labels={labels}
                    locale={locale}
                    onAccountAction={onAccountAction}
                  />
                ))}
              </SettingsCollapsed>
            </div>
          ) : null}
        </>
      )}
    </SettingsSection>
  )
}
