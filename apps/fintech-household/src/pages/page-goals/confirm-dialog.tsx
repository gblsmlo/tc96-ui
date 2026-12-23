import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  Button,
  Text,
} from '@tc96/ui/web'

interface ConfirmDialogProps {
  action: string
  description: string
  error: string | undefined
  onClose: () => void
  onConfirm: () => void
  pending: boolean
  title: string
}

export function ConfirmDialog({
  action,
  description,
  error,
  onClose,
  onConfirm,
  pending,
  title,
}: Readonly<ConfirmDialogProps>) {
  return (
    <AlertDialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
          {error ? (
            <Text foreground="destructive" role="alert" size="sm">
              {error}
            </Text>
          ) : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
            Cancelar
          </AlertDialogClose>
          <Button
            disabled={pending}
            onClick={onConfirm}
            size="sm"
            variant="destructive"
          >
            {action}
          </Button>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  )
}
