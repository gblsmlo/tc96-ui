import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@tc96/primitives/alert-dialog'
import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'

export interface FlowConfirmDialogProps {
  /** Text of the cancel button. */
  cancelLabel: string
  /** Text of the destructive confirm button. */
  confirmLabel: string
  /** Body of the dialog. */
  description: string
  /** Called when the user confirms. */
  onConfirm: () => void
  /** Called when the dialog opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Whether the dialog is open. */
  open: boolean
  /** Heading of the dialog. */
  title: string
}

/** Confirmation `AlertDialog` with a cancel button and a destructive confirm button. Never decides what the confirmation does: the caller handles `onConfirm`. */
export function FlowConfirmDialog({
  cancelLabel,
  confirmLabel,
  description,
  onConfirm,
  onOpenChange,
  open,
  title,
}: Readonly<FlowConfirmDialogProps>): ReactElement {
  return (
    <AlertDialog onOpenChange={onOpenChange} open={open}>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" />}>
            {cancelLabel}
          </AlertDialogClose>
          <AlertDialogClose
            render={<Button onClick={onConfirm} variant="destructive" />}
          >
            {confirmLabel}
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  )
}
