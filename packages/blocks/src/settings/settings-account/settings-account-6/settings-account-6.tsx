import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { formatAmount } from '@tc96/core/helpers/format'
import { BarChart } from '@tc96/patterns/charts/bar-chart'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import { chartColor } from '@tc96/patterns/charts/lib/chart-theme'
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
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsSelect } from '../../shared/settings-select'
import { defaultSettingsAccount6Labels } from './labels'
import { SettingsAccount6Skeleton } from './settings-account-6-skeleton'
import type { SettingsAccount6Day, SettingsAccount6Props } from './types'

const dayLabel = (day: SettingsAccount6Day) => day.label

/**
 * Usage of a billing period: the total cost as the one large figure, a stacked
 * bar chart of the cost per day and a table of the quantity and the on-demand
 * cost per product. The period and the grouping are controlled. Composes
 * `SettingsSection`, `BarChart`, `ChartLegend`, `Table` and `StateSurface`. It
 * takes prepared data, calls the handlers and never fetches, sums, groups or
 * stores anything.
 */
export function SettingsAccount6({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  days,
  groupBy,
  groupByOptions,
  labels: labelsProp,
  locale: localeProp,
  onDownloadCsv,
  onGroupByChange,
  onPeriodChange,
  period,
  periods,
  resetsOn,
  rows,
  series,
  total,
}: Readonly<SettingsAccount6Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultSettingsAccount6Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAccount6Skeleton />,
  })
  const money = (amount: number) => formatAmount(amount, { currency, locale })
  const quantity = (value: number, unit?: string) =>
    labels.quantity(formatAmount(value, { locale, style: 'decimal' }), unit)
  const grouping = groupByOptions?.find((option) => option.value === groupBy)
  const hasChart = days.length > 0 && series.length > 0

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader
          actions={
            <div className="flex items-center gap-2">
              <SettingsSelect
                ariaLabel={labels.period}
                items={periods.map(({ current, label, value }) => ({
                  label: current ? labels.currentPeriod(label) : label,
                  value,
                }))}
                onValueChange={onPeriodChange}
                value={period}
              />
              {onDownloadCsv && !loadState ? (
                <Button
                  aria-label={labels.downloadCsv}
                  onClick={onDownloadCsv}
                  size="icon"
                  variant="outline"
                >
                  <DownloadSimpleIcon aria-hidden="true" />
                </Button>
              ) : null}
            </div>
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
          <div className="flex flex-wrap items-end justify-between gap-3 py-3">
            <div className="flex flex-col gap-1">
              <Text
                foreground="muted"
                render={<p>{labels.total}</p>}
                size="sm"
              />
              <Text
                className="tabular-nums"
                render={<p>{money(total)}</p>}
                size="3xl"
                weight="semibold"
              />
              {resetsOn ? (
                <Text
                  foreground="muted"
                  render={<p>{labels.resetsOn(resetsOn)}</p>}
                  size="sm"
                />
              ) : null}
            </div>
            {onGroupByChange && groupByOptions && groupBy !== undefined ? (
              <SettingsSelect
                ariaLabel={labels.groupBy}
                items={groupByOptions}
                onValueChange={onGroupByChange}
                value={groupBy}
              />
            ) : null}
          </div>
          {rows.length === 0 && !hasChart ? (
            <StateSurface
              description={labels.emptyDescription}
              kind="empty"
              title={labels.emptyTitle}
            />
          ) : null}
          {hasChart ? (
            <div className="flex flex-col gap-3 py-4">
              <BarChart
                ariaLabel={labels.chartLabel}
                data={days}
                formatValue={money}
                height={220}
                series={series.map(({ id, label }) => ({
                  id,
                  label,
                  value: (day: SettingsAccount6Day) => day.values[id],
                }))}
                stacked
                x={dayLabel}
              />
              <ChartLegend
                className="justify-center"
                items={series.map(({ id, label }, index) => ({
                  color: chartColor(index),
                  id,
                  label,
                }))}
              />
            </div>
          ) : null}
          {rows.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{grouping?.label ?? labels.columnName}</TableHead>
                  <TableHead>{labels.columnQuantity}</TableHead>
                  <TableHead>{labels.columnIncluded}</TableHead>
                  <TableHead>{labels.columnOnDemand}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell className="tabular-nums">
                      {quantity(row.quantity, row.unit)}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {quantity(row.included, row.unit)}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {money(row.onDemandCost)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : null}
        </>
      )}
    </SettingsSection>
  )
}
