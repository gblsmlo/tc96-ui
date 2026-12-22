import { FireIcon } from '@phosphor-icons/react'
import { CardPanel } from '@tc96/primitives/card'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'
import type { StreakDay } from './types'

/** Props of `StreakWidget`. */
export interface StreakWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Screen reader text of an active day. Defaults to `estudou`. */
  activeLabel?: string
  /**
   * Color of the icon and of the active days. Defaults to `var(--warning-
   * foreground)`.
   */
  color?: string
  /** Days in a row. */
  days: number
  /**
   * Text after the streak; receives the days. Defaults to `dia seguido` or
   * `dias seguidos`.
   */
  daysLabel?: (days: number) => ReactNode
  /** Screen reader text of an inactive day. Defaults to `sem estudo`. */
  inactiveLabel?: string
  /** Accessible name of the week list. Defaults to `Dias de estudo`. */
  listLabel?: string
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Screen reader text of the current day. Defaults to `hoje`. */
  todayLabel?: string
  /** Days of the week in display order. */
  week: readonly StreakDay[]
  /** Caption above the week. Defaults to `Últimos 7 dias`. */
  weekLabel?: ReactNode
}

/** Card with the streak count and the days of the week. */
export function StreakWidget({
  action,
  activeLabel = 'estudou',
  className,
  color = 'var(--warning-foreground)',
  days,
  daysLabel = (value) => (value === 1 ? 'dia seguido' : 'dias seguidos'),
  inactiveLabel = 'sem estudo',
  listLabel = 'Dias de estudo',
  title,
  todayLabel = 'hoje',
  week,
  weekLabel = 'Últimos 7 dias',
  ...props
}: Readonly<StreakWidgetProps>): ReactElement {
  const titleId = useId()

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="streak"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel className="grid gap-5">
        <div className="flex items-center gap-3">
          <IconFrame color={color} size="lg">
            <FireIcon aria-hidden="true" />
          </IconFrame>
          <div className="grid gap-0.5">
            <span className="font-medium text-4xl leading-tight tabular-nums tracking-tight">
              {days}
            </span>
            <span className="text-muted-foreground text-sm">
              {daysLabel(days)}
            </span>
          </div>
        </div>
        <div className="grid gap-3">
          <p className="text-muted-foreground text-xs">{weekLabel}</p>
          <ol
            aria-label={listLabel}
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
                    variant="plain"
                  >
                    <FireIcon aria-hidden="true" className="opacity-40" />
                  </IconFrame>
                )}
                <span className="text-muted-foreground text-xs">
                  {day.label}
                </span>
                <span className="sr-only">
                  {day.today ? `, ${todayLabel}` : ''}:{' '}
                  {day.active ? activeLabel : inactiveLabel}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </CardPanel>
    </WidgetShell>
  )
}
