import { PlusIcon } from '@phosphor-icons/react'
import { useNavigate, useSearch } from '@tanstack/react-router'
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
import type { BudgetEntry } from '../../api/budget.ts'
import { formatMonth } from '../../domain/format.ts'
import type { FinancialMonth } from '../../domain/types.ts'
import { MonthSwitcher } from '../../shell/month-switcher.tsx'
import {
  useCanWrite,
  useFinancialMonth,
  useWorkspace,
} from '../../shell/session.tsx'
import { LineCard } from './line-card.tsx'
import { type LineDraft, LineDialog } from './line-dialog.tsx'
import { Summary } from './summary.tsx'
import { Unplanned } from './unplanned.tsx'
import { useBudget } from './use-budget.ts'

const tiles = 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'

/** Each workspace and month starts with its dialogs closed. */
export function PageBudget() {
  const search = useSearch({ from: '/_app/budget' })
  const month = useFinancialMonth(search.month)
  const workspaceId = useWorkspace().id

  return <Budget key={`${workspaceId}:${month.month}`} month={month} />
}

function Budget({ month }: Readonly<{ month: FinancialMonth }>) {
  const navigate = useNavigate()
  const canWrite = useCanWrite()
  const { copy, query, remove, save } = useBudget(month.month)
  const [draft, setDraft] = useState<LineDraft | null>(null)
  const [removing, setRemoving] = useState<{
    line: BudgetEntry
    open: boolean
  }>()
  const budget = query.data
  const writes = canWrite && budget !== undefined && !budget.closed
  const empty = budget && !budget.expenses.length && !budget.incomes.length
  const monthName = formatMonth(month.month).toLowerCase()
  const planNew = () => setDraft({ categoryId: null })

  const sectionOf = (title: string, lines: readonly BudgetEntry[]) =>
    lines.length > 0 ? (
      <section aria-label={title} className="grid gap-3">
        <Text render={<h2 />} size="lg" weight="semibold">
          {title}
        </Text>
        <Grid className={tiles} gap="4">
          {lines.map((line) => (
            <LineCard
              key={line.categoryId}
              line={line}
              month={month.month}
              onEdit={writes ? () => setDraft({ line }) : undefined}
              onRemove={
                writes
                  ? () => {
                      remove.reset()
                      setRemoving({ line, open: true })
                    }
                  : undefined
              }
            />
          ))}
        </Grid>
      </section>
    ) : null

  return (
    <>
      <PageFrame
        header={
          <div className="flex flex-wrap items-center justify-between gap-4">
            <MonthSwitcher
              month={month}
              onMonthChange={(next) =>
                void navigate({ search: { month: next }, to: '/budget' })
              }
            />
            {writes && !empty ? (
              <Button onClick={planNew} size="sm">
                <PlusIcon aria-hidden="true" />
                Planejar uma categoria
              </Button>
            ) : null}
            {budget?.closed ? (
              <Text foreground="muted" render={<p />} size="sm">
                Mês fechado: o orçamento não muda.
              </Text>
            ) : null}
          </div>
        }
      >
        <ScrollArea className="min-h-0 flex-1">
          {budget ? (
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-1 pb-1">
              {empty ? (
                <Empty>
                  <EmptyHeader>
                    <EmptyTitle>Nenhum orçamento em {monthName}</EmptyTitle>
                    <EmptyDescription>
                      {writes
                        ? 'Planeje quanto cada categoria pode gastar ou receber no mês.'
                        : 'Não há categorias planejadas neste mês.'}
                    </EmptyDescription>
                  </EmptyHeader>
                  {writes ? (
                    <EmptyContent>
                      <div className="flex flex-wrap justify-center gap-2">
                        {budget.canCopy ? (
                          <Button
                            disabled={copy.isPending}
                            onClick={() => copy.mutate()}
                          >
                            Copiar do mês anterior
                          </Button>
                        ) : null}
                        <Button
                          onClick={planNew}
                          variant={budget.canCopy ? 'outline' : 'default'}
                        >
                          Planejar uma categoria
                        </Button>
                      </div>
                      {copy.error ? (
                        <Text foreground="destructive" role="alert" size="sm">
                          {copy.error.message}
                        </Text>
                      ) : null}
                    </EmptyContent>
                  ) : null}
                </Empty>
              ) : (
                <>
                  <Summary totals={budget.totals} />
                  {sectionOf('Despesas', budget.expenses)}
                  {sectionOf('Receitas', budget.incomes)}
                </>
              )}
              {budget.unplanned.length > 0 ? (
                <Unplanned
                  onPlan={
                    writes
                      ? (categoryId) => setDraft({ categoryId })
                      : undefined
                  }
                  spending={budget.unplanned}
                />
              ) : null}
            </div>
          ) : query.isError ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Não foi possível carregar o orçamento</EmptyTitle>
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
              aria-label="Carregando orçamento"
              className={`mx-auto grid w-full max-w-6xl gap-4 px-1 ${tiles}`}
            >
              <Skeleton className="h-56 w-full" />
              <Skeleton className="h-56 w-full" />
              <Skeleton className="h-56 w-full" />
            </output>
          )}
        </ScrollArea>
      </PageFrame>
      {canWrite && budget && draft ? (
        <LineDialog
          available={budget.available}
          draft={draft}
          month={month.month}
          onClose={() => setDraft(null)}
          onSave={save}
        />
      ) : null}
      <AlertDialog
        onOpenChange={(open) =>
          setRemoving((shown) => shown && { ...shown, open })
        }
        open={removing?.open ?? false}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Remover {removing?.line.name} do orçamento?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Só o previsto de {monthName} é apagado. As transações continuam
              registradas.
            </AlertDialogDescription>
            {remove.error ? (
              <Text foreground="destructive" role="alert" size="sm">
                {remove.error.message}
              </Text>
            ) : null}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
              Cancelar
            </AlertDialogClose>
            <Button
              disabled={remove.isPending}
              onClick={() => {
                if (!removing) return
                remove.mutate(removing.line.categoryId, {
                  onSuccess: () => setRemoving({ ...removing, open: false }),
                })
              }}
              size="sm"
              variant="destructive"
            >
              Remover
            </Button>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  )
}
