'use client'

import { Card } from '@tc96/primitives/card'
import { Collapsible, CollapsiblePanel } from '@tc96/primitives/collapsible'
import { type ComponentProps, type ReactElement, type Ref, useId } from 'react'
import type { RecordGroupProps, RecordGroupVariant } from '../core'
import { isShown } from '../lib/is-shown'
import {
  recordGroupClassName,
  recordGroupPanelClassName,
  recordGroupShellClassName,
} from '../lib/variants'
import {
  RecordGroupHeader,
  type RecordGroupHeaderProps,
} from './record-group-header'

export interface RecordGroupShellProps
  extends
    Omit<ComponentProps<'section'>, 'ref' | 'title'>,
    Pick<
      RecordGroupHeaderProps,
      | 'actions'
      | 'actionsAlign'
      | 'actionsOnHover'
      | 'chevron'
      | 'count'
      | 'meta'
      | 'title'
      | 'wrap'
    > {
  collapsible: boolean
  /** Keeps the body mounted while closed, for a body that holds what the user is writing. */
  keepMounted?: boolean
  onOpenChange: NonNullable<RecordGroupProps['onOpenChange']>
  open: boolean
  ref?: Ref<HTMLElement>
  variant: RecordGroupVariant
}

/** The frame of a record group around any body: the `section` named by its title, the surface, the header and the collapse. It draws nothing inside the body. */
export function RecordGroupShell({
  actions,
  actionsAlign,
  actionsOnHover,
  chevron,
  children,
  className,
  collapsible,
  count,
  keepMounted,
  meta,
  onOpenChange,
  open,
  ref,
  title,
  variant,
  wrap,
  ...props
}: Readonly<RecordGroupShellProps>): ReactElement {
  const titleId = `record-group-title-${useId()}`
  const section = {
    'aria-labelledby': isShown(title) ? titleId : undefined,
    className: recordGroupClassName(variant, className),
    'data-slot': 'record-group',
    'data-variant': variant,
    ...props,
  }
  const panelClassName = recordGroupPanelClassName(variant)

  const content = (
    <>
      <RecordGroupHeader
        actions={actions}
        actionsAlign={actionsAlign}
        actionsOnHover={actionsOnHover}
        chevron={chevron}
        collapsible={collapsible}
        count={count}
        meta={meta}
        title={title}
        titleId={titleId}
        variant={variant}
        wrap={wrap}
      />
      {collapsible ? (
        <CollapsiblePanel
          className={panelClassName}
          inert={!open}
          keepMounted={keepMounted}
        >
          {children}
        </CollapsiblePanel>
      ) : (
        <div className={panelClassName}>{children}</div>
      )}
    </>
  )

  const surface =
    variant === 'card' ? (
      <Card className={recordGroupShellClassName}>{content}</Card>
    ) : (
      content
    )

  if (!collapsible)
    return (
      <section {...section} ref={ref}>
        {surface}
      </section>
    )

  return (
    <Collapsible
      onOpenChange={onOpenChange}
      open={open}
      render={<section {...section} ref={ref} />}
    >
      {surface}
    </Collapsible>
  )
}
