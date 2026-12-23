import {
  ArrowCounterClockwiseIcon,
  CaretDownIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  Button,
  Card,
  CardPanel,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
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
import type { AccountList, AccountOverview } from '../../api/accounts.ts'
import { formatCents, formatDay } from '../../domain/format.ts'
import type { Account } from '../../domain/types.ts'
import { useCanWrite, useWorkspace } from '../../shell/session.tsx'
import { accountTypeLabels } from '../../vocabulary.ts'
import { AccountDialog, accountTypes } from './account-dialog.tsx'
import { AccountTile } from './account-tile.tsx'
import { Amount } from './amount.tsx'
import { useAccounts } from './use-accounts.ts'

const tiles = 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'

function Totals({ list }: Readonly<{ list: AccountList }>) {
  return (
    <section aria-label="Total das contas" className="grid gap-2">
      <Grid className="grid-cols-1 sm:grid-cols-2" gap="4">
        <Card>
          <CardPanel>
            <Text foreground="muted" render={<h2 />} size="sm">
              Total atual
            </Text>
            <Amount cents={list.totalCents} size="2xl" />
          </CardPanel>
        </Card>
        <Card>
          <CardPanel>
            <Text foreground="muted" render={<h2 />} size="sm">
              Total previsto em {formatDay(list.month.end)}
            </Text>
            <Amount cents={list.totalExpectedCents} size="2xl" />
          </CardPanel>
        </Card>
      </Grid>
      <Text foreground="muted" render={<p />} size="sm">
        O previsto parte do saldo atual, soma o que falta receber no mês, tira o
        que falta pagar e desconta as faturas que vencem nele.
      </Text>
    </section>
  )
}

interface ArchivedProps {
  canWrite: boolean
  error: string | null
  onRestore: (account: Account) => void
  overviews: readonly AccountOverview[]
  pending: boolean
}

function Archived({
  canWrite,
  error,
  onRestore,
  overviews,
  pending,
}: Readonly<ArchivedProps>) {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button size="sm" variant="ghost" />}>
        <CaretDownIcon aria-hidden="true" />
        Contas arquivadas ({overviews.length})
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="grid gap-2 pt-2">
          <Text foreground="muted" render={<p />} size="sm">
            Contas arquivadas não entram nos totais.
          </Text>
          {error ? (
            <Text foreground="destructive" role="alert" size="sm">
              {error}
            </Text>
          ) : null}
          <ul aria-label="Contas arquivadas" className="divide-y divide-border">
            {overviews.map(({ account, balanceCents }) => (
              <li
                className="flex flex-wrap items-center justify-between gap-3 py-2"
                key={account.id}
              >
                <div className="grid min-w-0">
                  <Link
                    className="font-medium text-sm underline-offset-4 hover:underline"
                    params={{ accountId: account.id }}
                    to="/accounts/$accountId"
                  >
                    {account.name}
                  </Link>
                  <Text className="tabular-nums" foreground="muted" size="xs">
                    {accountTypeLabels[account.type]} · Saldo{' '}
                    {formatCents(balanceCents)}
                  </Text>
                </div>
                {canWrite ? (
                  <Button
                    aria-label={`Restaurar ${account.name}`}
                    disabled={pending}
                    onClick={() => onRestore(account)}
                    size="sm"
                    variant="outline"
                  >
                    <ArrowCounterClockwiseIcon aria-hidden="true" />
                    Restaurar
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  )
}

/** Each workspace starts with its dialogs closed. */
export function PageAccounts() {
  return <Accounts key={useWorkspace().id} />
}

function Accounts() {
  const canWrite = useCanWrite()
  const { archive, create, edit, query, restore } = useAccounts()
  const [dialog, setDialog] = useState<{ account?: Account; open: boolean }>({
    open: false,
  })
  const [archiving, setArchiving] = useState<{
    account: Account
    open: boolean
  }>()
  const list = query.data
  const active = list?.accounts.filter(({ account }) => !account.archived) ?? []
  const archived =
    list?.accounts.filter(({ account }) => account.archived) ?? []
  const openCreate = () => setDialog({ open: true })

  return (
    <>
      <PageFrame
        header={
          canWrite && active.length ? (
            <div className="flex justify-end">
              <Button onClick={openCreate} size="sm">
                <PlusIcon aria-hidden="true" />
                Nova conta
              </Button>
            </div>
          ) : null
        }
      >
        <ScrollArea className="min-h-0 flex-1">
          {list ? (
            <div className="flex flex-col gap-6">
              {active.length > 0 ? (
                <>
                  <Totals list={list} />
                  {accountTypes.map((type) => {
                    const own = active.filter(
                      ({ account }) => account.type === type,
                    )
                    return own.length ? (
                      <section
                        aria-label={accountTypeLabels[type]}
                        className="grid gap-3"
                        key={type}
                      >
                        <Text render={<h2 />} size="base" weight="semibold">
                          {accountTypeLabels[type]}
                        </Text>
                        <Grid className={tiles} gap="4">
                          {own.map((overview) => (
                            <AccountTile
                              canWrite={canWrite}
                              key={overview.account.id}
                              onArchive={() => {
                                archive.reset()
                                setArchiving({
                                  account: overview.account,
                                  open: true,
                                })
                              }}
                              onEdit={() =>
                                setDialog({
                                  account: overview.account,
                                  open: true,
                                })
                              }
                              overview={overview}
                            />
                          ))}
                        </Grid>
                      </section>
                    ) : null
                  })}
                </>
              ) : (
                <Empty>
                  <EmptyHeader>
                    <EmptyTitle>Nenhuma conta ainda</EmptyTitle>
                    <EmptyDescription>
                      {canWrite
                        ? 'Adicione a primeira conta para acompanhar o saldo.'
                        : 'Este workspace não tem contas em uso.'}
                    </EmptyDescription>
                  </EmptyHeader>
                  {canWrite ? (
                    <EmptyContent>
                      <Button onClick={openCreate}>
                        Adicionar a primeira conta
                      </Button>
                    </EmptyContent>
                  ) : null}
                </Empty>
              )}
              {archived.length > 0 ? (
                <Archived
                  canWrite={canWrite}
                  error={restore.error?.message ?? null}
                  onRestore={({ id }) => restore.mutate(id)}
                  overviews={archived}
                  pending={restore.isPending}
                />
              ) : null}
            </div>
          ) : query.isError ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Não foi possível carregar as contas</EmptyTitle>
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
              aria-label="Carregando contas"
              className={`grid gap-4 ${tiles}`}
            >
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
            </output>
          )}
        </ScrollArea>
      </PageFrame>
      {canWrite ? (
        <AccountDialog
          account={dialog.account}
          key={dialog.account?.id ?? 'new'}
          onOpenChange={(open) => setDialog((shown) => ({ ...shown, open }))}
          onSave={(details) =>
            dialog.account
              ? edit({ details, id: dialog.account.id })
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
              Arquivar {archiving?.account.name}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              A conta sai dos totais e vai para as arquivadas. As transações
              dela continuam registradas, e você pode restaurá-la.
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
                archive.mutate(archiving.account.id, {
                  onSuccess: () => setArchiving({ ...archiving, open: false }),
                })
              }}
              size="sm"
              variant="destructive"
            >
              Arquivar conta
            </Button>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  )
}
