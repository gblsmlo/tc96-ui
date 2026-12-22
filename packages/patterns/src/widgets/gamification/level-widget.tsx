import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { clampRatio, ProgressRing } from '../shared/progress-ring'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'
import type { XpProgress } from './types'
import { XpMeter } from './xp-meter'

/** Props of `LevelWidget`. */
export interface LevelWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Intl formatting options for the XP numbers. Defaults to a whole number. */
  format?: AmountFormatOptions
  /** Current level. */
  level: number
  /** Text for the current level; receives the level. Defaults to `Nível N`. */
  levelLabel?: (level: number) => ReactNode
  /**
   * Accessible name of the XP meter; receives the next level. Defaults to
   * `Progresso para o nível N`.
   */
  meterLabel?: (nextLevel: number) => string
  /**
   * Text for the XP left; receives the formatted XP and the next level.
   * Defaults to `Faltam N XP para o nível M.`
   */
  remainingLabel?: (remaining: string, nextLevel: number) => ReactNode
  /** Caption inside the ring. Defaults to `Nível`. */
  ringLabel?: ReactNode
  /** Card heading; also names the card region. */
  title: ReactNode
  /**
   * Text for the total XP; receives the formatted total. Defaults to `N XP no
   * total`.
   */
  totalLabel?: (total: string) => ReactNode
  /** XP of the current level and in total. */
  xp: XpProgress
}

const defaultFormat: AmountFormatOptions = {
  maximumFractionDigits: 0,
  style: 'decimal',
}

/**
 * Card with the current level, a progress ring and the XP left for the next
 * level.
 */
export function LevelWidget({
  action,
  className,
  format = defaultFormat,
  level,
  levelLabel = (value) => `Nível ${value}`,
  meterLabel = (next) => `Progresso para o nível ${next}`,
  remainingLabel = (remaining, next) => (
    <>
      Faltam <span className="font-medium text-foreground">{remaining} XP</span>{' '}
      para o nível {next}.
    </>
  ),
  ringLabel = 'Nível',
  title,
  totalLabel = (total) => `${total} XP no total`,
  xp,
  ...props
}: Readonly<LevelWidgetProps>): ReactElement {
  const titleId = useId()
  const nextLevel = level + 1
  const remaining = Math.max(xp.target - xp.current, 0)

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="level"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
          <ProgressRing
            className="size-28"
            ratio={clampRatio(xp.current, xp.target)}
            strokeWidth={8}
          >
            <span className="text-muted-foreground text-xs uppercase tracking-widest">
              {ringLabel}
            </span>
            <span className="font-medium text-4xl leading-tight tabular-nums tracking-tight">
              {level}
            </span>
          </ProgressRing>
          <div className="grid w-full min-w-0 flex-1 gap-3">
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-semibold text-lg tracking-tight">
                {levelLabel(level)}
              </p>
              <p className="text-muted-foreground text-sm tabular-nums">
                {totalLabel(formatAmount(xp.total, format))}
              </p>
            </div>
            <XpMeter
              aria-label={meterLabel(nextLevel)}
              current={xp.current}
              target={xp.target}
            />
            <p className="text-muted-foreground text-sm">
              {remainingLabel(formatAmount(remaining, format), nextLevel)}
            </p>
          </div>
        </div>
      </CardPanel>
    </WidgetShell>
  )
}
