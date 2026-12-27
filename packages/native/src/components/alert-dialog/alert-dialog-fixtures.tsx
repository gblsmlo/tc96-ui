import { Button } from '../button'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  type AlertDialogProps,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog'

export interface RemoveSongDialogProps extends AlertDialogProps {
  cancel?: boolean
  description?: boolean
  onConfirm?: () => void
}

export const RemoveSongDialog = ({
  cancel = true,
  description = true,
  onConfirm,
  ...props
}: RemoveSongDialogProps) => (
  <AlertDialog {...props}>
    <AlertDialogTrigger
      render={<Button size="sm" variant="destructive-outline" />}
    >
      Remove song
    </AlertDialogTrigger>
    <AlertDialogPopup testID="popup">
      <AlertDialogHeader>
        <AlertDialogTitle>Remove this song?</AlertDialogTitle>
        {description ? (
          <AlertDialogDescription>
            Its words leave your review list. You cannot undo this.
          </AlertDialogDescription>
        ) : null}
      </AlertDialogHeader>
      <AlertDialogFooter>
        {cancel ? (
          <AlertDialogClose render={<Button variant="ghost" />}>
            Keep it
          </AlertDialogClose>
        ) : null}
        <AlertDialogClose
          onPress={onConfirm}
          render={<Button variant="destructive" />}
        >
          Remove
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogPopup>
  </AlertDialog>
)
