import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import type { DashboardHeaderLabels, DashboardHeaderProps } from './types'

export interface DashboardHeaderComponentProps extends DashboardHeaderProps {
  /**
   * Strings of the header: title, description and the labels of the period
   * select and export button.
   */
  labels: DashboardHeaderLabels
  /** Whether the export button is rendered. */
  showExport?: boolean
}

/** Header with title, description, period select and export button. */
export function DashboardHeader({
  labels,
  onExport,
  onPeriodChange,
  period,
  periodOptions,
  showExport = true,
}: Readonly<DashboardHeaderComponentProps>) {
  const hasPeriod =
    onPeriodChange !== undefined &&
    period !== undefined &&
    periodOptions !== undefined &&
    periodOptions.length > 0

  return (
    <header
      className="flex flex-wrap items-end justify-between gap-4"
      data-slot="dashboard-header"
    >
      <div className="grid min-w-0 gap-1.5">
        <h2 className="font-semibold text-lg">{labels.title}</h2>
        {labels.description ? (
          <p className="text-muted-foreground text-sm">{labels.description}</p>
        ) : null}
      </div>
      {hasPeriod || (onExport && showExport) ? (
        <div className="flex flex-wrap items-center gap-2">
          {hasPeriod ? (
            <Select
              items={periodOptions}
              onValueChange={(next) => {
                if (next) onPeriodChange(next)
              }}
              value={period}
            >
              <SelectTrigger aria-label={labels.period} className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectPopup>
                {periodOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          ) : null}
          {onExport && showExport ? (
            <Button onClick={onExport} size="sm" variant="outline">
              <DownloadSimpleIcon aria-hidden="true" />
              {labels.export}
            </Button>
          ) : null}
        </div>
      ) : null}
    </header>
  )
}
