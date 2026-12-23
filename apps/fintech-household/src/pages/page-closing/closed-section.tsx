import { LockSimpleIcon } from '@phosphor-icons/react'
import { Button, Text } from '@tc96/ui/web'
import { useState } from 'react'
import { type ClosingDetail, monthName } from '../../api/closing.ts'
import { formatCents, formatDay } from '../../domain/format.ts'
import type { Closing, Session } from '../../domain/types.ts'
import { ConfirmDialog } from './confirm-dialog.tsx'

interface ClosedSectionProps {
  closing: Closing
  error: Error | null
  goals: ClosingDetail['goals']
  isLatest: boolean
  members: Session['members']
  /** Absent for who is not the owner. */
  onReopen?: (done: () => void) => void
  onReset: () => void
  pending: boolean
}

export function ClosedSection({
  closing: { closedById, closedOn, destination, month, summary },
  error,
  goals,
  isLatest,
  members,
  onReopen,
  onReset,
  pending,
}: Readonly<ClosedSectionProps>) {
  const [confirming, setConfirming] = useState(false)
  const author =
    members.find(({ id }) => id === closedById)?.name ?? 'alguém que saiu'
  const goal =
    destination.type === 'goal'
      ? goals.find(({ goal }) => goal.id === destination.goalId)?.goal
      : undefined

  return (
    <div className="grid gap-3">
      <div className="flex items-start gap-3">
        <LockSimpleIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        <Text render={<p />} size="sm">
          Fechado por {author} em {formatDay(closedOn)}.
        </Text>
      </div>
      <Text render={<p />} size="sm">
        {summary.surplusCents <= 0
          ? 'Não houve sobra para destinar.'
          : destination.type === 'goal'
            ? `A sobra de ${formatCents(summary.surplusCents)} foi guardada na meta ${goal?.name ?? 'removida'}.`
            : `A sobra de ${formatCents(summary.surplusCents)} ficou nas contas.`}
      </Text>
      {onReopen ? (
        isLatest ? (
          <Button
            className="justify-self-start"
            onClick={() => {
              onReset()
              setConfirming(true)
            }}
            variant="outline"
          >
            Reabrir mês
          </Button>
        ) : (
          <Text foreground="muted" render={<p />} size="sm">
            Só o último mês fechado pode ser reaberto.
          </Text>
        )
      ) : null}
      <ConfirmDialog
        action="Reabrir mês"
        destructive
        error={error}
        onConfirm={() => onReopen?.(() => setConfirming(false))}
        onOpenChange={setConfirming}
        open={confirming}
        pending={pending}
        title={`Reabrir ${monthName(month)}?`}
      >
        As transações do mês voltam a poder mudar.
        {goal
          ? ` O aporte que o fechamento fez na meta ${goal.name} é removido.`
          : ''}
      </ConfirmDialog>
    </div>
  )
}
