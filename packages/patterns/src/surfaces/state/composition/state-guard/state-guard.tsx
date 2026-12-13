import { Spinner } from '@tc96/primitives/spinner'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import type { StateGuardProps } from '../../core'
import { StateSurface } from '../state-surface/index'

/**
 * Mounts its children only when the state is `data`, shows a loading block in `loading` and a `StateSurface` of the matching kind otherwise. The consumer owns the state; children unmount when the state leaves `data`, so state that must survive lives above the guard.
 */
export function StateGuard(props: StateGuardProps): ReactNode {
  if (props.state === 'data') {
    return props.children
  }

  if (props.state === 'loading') {
    const { className, description, title } = props.surface

    return (
      <output
        className={cn(
          'flex flex-col items-center justify-center gap-2 p-8 text-center',
          className,
        )}
        data-slot="state-guard-loading"
      >
        <span className="text-muted-foreground">
          <Spinner aria-hidden="true" className="size-5" />
        </span>
        <p className="font-medium text-sm">{title}</p>
        {description ? (
          <p className="max-w-md text-muted-foreground text-sm">
            {description}
          </p>
        ) : null}
      </output>
    )
  }

  return <StateSurface kind={props.state} {...props.surface} />
}
