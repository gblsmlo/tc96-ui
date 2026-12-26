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
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@tc96/primitives/dialog'
import { Field, FieldLabel } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import { toastManager } from '@tc96/primitives/toast'
import { type FormEvent, useState } from 'react'
import type { StoredCollectionView } from './collection-storage.ts'
import type { CollectionStorage } from './use-collection-storage.ts'

export interface CollectionStorageAction {
  readonly operation?: string
  readonly savedViewId?: string | null
  readonly type: string
}

type NamedView =
  | { readonly operation: 'create' }
  | { readonly operation: 'rename'; readonly view: StoredCollectionView }

const storageActions = new Set(['savePreference', 'savedView'])

export const isStorageAction = ({ type }: CollectionStorageAction) =>
  storageActions.has(type)

const report = async (saved: Promise<void>, title: string) => {
  try {
    await saved
    toastManager.add({ title, type: 'success' })
    return true
  } catch {
    toastManager.add({
      description: 'Suas alterações continuam neste navegador.',
      title: 'Não foi possível salvar',
      type: 'error',
    })
    return false
  }
}

/** Answers the save actions of a collection: asks for the name of a view and for the confirmation of a removal, and says how each save ended. */
export function useCollectionViewActions(storage: CollectionStorage) {
  const [named, setNamed] = useState<NamedView | null>(null)
  const [removed, setRemoved] = useState<StoredCollectionView | null>(null)

  const onAction = ({
    operation,
    savedViewId,
    type,
  }: CollectionStorageAction) => {
    if (type === 'savePreference') {
      void report(storage.savePreference(), 'Preferência salva')
      return
    }
    if (operation === 'create') {
      setNamed({ operation })
      return
    }
    const view = storage.views.find(({ id }) => id === savedViewId)
    if (!view) return
    if (operation === 'rename') setNamed({ operation, view })
    if (operation === 'delete') setRemoved(view)
    if (operation === 'duplicate')
      void report(
        storage.duplicateView(view, `${view.label} (cópia)`),
        'Visualização duplicada',
      )
    if (operation === 'update')
      void report(storage.updateView(view), 'Visualização atualizada')
  }

  const saveName = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const label = String(new FormData(event.currentTarget).get('label')).trim()
    if (!named || label === '') return
    const saved = await report(
      named.operation === 'create'
        ? storage.createView(label)
        : storage.renameView(named.view, label),
      named.operation === 'create'
        ? 'Visualização salva'
        : 'Visualização renomeada',
    )
    if (saved) setNamed(null)
  }

  const dialogs = (
    <>
      <Dialog
        onOpenChange={(open) => {
          if (!open) setNamed(null)
        }}
        open={named !== null}
      >
        <DialogPopup>
          <form className="contents" onSubmit={saveName}>
            <DialogHeader>
              <DialogTitle>
                {named?.operation === 'rename'
                  ? 'Renomear visualização'
                  : 'Salvar visualização'}
              </DialogTitle>
              <DialogDescription>
                Guarda o layout, os filtros, a ordenação e o agrupamento.
              </DialogDescription>
            </DialogHeader>
            <DialogPanel>
              <Field>
                <FieldLabel>Nome</FieldLabel>
                <Input
                  autoComplete="off"
                  defaultValue={
                    named?.operation === 'rename' ? named.view.label : ''
                  }
                  name="label"
                  required
                />
              </Field>
            </DialogPanel>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost" />}>
                Cancelar
              </DialogClose>
              <Button loading={storage.saving} type="submit">
                Salvar
              </Button>
            </DialogFooter>
          </form>
        </DialogPopup>
      </Dialog>
      <AlertDialog
        onOpenChange={(open) => {
          if (!open) setRemoved(null)
        }}
        open={removed !== null}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir “{removed?.label}”?</AlertDialogTitle>
            <AlertDialogDescription>
              Os registros continuam na lista.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>
              Cancelar
            </AlertDialogClose>
            <AlertDialogClose
              onClick={() => {
                if (removed)
                  void report(
                    storage.deleteView(removed.id),
                    'Visualização excluída',
                  )
              }}
              render={<Button variant="destructive" />}
            >
              Excluir
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  )

  return { dialogs, onAction }
}
