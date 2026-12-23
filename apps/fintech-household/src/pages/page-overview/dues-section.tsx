import { Link } from '@tanstack/react-router'
import { Badge, TransactionsWidget } from '@tc96/ui/web'
import type { Due } from '../../api/overview.ts'
import { formatShortDay } from '../../domain/format.ts'
import { linkClassName } from './section.tsx'
import { money, toUnits } from './units.ts'

function DueLink({ due: { target, title } }: Readonly<{ due: Due }>) {
  return target.type === 'invoice' ? (
    <Link
      className={linkClassName}
      params={{ cardId: target.cardId }}
      search={{ invoice: target.month }}
      to="/cards/$cardId"
    >
      {title}
    </Link>
  ) : (
    <Link
      className={linkClassName}
      search={{ month: target.month }}
      to="/transactions"
    >
      {title}
    </Link>
  )
}

export function DuesSection({ dues }: Readonly<{ dues: Due[] }>) {
  return (
    <TransactionsWidget
      emptyLabel="Nada a vencer."
      format={money}
      title={<h2>Próximos vencimentos</h2>}
      listLabel="Próximos vencimentos"
      transactions={dues.map((due) => ({
        amount: -toUnits(due.amountCents),
        id: due.id,
        meta: `${due.overdue ? 'Venceu' : 'Vence'} em ${formatShortDay(due.date)}`,
        name: <DueLink due={due} />,
        status: due.overdue ? <Badge variant="error">Atrasado</Badge> : null,
      }))}
    />
  )
}
