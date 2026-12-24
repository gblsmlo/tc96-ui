'use client'

import { CaretDownIcon } from '@phosphor-icons/react'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { Children, type ReactElement, type ReactNode, useId } from 'react'
import type { SettingsCollapsedProps } from '../../core'

const rootClassName = 'my-1 flex flex-col first:mt-4 last:mb-4'

function SettingsCollapsedHeader({
  actions,
  heading,
}: Readonly<{ actions?: ReactNode; heading: ReactNode }>) {
  return (
    <header className="flex min-h-10 items-center justify-between gap-2 rounded-lg bg-muted/80 px-3">
      <Text
        className="min-w-0 flex-1"
        foreground="muted"
        render={heading as ReactElement}
        size="sm"
        weight="medium"
      />
      {actions ? (
        <div
          className="ms-3 flex shrink-0 items-center gap-2"
          data-slot="settings-collapsed-actions"
        >
          {actions}
        </div>
      ) : null}
    </header>
  )
}

/**
 * A named `section` with a muted header that expands its content. `actions` sits beside the trigger, so it stays visible while the group is closed and never toggles it. Starts open unless `defaultOpen` or `open` says otherwise. With no content the header has no chevron and does not toggle; with `nested` the content lines up under the title and the actions, for an item and its subitems.
 */
export function SettingsCollapsed({
  actions,
  children,
  className,
  defaultOpen = true,
  nested = false,
  onOpenChange,
  open,
  title,
}: Readonly<SettingsCollapsedProps>): ReactElement {
  const titleId = `settings-collapsed-title-${useId()}`

  if (Children.toArray(children).length === 0) {
    return (
      <section
        aria-labelledby={titleId}
        className={cn(rootClassName, className)}
        data-slot="settings-collapsed"
      >
        <SettingsCollapsedHeader
          actions={actions}
          heading={
            <h2
              className="flex min-h-10 min-w-0 items-center gap-2"
              data-slot="settings-collapsed-title"
              id={titleId}
            >
              <span aria-hidden="true" className="size-4 shrink-0" />
              <span className="min-w-0 break-words">{title}</span>
            </h2>
          }
        />
      </section>
    )
  }

  return (
    <Collapsible
      aria-labelledby={titleId}
      className={cn(rootClassName, className)}
      data-slot="settings-collapsed"
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      open={open}
      render={<section />}
    >
      <SettingsCollapsedHeader
        actions={actions}
        heading={
          <h2 data-slot="settings-collapsed-title" id={titleId}>
            <CollapsibleTrigger className="group/trigger flex min-h-10 w-full min-w-0 items-center gap-2 rounded-lg text-start outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background">
              <CaretDownIcon
                aria-hidden="true"
                className="size-4 shrink-0 -rotate-90 transition-transform group-data-panel-open/trigger:rotate-0"
              />
              <span className="min-w-0 break-words">{title}</span>
            </CollapsibleTrigger>
          </h2>
        }
      />
      <CollapsiblePanel>
        <div
          className={cn(
            'flex flex-col [&_[data-slot=settings-row]]:py-1',
            nested && 'ps-9 pe-3',
          )}
          data-slot="settings-collapsed-items"
        >
          {children}
        </div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
