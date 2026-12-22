import { CardPanel } from '@tc96/primitives/card'
import { MeterPrimitive } from '@tc96/primitives/meter'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { StatList, type WidgetStat } from '../shared/stat-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetTone } from '../types'

/** A label and value pair shown above the meter. */
export type RiskScoreStat = WidgetStat

/** Props of `RiskScoreWidget`. */
export interface RiskScoreWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Action in the header, such as a COSS `Button`. */
  action?: ReactNode
  /** Caption under the high end of the scale. Defaults to `Risco alto`. */
  highLabel?: ReactNode
  /** Caption under the low end of the scale. Defaults to `Risco baixo`. */
  lowLabel?: ReactNode
  /** Upper bound of the scale. Defaults to 100. */
  max?: number
  /**
   * Accessible name of the meter. Defaults to the title when it is a string,
   * else `Pontuação`.
   */
  meterLabel?: string
  /** Lower bound of the scale. Defaults to 0. */
  min?: number
  /** Current score, drawn on the scale. */
  score: number
  /** Figures shown above the meter. */
  stats?: readonly RiskScoreStat[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /**
   * Cor do trecho preenchido. O widget não interpreta a pontuação: qual faixa
   * é boa ou ruim é regra do consumidor.
   */
  tone?: WidgetTone
}

const indicatorTones: Record<WidgetTone, string> = {
  destructive: 'bg-destructive',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
}

/** Card with a striped scale that shows where a score falls. */
export function RiskScoreWidget({
  action,
  className,
  highLabel = 'Risco alto',
  lowLabel = 'Risco baixo',
  max = 100,
  meterLabel,
  min = 0,
  score,
  stats,
  title,
  tone = 'success',
  ...props
}: Readonly<RiskScoreWidgetProps>): ReactElement {
  const titleId = useId()
  const accessibleMeterLabel =
    meterLabel ?? (typeof title === 'string' ? title : 'Pontuação')

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="risk-score"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        {stats?.length ? <StatList stats={stats} /> : null}
        <MeterPrimitive.Root
          aria-label={accessibleMeterLabel}
          className="grid gap-2"
          data-slot="risk-score-meter"
          max={max}
          min={min}
          value={score}
        >
          <MeterPrimitive.Track className="relative block h-7 overflow-hidden rounded-md bg-[repeating-linear-gradient(90deg,var(--border)_0_2px,transparent_2px_5px)]">
            <MeterPrimitive.Indicator
              className={cn(
                'block h-full rounded-md transition-[width] duration-slow',
                indicatorTones[tone],
              )}
              data-tone={tone}
            />
          </MeterPrimitive.Track>
          <div className="flex justify-between gap-3 text-muted-foreground text-xs">
            <span>{lowLabel}</span>
            <span>{highLabel}</span>
          </div>
        </MeterPrimitive.Root>
      </CardPanel>
    </WidgetShell>
  )
}
