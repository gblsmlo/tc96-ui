import { PlusIcon } from '@phosphor-icons/react'
import {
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
} from '@tc96/ui/web'
import { useState } from 'react'
import { formatCents, formatDay } from '../../domain/format.ts'
import type { Contribution } from '../../domain/types.ts'
import { useCanWrite, useSession, useWorkspace } from '../../shell/session.tsx'
import { ConfirmDialog } from './confirm-dialog.tsx'
import { ContributionDialog } from './contribution-dialog.tsx'
import { ContributionsSheet } from './contributions-sheet.tsx'
import { GoalCard } from './goal-card.tsx'
import { GoalDialog } from './goal-dialog.tsx'
import { useGoals } from './use-goals.ts'

const tiles = 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'

type Chosen =
  | { step: 'create' }
  | { goalId: string; step: 'contribute' | 'delete' | 'edit' | 'view' }
  | { contribution: Contribution; goalId: string; step: 'delete-contribution' }

/** Each workspace starts with its dialogs closed. */
export function PageGoals() {
  return <Goals key={useWorkspace().id} />
}

function Goals() {
  const canWrite = useCanWrite()
  const { members, person, today } = useSession()
  const { ownerId } = useWorkspace()
  const { add, create, edit, query, remove, removeContribution } = useGoals()
  const [chosen, setChosen] = useState<Chosen | null>(null)
  const { accounts = [], goals } = query.data ?? {}
  const goal =
    chosen && 'goalId' in chosen
      ? goals?.find(({ id }) => id === chosen.goalId)
      : undefined
  const contributors = members.filter(
    ({ id, role }) => role !== 'viewer' && (ownerId === null || ownerId === id),
  )
  const openCreate = () => setChosen({ step: 'create' })
  const close = () => {
    setChosen(null)
    remove.reset()
    removeContribution.reset()
  }

  return (
    <>
      <PageFrame
        header={
          canWrite && goals?.length ? (
            <div className="flex justify-end">
              <Button onClick={openCreate} size="sm">
                <PlusIcon aria-hidden="true" />
                Nova meta
              </Button>
            </div>
          ) : null
        }
      >
        <ScrollArea className="min-h-0 flex-1">
          {goals ? (
            goals.length > 0 ? (
              <Grid className={`${tiles} p-px`} gap="4">
                {goals.map((item) => {
                  const open = (step: 'contribute' | 'delete' | 'edit') =>
                    canWrite
                      ? () => setChosen({ goalId: item.id, step })
                      : undefined
                  return (
                    <GoalCard
                      goal={item}
                      key={item.id}
                      onContribute={open('contribute')}
                      onDelete={open('delete')}
                      onEdit={open('edit')}
                      onOpen={() =>
                        setChosen({ goalId: item.id, step: 'view' })
                      }
                    />
                  )
                })}
              </Grid>
            ) : (
              <Empty>
                <EmptyHeader>
                  <EmptyTitle>Nenhuma meta ainda</EmptyTitle>
                  <EmptyDescription>
                    {canWrite
                      ? 'Crie uma meta com valor e prazo para saber quanto guardar por mês.'
                      : 'Este workspace não tem metas.'}
                  </EmptyDescription>
                </EmptyHeader>
                {canWrite ? (
                  <EmptyContent>
                    <Button onClick={openCreate}>Criar a primeira meta</Button>
                  </EmptyContent>
                ) : null}
              </Empty>
            )
          ) : query.isError ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Não foi possível carregar as metas</EmptyTitle>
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
              aria-label="Carregando metas"
              className={`grid gap-4 ${tiles}`}
            >
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
            </output>
          )}
        </ScrollArea>
      </PageFrame>
      {chosen?.step === 'create' ? (
        <GoalDialog onClose={close} onSave={create} today={today} />
      ) : null}
      {goal && chosen?.step === 'edit' ? (
        <GoalDialog
          goal={goal}
          onClose={close}
          onSave={(details) => edit({ details, id: goal.id })}
          today={today}
        />
      ) : null}
      {goal && chosen?.step === 'contribute' ? (
        <ContributionDialog
          accounts={accounts}
          goal={goal}
          onClose={close}
          onSave={(contribution) => add({ contribution, goalId: goal.id })}
          people={contributors}
          personId={person.id}
          today={today}
        />
      ) : null}
      {goal &&
      (chosen?.step === 'view' || chosen?.step === 'delete-contribution') ? (
        <ContributionsSheet
          accounts={accounts}
          goal={goal}
          onClose={close}
          onDelete={
            canWrite
              ? (contribution) =>
                  setChosen({
                    contribution,
                    goalId: goal.id,
                    step: 'delete-contribution',
                  })
              : undefined
          }
          open
          people={members}
        />
      ) : null}
      {goal && chosen?.step === 'delete-contribution' ? (
        <ConfirmDialog
          action="Excluir aporte"
          description={`${formatCents(chosen.contribution.amountCents)} de ${formatDay(chosen.contribution.date)} deixam de contar para ${goal.name}.`}
          error={removeContribution.error?.message}
          onClose={() => {
            removeContribution.reset()
            setChosen({ goalId: goal.id, step: 'view' })
          }}
          onConfirm={() =>
            removeContribution.mutate(
              { goalId: goal.id, id: chosen.contribution.id },
              {
                onSuccess: () => setChosen({ goalId: goal.id, step: 'view' }),
              },
            )
          }
          pending={removeContribution.isPending}
          title="Excluir este aporte?"
        />
      ) : null}
      {goal && chosen?.step === 'delete' ? (
        <ConfirmDialog
          action="Excluir meta"
          description="Os aportes dela são apagados. O dinheiro continua nas contas."
          error={remove.error?.message}
          onClose={close}
          onConfirm={() => remove.mutate(goal.id, { onSuccess: close })}
          pending={remove.isPending}
          title={`Excluir ${goal.name}?`}
        />
      ) : null}
    </>
  )
}
