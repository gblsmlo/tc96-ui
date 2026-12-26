import { FireIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetValueClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { GamificationWidget6Skeleton } from './gamification-widget-6-skeleton'
import { defaultGamificationWidget6Labels } from './labels'
import type { GamificationWidget6Props } from './types'

/** Card with the streak count and the days of the week. */
export function GamificationWidget6({
  action,
  className,
  color = 'var(--warning-foreground)',
  days,
  error,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  week,
  ...props
}: Readonly<GamificationWidget6Props>): ReactElement {
  const labels = { ...defaultGamificationWidget6Labels, ...labelsProp }

  return (
    <Widget
      action={action}
      empty={week.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<GamificationWidget6Skeleton />}
      title={title}
      className={className}
      data-widget="streak"
      {...props}
    >
      <div className="flex items-center gap-3">
        <IconFrame color={color} shape="rounded" size="lg">
          <FireIcon aria-hidden="true" />
        </IconFrame>
        <div className="grid gap-0.5">
          <span className={widgetValueClassName.comfortable}>{days}</span>
          <span className="text-muted-foreground text-sm">
            {labels.days(days)}
          </span>
        </div>
      </div>
      <div className="grid gap-3">
        <p className="text-muted-foreground text-xs">{labels.week}</p>
        <ol
          aria-label={labels.list}
          className="grid grid-cols-7 gap-2"
          data-slot="streak-week"
        >
          {week.map((day) => (
            <li
              className="flex flex-col items-center gap-1.5"
              data-active={day.active ? 'true' : undefined}
              data-today={day.today ? 'true' : undefined}
              key={day.id}
            >
              {day.active ? (
                <IconFrame
                  className={cn(
                    day.today &&
                      'ring-2 ring-ring ring-offset-2 ring-offset-card',
                  )}
                  color={color}
                  shape="rounded"
                >
                  <FireIcon aria-hidden="true" />
                </IconFrame>
              ) : (
                <IconFrame
                  className={cn(
                    'border border-input border-dashed text-muted-foreground',
                    day.today &&
                      'ring-2 ring-ring ring-offset-2 ring-offset-card',
                  )}
                  shape="rounded"
                  variant="plain"
                >
                  <FireIcon aria-hidden="true" className="opacity-40" />
                </IconFrame>
              )}
              <span className="text-muted-foreground text-xs">{day.label}</span>
              <span className="sr-only">
                {day.today ? `, ${labels.today}` : ''}:{' '}
                {day.active ? labels.active : labels.inactive}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Widget>
  )
}
