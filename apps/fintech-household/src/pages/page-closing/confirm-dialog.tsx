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
import type { ReactNode } from 'react'

interface ConfirmDialogProps {
  action: string
  children: ReactNode
  destructive?: boolean
  error: Error | null
  onConfirm: () => void
  onOpenChange: (open: boolean) => void
  open: boolean
  pending: boolean
  title: string
}

export function ConfirmDialog({
  action,
  children,
  destructive = false,
  error,
  onConfirm,
  onOpenChange,
  open,
  pending,
  title,
}: Readonly<ConfirmDialogProps>) {
  return (
    <AlertDialog onOpenChange={onOpenChange} open={open}>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{children}</AlertDialogDescription>
          {error ? (
            <Text foreground="destructive" role="alert" size="sm">
              {error.message}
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
            variant={destructive ? 'destructive' : 'default'}
          >
            {action}
          </Button>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  )
}
