import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { FireIcon, TrophyIcon } from '@phosphor-icons/react'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import type { ReactElement } from 'react'
import { MetricPill } from '../../shared/metric-pill'
import {
  clampRatio,
  ProgressRing,
} from '@tc96/patterns/widgets/shared/progress-ring'
import { InlineLoadState } from '../shared/inline-load-state'
import { XpMeter } from '../shared/xp-meter'
import { GamificationWidget4Skeleton } from './gamification-widget-4-skeleton'
import { defaultGamificationWidget4Labels } from './labels'
import type { GamificationWidget4Props } from './types'

const defaultFormat: AmountFormatOptions = {
  maximumFractionDigits: 0,
  style: 'decimal',
}

/** Untitled `Widget` with one row: level, XP meter, streak and achievements. */
export function GamificationWidget4({
  achievements,
  className,
  error,
  format: formatProp,
  labels: labelsProp,
  level,
  onRetry,
  pending,
  streakDays,
  xp,
  ...props
}: Readonly<GamificationWidget4Props>): ReactElement {
  const format = useLocaleFormat(formatProp ?? defaultFormat)
  const labels = { ...defaultGamificationWidget4Labels, ...labelsProp }

  return (
    <Widget
      aria-label={labels.title}
      className={className}
      data-widget="progress-hud"
      density="compact"
      {...props}
    >
      <div className="flex items-center gap-3">
        {pending || error || level === undefined || !xp ? (
          <InlineLoadState
            error={!pending && error}
            labels={labels}
            onRetry={onRetry}
            skeleton={<GamificationWidget4Skeleton />}
          />
        ) : (
          <>
            <ProgressRing
              className="size-10"
              ratio={clampRatio(xp.current, xp.target)}
            >
              <span className="font-semibold text-sm tabular-nums">
                {level}
              </span>
            </ProgressRing>
            <div className="grid min-w-24 flex-1 gap-1">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium">{labels.level(level)}</span>
                <span className="text-muted-foreground tabular-nums">
                  {formatAmount(xp.current, format)}/
                  {formatAmount(xp.target, format)} XP
                </span>
              </div>
              <XpMeter
                aria-label={labels.meter(level + 1)}
                className="w-full"
                current={xp.current}
                target={xp.target}
              />
            </div>
            {streakDays === undefined ? null : (
              <MetricPill
                className="shrink-0"
                data-slot="hud-streak"
                tone="warning"
              >
                <FireIcon aria-hidden="true" />
                {streakDays}
                <span className="sr-only"> {labels.streak(streakDays)}</span>
              </MetricPill>
            )}
            {achievements ? (
              <MetricPill
                className="shrink-0"
                data-slot="hud-achievements"
                tone="primary"
              >
                <TrophyIcon aria-hidden="true" />
                {achievements.unlocked}/{achievements.total}
                <span className="sr-only"> {labels.achievements}</span>
              </MetricPill>
            ) : null}
          </>
        )}
      </div>
    </Widget>
  )
}
