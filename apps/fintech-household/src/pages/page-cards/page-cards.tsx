import { PlusIcon } from '@phosphor-icons/react'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Grid,
  PageFrame,
  ScrollArea,
  Skeleton,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import type { Card } from '../../domain/types.ts'
import { useCanWrite } from '../../shell/session.tsx'
import { CardDialog } from './card-dialog.tsx'
import { CardTile } from './card-tile.tsx'
import { useCards } from './use-cards.ts'

const tiles = 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'

export function PageCards() {
  const canWrite = useCanWrite()
  const { archive, create, edit, query } = useCards()
  const [dialog, setDialog] = useState<{ card?: Card; open: boolean }>({
    open: false,
  })
  const [archiving, setArchiving] = useState<{ card: Card; open: boolean }>()
  const { accounts = [], cards } = query.data ?? {}
  const openCreate = () => setDialog({ open: true })

  return (
    <>
      <PageFrame
        header={
          canWrite && cards?.length ? (
            <div className="flex justify-end">
              <Button onClick={openCreate} size="sm">
                <PlusIcon aria-hidden="true" />
                Novo cartão
              </Button>
            </div>
          ) : null
        }
      >
        <ScrollArea className="min-h-0 flex-1">
          {cards ? (
            cards.length > 0 ? (
              <Grid className={tiles} gap="4">
                {cards.map((overview) => (
                  <CardTile
                    canWrite={canWrite}
                    key={overview.card.id}
                    onArchive={() => {
                      archive.reset()
                      setArchiving({ card: overview.card, open: true })
                    }}
                    onEdit={() =>
                      setDialog({ card: overview.card, open: true })
                    }
                    overview={overview}
                  />
                ))}
              </Grid>
            ) : (
              <Empty>
                <EmptyHeader>
                  <EmptyTitle>Nenhum cartão ainda</EmptyTitle>
                  <EmptyDescription>
                    {canWrite
                      ? 'Adicione o primeiro cartão para acompanhar as faturas e o limite.'
                      : 'Este workspace não tem cartões.'}
                  </EmptyDescription>
                </EmptyHeader>
                {canWrite ? (
                  <EmptyContent>
                    <Button onClick={openCreate}>
                      Adicionar o primeiro cartão
                    </Button>
                  </EmptyContent>
                ) : null}
              </Empty>
            )
          ) : query.isError ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Não foi possível carregar os cartões</EmptyTitle>
                <EmptyDescription>{query.error.message}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={() => void query.refetch()}>
                  Tentar novamente
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <output
              aria-busy="true"
              aria-label="Carregando cartões"
              className={`grid gap-4 ${tiles}`}
            >
              <Skeleton className="h-80 w-full" />
              <Skeleton className="h-80 w-full" />
            </output>
          )}
        </ScrollArea>
      </PageFrame>
      {canWrite ? (
        <CardDialog
          accounts={accounts}
          card={dialog.card}
          key={dialog.card?.id ?? 'new'}
          onOpenChange={(open) => setDialog((shown) => ({ ...shown, open }))}
          onSave={(details) =>
            dialog.card
              ? edit({ details, id: dialog.card.id })
              : create(details)
          }
          open={dialog.open}
        />
      ) : null}
      <AlertDialog
        onOpenChange={(open) =>
          setArchiving((shown) => shown && { ...shown, open })
        }
        open={archiving?.open ?? false}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Arquivar {archiving?.card.name}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              O cartão deixa de aparecer. As transações dele continuam
              registradas.
            </AlertDialogDescription>
            {archive.error ? (
              <Text foreground="destructive" role="alert" size="sm">
                {archive.error.message}
              </Text>
            ) : null}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
              Cancelar
            </AlertDialogClose>
            <Button
              disabled={archive.isPending}
              onClick={() => {
                if (!archiving) return
                archive.mutate(archiving.card.id, {
                  onSuccess: () => setArchiving({ ...archiving, open: false }),
                })
              }}
              size="sm"
              variant="destructive"
            >
              Arquivar cartão
            </Button>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  )
}
