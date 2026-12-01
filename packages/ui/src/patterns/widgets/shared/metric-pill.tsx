import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement } from 'react'

/** Color of a `MetricPill`. */
export type MetricPillTone = 'muted' | 'primary' | 'success' | 'warning'

/** Props of `MetricPill`. */
export interface MetricPillProps extends Omit<ComponentProps<'span'>, 'ref'> {
  /** Element to render; use `li` inside a list. Defaults to `span`. */
  as?: 'li' | 'span'
  /** Background and icon color. Defaults to `muted`. */
  tone?: MetricPillTone
}

const tones: Record<MetricPillTone, string> = {
  muted: 'bg-muted text-muted-foreground',
  primary: 'bg-primary/10 [&>svg]:text-primary',
  success: 'bg-success/15 [&>svg]:text-success-foreground',
  warning: 'bg-warning/15 [&>svg]:text-warning-foreground',
}

/** Small rounded pill that holds an icon and a figure. */
export function MetricPill({
  as: Tag = 'span',
  className,
  tone = 'muted',
  ...props
}: Readonly<MetricPillProps>): ReactElement {
  return (
    <Tag
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 font-medium text-sm tabular-nums [&>svg]:size-4 [&>svg]:shrink-0',
        tones[tone],
        className,
      )}
      data-slot="metric-pill"
      data-tone={tone}
      {...props}
    />
  )
}
