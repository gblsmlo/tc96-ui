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
import type { DeleteScope } from '../../api/transactions.ts'
import type { Transaction } from '../../domain/types.ts'

interface DeleteDialogProps {
  error: string | null
  onClose: () => void
  onDelete: (scope: DeleteScope) => void
  pending: boolean
  transaction: Transaction
}

export function DeleteDialog({
  error,
  onClose,
  onDelete,
  pending,
  transaction,
}: Readonly<DeleteDialogProps>) {
  const series = Boolean(transaction.installment) || transaction.recurring

  return (
    <AlertDialog
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir “{transaction.title}”?</AlertDialogTitle>
          <AlertDialogDescription>
            {series
              ? 'Esta transação se repete. Escolha o que excluir. Não dá para desfazer.'
              : 'Não dá para desfazer.'}
          </AlertDialogDescription>
          {error ? (
            <Text foreground="destructive" role="alert" size="sm">
              {error}
            </Text>
          ) : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>
            Cancelar
          </AlertDialogClose>
          {series ? (
            <>
              <Button
                disabled={pending}
                onClick={() => onDelete('one')}
                variant="destructive-outline"
              >
                Só esta
              </Button>
              <Button
                disabled={pending}
                onClick={() => onDelete('next')}
                variant="destructive"
              >
                Esta e as próximas
              </Button>
            </>
          ) : (
            <Button
              loading={pending}
              onClick={() => onDelete('one')}
              variant="destructive"
            >
              Excluir
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  )
}
