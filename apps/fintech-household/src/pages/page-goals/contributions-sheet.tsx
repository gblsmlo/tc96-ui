import { TrashIcon } from '@phosphor-icons/react'
import {
  Button,
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  Text,
} from '@tc96/ui/web'
import type { GoalOverview } from '../../api/goals.ts'
import { formatCents, formatDay, formatMonth } from '../../domain/format.ts'
import type { Account, Contribution } from '../../domain/types.ts'

interface ContributionsSheetProps {
  accounts: readonly Account[]
  goal: GoalOverview
  onClose: () => void
  /** Absent when the person only reads. */
  onDelete?: (contribution: Contribution) => void
  open: boolean
  people: readonly { id: string; name: string }[]
}

export function ContributionsSheet({
  accounts,
  goal,
  onClose,
  onDelete,
  open,
  people,
}: Readonly<ContributionsSheetProps>) {
  const nameOf = (list: readonly { id: string; name: string }[], id: string) =>
    list.find((item) => item.id === id)?.name ?? '—'
  const contributions = goal.contributions.toSorted((a, b) =>
    b.date.localeCompare(a.date),
  )

  return (
    <Sheet
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
      open={open}
    >
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>{goal.name}</SheetTitle>
          <SheetDescription>
            {formatCents(goal.progress.savedCents)} guardados de{' '}
            {formatCents(goal.targetCents)}
          </SheetDescription>
        </SheetHeader>
        <SheetPanel>
          {contributions.length === 0 ? (
            <Text foreground="muted" render={<p />} size="sm">
              Nenhum aporte ainda.
            </Text>
          ) : (
            <ul aria-label="Aportes" className="divide-y">
              {contributions.map((contribution) => {
                const { amountCents, date, fromClosingMonth, id } = contribution
                return (
                  <li className="flex items-center gap-3 py-3" key={id}>
                    <div className="grid min-w-0 flex-1 gap-0.5">
                      <Text
                        className="tabular-nums"
                        render={<p />}
                        size="sm"
                        weight="medium"
                      >
                        {formatCents(amountCents)} em {formatDay(date)}
                      </Text>
                      <Text foreground="muted" render={<p />} size="sm">
                        {nameOf(people, contribution.personId)} ·{' '}
                        {nameOf(accounts, contribution.accountId)}
                      </Text>
                      {fromClosingMonth ? (
                        <Text foreground="muted" render={<p />} size="xs">
                          Feito no fechamento de{' '}
                          {formatMonth(fromClosingMonth).toLowerCase()}
                        </Text>
                      ) : null}
                    </div>
                    {onDelete && !fromClosingMonth ? (
                      <Button
                        aria-label={`Excluir aporte de ${formatCents(amountCents)} em ${formatDay(date)}`}
                        onClick={() => onDelete(contribution)}
                        size="icon-sm"
                        variant="ghost"
                      >
                        <TrashIcon aria-hidden="true" />
                      </Button>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          )}
        </SheetPanel>
      </SheetPopup>
    </Sheet>
  )
}
