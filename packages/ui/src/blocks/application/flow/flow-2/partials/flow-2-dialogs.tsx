'use client'

import type { FlowConnection } from '@tc96/ui/patterns/flow/canvas/core'
import type { ReactElement } from 'react'
import { FlowConfirmDialog } from '../../shared/flow-confirm-dialog'
import { FlowDeleteDialog } from '../../shared/flow-delete-dialog'
import type { FlowPageLabels } from '../../shared/types'
import { flow2Labels } from './flow-2-labels'

export interface Flow2DialogsProps {
  /** Whether the clear-results confirmation is open. */
  clearOpen?: boolean
  /** Edges, to count those a deletion removes. */
  connections: readonly FlowConnection[]
  /** Page labels; defaults to the agent labels. */
  labels?: FlowPageLabels
  /** Called when the clear-results dialog opens or closes. */
  onClearOpenChange?: (open: boolean) => void
  /** Called after the clear-results confirmation. */
  onClearResults?: () => void
  /** Called with the step id after the delete confirmation. */
  onDelete: (stepId: string) => void
  /** Called with `null` when the delete dialog closes. */
  onPendingDeleteChange?: (stepId: string | null) => void
  /** Id of the step waiting for delete confirmation. */
  pendingDelete?: string | null
  /** Name of that step, shown in the dialog. */
  pendingDeleteName?: string
}

/** Confirmations of `Flow2`: clear results and delete step. Composes `FlowConfirmDialog` and `FlowDeleteDialog`. */
export function Flow2Dialogs({
  clearOpen = false,
  connections,
  labels = flow2Labels,
  onClearOpenChange,
  onClearResults,
  onDelete,
  onPendingDeleteChange,
  pendingDelete = null,
  pendingDeleteName = '',
}: Readonly<Flow2DialogsProps>): ReactElement {
  return (
    <>
      <FlowConfirmDialog
        cancelLabel={labels.cancel}
        confirmLabel={labels.clearResults}
        description={labels.clearDialogDescription}
        onConfirm={() => onClearResults?.()}
        onOpenChange={(open) => onClearOpenChange?.(open)}
        open={clearOpen}
        title={labels.clearDialogTitle}
      />
      <FlowDeleteDialog
        connections={connections}
        labels={labels}
        onDelete={onDelete}
        onPendingDeleteChange={(stepId) => onPendingDeleteChange?.(stepId)}
        pendingDelete={pendingDelete}
        stepName={pendingDeleteName}
      />
    </>
  )
}
