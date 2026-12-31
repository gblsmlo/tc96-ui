import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
import { formatAmount } from '@tc96/core/helpers/format'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsAccount3Labels } from './labels'
import { SettingsAccount3Skeleton } from './settings-account-3-skeleton'
import type {
  SettingsAccount3InvoiceStatus,
  SettingsAccount3Props,
} from './types'

const statusTypes = {
  failed: 'error',
  paid: 'success',
  pending: 'warning',
} as const satisfies Record<SettingsAccount3InvoiceStatus, string>

/**
 * Invoices section: a table of the subscription's invoices with the payment
 * status and a download button per row. Composes `SettingsSection`, `Table`,
 * `Badge` and `StateSurface`. It takes prepared data, calls the handlers and
 * never fetches, filters or stores anything.
 */
export function SettingsAccount3({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  invoices,
  labels: labelsProp,
  locale: localeProp,
  onDownload,
}: Readonly<SettingsAccount3Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultSettingsAccount3Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAccount3Skeleton />,
  })

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
            <SettingsSectionDescription>
              {labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {loadState ??
          (invoices.length === 0 ? (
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
                  <TableHead>{labels.columnStatus}</TableHead>
                  <TableHead>{labels.columnAmount}</TableHead>
                  <TableHead>
                    <span className="sr-only">{labels.columnActions}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>{invoice.date}</TableCell>
                    <TableCell>
                      <StatusBadge status={statusTypes[invoice.status]}>
                        {labels.statuses[invoice.status]}
                      </StatusBadge>
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {formatAmount(invoice.amount, { currency, locale })}
                    </TableCell>
                    <TableCell className="text-end">
                      {onDownload ? (
                        <Button
                          aria-label={labels.download(invoice.date)}
                          onClick={() => onDownload(invoice.id)}
                          size="icon-sm"
                          variant="ghost"
                        >
                          <DownloadSimpleIcon aria-hidden="true" />
                        </Button>
                      ) : null}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ))}
      </SettingsSection>
    </div>
  )
}
