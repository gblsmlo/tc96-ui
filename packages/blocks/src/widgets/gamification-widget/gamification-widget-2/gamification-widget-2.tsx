import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { ReactElement } from 'react'
import {
  clampRatio,
  ProgressRing,
} from '@tc96/patterns/widgets/shared/progress-ring'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import type { XpProgress } from '../shared/types'
import { XpMeter } from '../shared/xp-meter'
import { GamificationWidget2Skeleton } from './gamification-widget-2-skeleton'
import { defaultGamificationWidget2Labels } from './labels'
import type {
  GamificationWidget2Labels,
  GamificationWidget2Props,
} from './types'

const defaultFormat: AmountFormatOptions = {
  maximumFractionDigits: 0,
  style: 'decimal',
}

function LevelSummary({
  format: formatProp,
  labels,
  level,
  xp,
}: Readonly<{
  format: AmountFormatOptions
  labels: GamificationWidget2Labels
  level: number
  xp: XpProgress
}>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const nextLevel = level + 1
  const remaining = Math.max(xp.target - xp.current, 0)

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
      <ProgressRing
        className="size-28"
        ratio={clampRatio(xp.current, xp.target)}
        strokeWidth={8}
      >
        <span className="text-muted-foreground text-xs uppercase tracking-widest">
          {labels.ring}
        </span>
        <span className={widgetValueClassName.comfortable}>{level}</span>
      </ProgressRing>
      <div className="grid w-full min-w-0 flex-1 gap-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-semibold text-lg tracking-tight">
            {labels.level(level)}
          </p>
          <p className="text-muted-foreground text-sm tabular-nums">
            {labels.total(formatAmount(xp.total, format))}
          </p>
        </div>
        <XpMeter
          aria-label={labels.meter(nextLevel)}
          current={xp.current}
          target={xp.target}
        />
        <p className="text-muted-foreground text-sm">
          {labels.remaining(formatAmount(remaining, format), nextLevel)}
        </p>
      </div>
    </div>
  )
}

/** Card with the current level, a progress ring and the XP left for the next level. */
export function GamificationWidget2({
  action,
  className,
  error,
  format: formatProp,
  labels: labelsProp,
  level,
  onRetry,
  pending,
  title,
  xp,
  ...props
}: Readonly<GamificationWidget2Props>): ReactElement {
  const format = useLocaleFormat(formatProp ?? defaultFormat)
  const labels = { ...defaultGamificationWidget2Labels, ...labelsProp }
  const loaded = level !== undefined && xp !== undefined

  return (
    <Widget
      action={action}
      className={className}
      data-widget="level"
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending || (!error && !loaded)}
      skeleton={<GamificationWidget2Skeleton />}
      title={title}
      {...props}
    >
      {loaded ? (
        <LevelSummary format={format} labels={labels} level={level} xp={xp} />
      ) : null}
    </Widget>
  )
}
