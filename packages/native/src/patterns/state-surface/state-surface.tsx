import {
  type StateSurfaceContractKind,
  stateSurfaceKindRoles,
} from '@tc96/core/contracts/state-surface'
import type * as React from 'react'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  type EmptyProps,
  EmptyTitle,
} from '../../components/empty'
import { IconTile } from '../../internal/icon-tile'
import { TextClassContext } from '../../internal/text-class-context'

export interface StateSurfaceProps extends Omit<EmptyProps, 'children'> {
  /** Buttons in a row under the text. */
  actions?: React.ReactNode
  description: React.ReactNode
  /** An icon, drawn in a frame above the title. Without it there is no frame. A `Text` with `foreground="inherit"` takes the color of the kind. */
  icon?: React.ReactNode
  /** Why the data is not there. It sets the role and the color of the frame. */
  kind: StateSurfaceContractKind
  title: React.ReactNode
}

/**
 * The surface shown in place of data: nothing yet, no result, an error, no permission or not found.
 * The title and the description are read as one message, which Android announces when it appears.
 */
export function StateSurface({
  actions,
  description,
  icon,
  kind,
  title,
  ...props
}: StateSurfaceProps): React.ReactElement {
  const role = stateSurfaceKindRoles[kind]

  return (
    <Empty {...props}>
      <EmptyHeader
        accessible
        aria-live={role === 'alert' ? 'assertive' : 'polite'}
        role={role}
      >
        {icon ? (
          <EmptyMedia>
            <IconTile
              className={
                role === 'alert'
                  ? 'size-14 bg-destructive/8'
                  : 'size-14 bg-muted/60'
              }
            >
              <TextClassContext.Provider
                value={
                  role === 'alert' ? 'text-destructive' : 'text-foreground'
                }
              >
                {icon}
              </TextClassContext.Provider>
            </IconTile>
          </EmptyMedia>
        ) : null}
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {actions ? (
        <EmptyContent className="flex-row flex-wrap justify-center gap-2">
          {actions}
        </EmptyContent>
      ) : null}
    </Empty>
  )
}
