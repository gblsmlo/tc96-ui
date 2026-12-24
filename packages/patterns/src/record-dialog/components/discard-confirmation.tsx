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
import type { RecordDialogTexts } from '../lib/record-dialog-schema'

interface DiscardConfirmationProps {
  onDiscard: () => void
  onOpenChange: (open: boolean) => void
  open: boolean
  texts: RecordDialogTexts
}

export function DiscardConfirmation({
  onDiscard,
  onOpenChange,
  open,
  texts,
}: Readonly<DiscardConfirmationProps>) {
  return (
    <AlertDialog onOpenChange={onOpenChange} open={open}>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>{texts.discardTitle}</AlertDialogTitle>
          {texts.discardDescription ? (
            <AlertDialogDescription>
              {texts.discardDescription}
            </AlertDialogDescription>
          ) : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
            {texts.discardCancel}
          </AlertDialogClose>
          <AlertDialogClose
            onClick={onDiscard}
            render={<Button size="sm" variant="destructive" />}
          >
            {texts.discardConfirm}
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  )
}
