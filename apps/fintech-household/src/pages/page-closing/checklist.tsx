import { CheckCircleIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import { Text } from '@tc96/ui/web'
import type { ReactNode } from 'react'
import {
  type ClosingDetail,
  describeIssue,
  monthName,
} from '../../api/closing.ts'
import type { ClosingIssue } from '../../domain/types.ts'

const linkClassName =
  'rounded-sm text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring'

interface Item {
  done: boolean
  id: string
  text: string
  to?: ReactNode
}

function itemsOf({
  cards,
  financialMonth: { month },
  issues,
  openBefore,
}: ClosingDetail): Item[] {
  const find = (type: ClosingIssue['type']) =>
    issues.find((issue) => issue.type === type)
  const transactions = (
    <Link className={linkClassName} search={{ month }} to="/transactions">
      Ver transações
    </Link>
  )
  const check = (
    type: 'expected' | 'not_ended' | 'uncategorized',
    done: string,
    to?: ReactNode,
  ): Item => {
    const issue = find(type)
    return {
      done: !issue,
      id: type,
      text: issue ? describeIssue(issue, cards) : done,
      to: issue ? to : undefined,
    }
  }
  const invoices = issues.flatMap((issue) =>
    issue.type === 'unpaid_invoice'
      ? [
          {
            done: false,
            id: `${issue.cardId}-${issue.month}`,
            text: describeIssue(issue, cards),
            to: (
              <Link
                className={linkClassName}
                params={{ cardId: issue.cardId }}
                search={{ invoice: issue.month }}
                to="/cards/$cardId"
              >
                Pagar fatura
              </Link>
            ),
          },
        ]
      : [],
  )

  return [
    check('not_ended', 'O mês terminou'),
    check('expected', 'Nada ainda previsto', transactions),
    check('uncategorized', 'Tudo categorizado', transactions),
    ...(invoices.length
      ? invoices
      : [{ done: true, id: 'invoices', text: 'Faturas do mês pagas' }]),
    ...(openBefore
      ? [
          {
            done: false,
            id: 'open-before',
            text: `${monthName(openBefore)} ainda está aberto, e os meses fecham em ordem`,
            to: (
              <Link
                className={linkClassName}
                search={{ month: openBefore }}
                to="/closing"
              >
                Fechar {monthName(openBefore)}
              </Link>
            ),
          },
        ]
      : []),
  ]
}

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1)

export function Checklist({ detail }: Readonly<{ detail: ClosingDetail }>) {
  return (
    <ul aria-label="Conferência do mês" className="grid gap-3">
      {itemsOf(detail).map(({ done, id, text, to }) => (
        <li className="flex items-start gap-3" key={id}>
          {done ? (
            <CheckCircleIcon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-success-foreground"
              weight="fill"
            />
          ) : (
            <WarningCircleIcon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-warning-foreground"
              weight="fill"
            />
          )}
          <div className="grid gap-0.5">
            <Text size="sm">{capitalize(text)}</Text>
            <Text foreground="muted" size="xs">
              {done ? 'Feito' : 'Pendente'}
            </Text>
          </div>
          {to ? <div className="ms-auto shrink-0">{to}</div> : null}
        </li>
      ))}
    </ul>
  )
}
