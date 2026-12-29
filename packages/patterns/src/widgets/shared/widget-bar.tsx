import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'

/** The surface of a widget in one line, 32px tall, for the header of an app. */
export function WidgetBar({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): ReactElement {
  const defaultProps = {
    className: cn(
      'inline-flex h-8 min-w-0 max-w-full items-center gap-2 rounded-lg bg-muted ps-2.5 text-sm sm:pe-0.5',
      className,
    ),
    'data-slot': 'widget-bar',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}
