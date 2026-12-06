import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { ActivityComposerProps } from '../../core'

/** The writing row at the end of the feed: a 32px leading track for the avatar of who writes and the field and actions beside it, under a top border. It sends nothing; pass a `form` through `render` to make it one. */
export function ActivityComposer({
  children,
  className,
  leading,
  render,
  ...props
}: Readonly<ActivityComposerProps>): ReactElement {
  const defaultProps = {
    children: (
      <>
        <div
          className="flex h-8 items-center justify-center [--avatar-size:--spacing(8)]"
          data-slot="activity-composer-leading"
        >
          {leading}
        </div>
        <div className="min-w-0" data-slot="activity-composer-content">
          {children}
        </div>
      </>
    ),
    className: cn(
      'grid grid-cols-[--spacing(8)_minmax(0,1fr)] gap-x-3 border-t pt-3',
      className,
    ),
    'data-slot': 'activity-composer',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}
