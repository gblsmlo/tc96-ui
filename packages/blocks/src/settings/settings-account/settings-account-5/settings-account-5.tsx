import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { formatAmount } from '@tc96/core/helpers/format'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Switch } from '@tc96/primitives/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsAccount5Labels } from './labels'
import { SettingsAccount5Skeleton } from './settings-account-5-skeleton'
import type { SettingsAccount5Props } from './types'

/**
 * Credits: the balance as the one large figure, the auto-reload rule with its
 * switch, the monthly limit and a table of the credit grants. Composes
 * `SettingsSection`, `SettingsRow`, `Switch`, `Table`, `Badge` and
 * `StateSurface`. It takes prepared data, calls the handlers and never fetches,
 * filters or stores anything.
 */
export function SettingsAccount5({
  error,
  onRetry,
  pending,
  autoReload,
  balance,
  className,
  currency = 'BRL',
  grants,
  labels: labelsProp,
  locale: localeProp,
  monthlyLimit,
  onAutoReloadChange,
  onBuyCredits,
  onEditAutoReload,
}: Readonly<SettingsAccount5Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultSettingsAccount5Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAccount5Skeleton />,
  })
  const money = (amount: number) => formatAmount(amount, { currency, locale })
  const { target, threshold } = autoReload

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              onBuyCredits ? (
                <Button onClick={onBuyCredits} size="sm">
                  {labels.buyCredits}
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
            <div className="flex flex-col gap-1 py-3">
              <Text
                foreground="muted"
                render={<p>{labels.balance}</p>}
                size="sm"
              />
              <Text
                className="tabular-nums"
                render={<p>{money(balance)}</p>}
                size="3xl"
                weight="semibold"
              />
            </div>
            <SettingsRow
              description={
                threshold === undefined || target === undefined
                  ? labels.autoReloadOff
                  : labels.autoReloadRule(money(threshold), money(target))
              }
              title={labels.autoReloadTitle}
              trailing={
                <div className="flex items-center gap-3">
                  <Switch
                    aria-label={labels.autoReloadTitle}
                    checked={autoReload.enabled}
                    disabled={!onAutoReloadChange}
                    onCheckedChange={(enabled) => onAutoReloadChange?.(enabled)}
                  />
                  {onEditAutoReload ? (
                    <Button
                      aria-label={labels.editAutoReload}
                      onClick={onEditAutoReload}
                      size="sm"
                      variant="outline"
                    >
                      {labels.edit}
                    </Button>
                  ) : null}
                </div>
              }
            />
            {monthlyLimit === undefined ? null : (
              <SettingsRow
                description={labels.monthlyLimitDescription}
                title={labels.monthlyLimitTitle}
                trailing={
                  <Text
                    className="tabular-nums"
                    render={<span>{money(monthlyLimit)}</span>}
                    size="sm"
                  />
                }
              />
            )}
          </>
        )}
      </SettingsSection>
      {loadState ? null : (
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>{labels.grantsTitle}</SettingsSectionTitle>
            </SettingsSectionHeader>
          }
        >
          {grants.length === 0 ? (
            <StateSurface
              description={labels.emptyDescription}
              kind="empty"
              title={labels.emptyTitle}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{labels.columnDate}</TableHead>
                  <TableHead>{labels.columnAmount}</TableHead>
                  <TableHead>{labels.columnRemaining}</TableHead>
                  <TableHead>{labels.columnExpires}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {grants.map((grant) => (
                  <TableRow key={grant.id}>
                    <TableCell>{grant.date}</TableCell>
                    <TableCell className="tabular-nums">
                      {money(grant.amount)}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {money(grant.remaining)}
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-2">
                        {grant.expiresAt ?? labels.noExpiry}
                        {grant.expired ? (
                          <Badge variant="outline">{labels.expired}</Badge>
                        ) : null}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </SettingsSection>
      )}
    </div>
  )
}
