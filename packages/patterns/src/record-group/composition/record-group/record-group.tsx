'use client'

import type { ReactElement } from 'react'
import { RecordGroupBody } from '../../components/record-group-body'
import { RecordGroupShell } from '../../components/record-group-shell'
import type { RecordGroupProps } from '../../core'
import { useRecordGroupOpen } from '../../hooks/use-record-group-open'
import { isShown } from '../../lib/is-shown'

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
  const [open, setOpen] = useRecordGroupOpen({
    defaultOpen,
    empty,
    onOpenChange,
    open: openProp,
  })

  return (
    <RecordGroupShell
      actions={actions}
      actionsAlign={actionsAlign}
      actionsOnHover={actionsOnHover}
      aria-busy={loading || undefined}
      chevron={chevron}
      className={className}
      collapsible={collapsible}
      count={loading ? undefined : count}
      data-empty={empty ? 'true' : undefined}
      onOpenChange={setOpen}
      open={open}
      title={title}
      variant={variant}
    >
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
    </RecordGroupShell>
  )
}
