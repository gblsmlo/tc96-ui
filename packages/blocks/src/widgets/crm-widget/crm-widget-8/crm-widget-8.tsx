'use client'

import { ChatCircleIcon, FunnelSimpleIcon } from '@phosphor-icons/react'
import { formatAmount } from '@tc96/core/helpers/format'
import { BarChart } from '@tc96/patterns/charts/bar-chart'
import { ChartLegend } from '@tc96/patterns/charts/chart-legend'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import { ContactFigures } from '../shared/contact-figures'
import { CrmWidget8Skeleton } from './crm-widget-8-skeleton'
import { defaultCrmWidget8Labels } from './labels'
import type { CrmWidget8Kind, CrmWidget8Period, CrmWidget8Props } from './types'

const kinds: readonly { color: string; id: CrmWidget8Kind }[] = [
  { color: 'var(--chart-1)', id: 'calls' },
  { color: 'var(--chart-2)', id: 'messages' },
  { color: 'var(--chart-3)', id: 'meetings' },
  { color: 'var(--chart-4)', id: 'tasks' },
]

const periodLabel = (period: CrmWidget8Period) => period.label

/** Card for the page of one contact, without the contact itself: a stacked bar chart of the interactions by period and kind (calls, messages, meetings and tasks) with a filter of kinds in the header, then a stats strip, the deals with their amounts and a button under them. The app owns `kindFilter`. */
export function CrmWidget8({
  actionIcon = <ChatCircleIcon />,
  currency,
  error,
  height = 160,
  items,
  kindFilter = [],
  labels: labelsProp,
  locale = 'en-US',
  onAction,
  onKindFilterChange,
  onRetry,
  pending,
  periods,
  stats,
  title,
  ...props
}: Readonly<CrmWidget8Props>): ReactElement {
  const labels = { ...defaultCrmWidget8Labels, ...labelsProp }
  const filtered = kindFilter.length > 0
  const series = kinds
    .filter(({ id }) => !filtered || kindFilter.includes(id))
    .map(({ color, id }) => ({
      color,
      id,
      label: labels[id],
      value: (period: CrmWidget8Period) => period[id],
    }))
  const hasInteractions = periods.some((period) =>
    series.some((kind) => kind.value(period) > 0),
  )

  return (
    <Widget
      action={
        onKindFilterChange ? (
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={
                    filtered
                      ? labels.activeFilters(kindFilter.length)
                      : labels.filter
                  }
                  size={filtered ? 'sm' : 'icon-sm'}
                  variant="ghost"
                />
              }
            >
              <FunnelSimpleIcon aria-hidden="true" />
              {filtered ? (
                <Badge aria-hidden="true">{kindFilter.length}</Badge>
              ) : null}
            </MenuTrigger>
            <MenuPopup align="end">
              {kinds.map(({ id }) => (
                <MenuCheckboxItem
                  checked={kindFilter.includes(id)}
                  key={id}
                  onCheckedChange={(checked) =>
                    onKindFilterChange(
                      kinds
                        .map((kind) => kind.id)
                        .filter((other) =>
                          other === id ? checked : kindFilter.includes(other),
                        ),
                    )
                  }
                >
                  {labels[id]}
                </MenuCheckboxItem>
              ))}
              <MenuSeparator />
              <MenuItem
                disabled={!filtered}
                onClick={() => onKindFilterChange([])}
              >
                {labels.clearFilters}
              </MenuItem>
            </MenuPopup>
          </Menu>
        ) : null
      }
      data-widget="contact-relationship"
      density="medium"
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<CrmWidget8Skeleton />}
      title={title}
      {...props}
    >
      {hasInteractions ? (
        <div className="grid min-w-0 gap-3">
          <BarChart
            ariaLabel={labels.chart}
            data={periods}
            formatValue={(count) =>
              formatAmount(count, {
                locale,
                maximumFractionDigits: 0,
                style: 'decimal',
              })
            }
            height={height}
            series={series}
            showValueAxis={false}
            stacked
            x={periodLabel}
          />
          <ChartLegend
            items={series.map(({ color, id, label }) => ({ color, id, label }))}
            layout="row"
          />
        </div>
      ) : (
        <p className={widgetTextClassName.label}>{labels.empty}</p>
      )}
      <ContactFigures
        currency={currency}
        items={items}
        labels={labels}
        locale={locale}
        stats={stats}
      />
      <Button onClick={onAction}>
        {actionIcon}
        {labels.action}
      </Button>
    </Widget>
  )
}
