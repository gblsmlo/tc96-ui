'use client'

import type { FlowConnection } from '@tc96/ui/patterns/flow/canvas/core'
import type { ReactElement } from 'react'
import { FlowConfirmDialog } from './flow-confirm-dialog'
import type { FlowPageLabels } from './types'

export interface FlowDeleteDialogProps {
  /** Edges, to count those the deletion removes. */
  connections: readonly FlowConnection[]
  /** Resolved page labels. */
  labels: FlowPageLabels
  /** Called with the step id after the confirmation. */
  onDelete: (stepId: string) => void
  /** Called with `null` when the dialog closes. */
  onPendingDeleteChange: (stepId: string | null) => void
  /** Id of the step waiting for confirmation; `null` keeps the dialog closed. */
  pendingDelete: string | null
  /** Name of that step, shown in the dialog. */
  stepName: string
}

/** Confirmation of a step deletion that tells how many connections go with it. Composes `FlowConfirmDialog`. It deletes nothing: the caller handles `onDelete`. */
export function FlowDeleteDialog({
  connections,
  labels,
  onDelete,
  onPendingDeleteChange,
  pendingDelete,
  stepName,
}: Readonly<FlowDeleteDialogProps>): ReactElement {
  return (
    <FlowConfirmDialog
      cancelLabel={labels.cancel}
      confirmLabel={labels.deleteConfirm}
      description={labels.deleteDialogDescription(
        stepName,
        connections.filter(
          (connection) =>
            connection.source === pendingDelete ||
            connection.target === pendingDelete,
        ).length,
      )}
      onConfirm={() => {
        if (pendingDelete) onDelete(pendingDelete)
      }}
      onOpenChange={(open) => {
        if (!open) onPendingDeleteChange(null)
      }}
      open={pendingDelete !== null}
      title={labels.deleteDialogTitle(stepName)}
    />
  )
}
