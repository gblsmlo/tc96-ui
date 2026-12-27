'use client'

import { Card } from '@tc96/primitives/card'
import { Collapsible, CollapsiblePanel } from '@tc96/primitives/collapsible'
import { type ReactElement, type ReactNode, useId } from 'react'
import { RecordGroupBody } from '../../components/record-group-body'
import { RecordGroupHeader } from '../../components/record-group-header'
import type { RecordGroupProps, RecordGroupVariant } from '../../core'
import { useRecordGroupOpen } from '../../hooks/use-record-group-open'
import { isShown } from '../../lib/is-shown'
import {
  recordGroupClassName,
  recordGroupPanelClassName,
  recordGroupShellClassName,
} from '../../lib/variants'

function Surface({
  children,
  variant,
}: Readonly<{ children: ReactNode; variant: RecordGroupVariant }>) {
  return variant === 'card' ? (
    <Card className={recordGroupShellClassName}>{children}</Card>
  ) : (
    children
  )
}

/** A titled, collapsible `section` for one part of a record. It draws the header, the `loading`, `empty` and `error` states and the footer; the rows, items or metrics are its `children`, and the commands of the header its `actions`. Collapse is controlled with `open` or uncontrolled from `defaultOpen`. It sits inside a `RecordPreviewBody` or any column of groups. */
export function RecordGroup({
  actions,
  actionsAlign = 'between',
  actionsOnHover = false,
  chevron,
  children,
  className,
  collapsible = true,
  count,
  defaultOpen = true,
  empty: emptyProp = false,
  emptyLabel,
  error,
  footer,
  loading = false,
  loadingLabel,
  onOpenChange,
  open: openProp,
  title,
  variant = 'plain',
}: Readonly<RecordGroupProps>): ReactElement {
  const empty = emptyProp && !isShown(error)
  const titleId = `record-group-title-${useId()}`
  const [open, setOpen] = useRecordGroupOpen({
    defaultOpen,
    empty,
    onOpenChange,
    open: openProp,
  })

  const section = {
    'aria-busy': loading ? ('true' as const) : undefined,
    'aria-labelledby': isShown(title) ? titleId : undefined,
    className: recordGroupClassName(variant, className),
    'data-empty': empty ? 'true' : undefined,
    'data-slot': 'record-group',
    'data-variant': variant,
  }

  const header = (
    <RecordGroupHeader
      actions={actions}
      actionsAlign={actionsAlign}
      actionsOnHover={actionsOnHover}
      chevron={chevron}
      collapsible={collapsible}
      count={loading ? undefined : count}
      title={title}
      titleId={titleId}
      variant={variant}
    />
  )

  const body = (
    <RecordGroupBody
      empty={empty}
      emptyLabel={emptyLabel}
      error={error}
      footer={footer}
      loading={loading}
      loadingLabel={loadingLabel}
      variant={variant}
    >
      {children}
    </RecordGroupBody>
  )

  if (!collapsible)
    return (
      <section {...section}>
        <Surface variant={variant}>
          {header}
          <div className={recordGroupPanelClassName(variant)}>{body}</div>
        </Surface>
      </section>
    )

  return (
    <Collapsible
      {...section}
      onOpenChange={setOpen}
      open={open}
      render={<section />}
    >
      <Surface variant={variant}>
        {header}
        <CollapsiblePanel
          className={recordGroupPanelClassName(variant)}
          inert={!open}
        >
          {body}
        </CollapsiblePanel>
      </Surface>
    </Collapsible>
  )
}
