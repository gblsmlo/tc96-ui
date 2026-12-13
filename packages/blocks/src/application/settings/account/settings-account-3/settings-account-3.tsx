import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { formatAmount } from '@tc96/core/helpers/format'
import { SettingsSection } from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/surfaces/state/composition/state-surface/state-surface'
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

const statusVariant = {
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
  locale = 'pt-BR',
  onDownload,
}: Readonly<SettingsAccount3Props>) {
  const labels = { ...defaultSettingsAccount3Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAccount3Skeleton />,
  })

  return (
    <div
      className={cn('mx-auto flex w-full max-w-3xl flex-col gap-8', className)}
    >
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
                  <TableHead className="text-right">
                    {labels.columnAmount}
                  </TableHead>
                  <TableHead>{labels.columnStatus}</TableHead>
                  <TableHead>
                    <span className="sr-only">{labels.columnActions}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>{invoice.date}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatAmount(invoice.amount, { currency, locale })}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[invoice.status]}>
                        {labels.statuses[invoice.status]}
                      </Badge>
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
