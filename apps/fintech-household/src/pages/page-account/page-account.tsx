import { getRouteApi, Link } from '@tanstack/react-router'
import { Finance3 } from '@tc96/blocks/data/finance/finance-3'
import {
  Badge,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  initialCollectionState,
  PageFrame,
  Skeleton,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import type { AccountStatement } from '../../api/accounts.ts'
import { formatCents } from '../../domain/format.ts'
import type { Cents, Month } from '../../domain/types.ts'
import { MonthSwitcher } from '../../shell/month-switcher.tsx'
import { useFinancialMonth } from '../../shell/session.tsx'
import { accountTypeLabels } from '../../vocabulary.ts'
import { statementDefinition, statementParts } from './statement-collection.tsx'
import { statementRecordsOf } from './statement-records.ts'
import { useStatement } from './use-statement.ts'

const route = getRouteApi('/_app/accounts/$accountId')

function Balance({ cents, label }: Readonly<{ cents: Cents; label: string }>) {
  return (
    <div>
      <Text foreground="muted" render={<dt />} size="xs">
        {label}
      </Text>
      <Text
        className="tabular-nums"
        foreground={cents < 0 ? 'destructive' : 'base'}
        render={<dd />}
        size="lg"
        weight="semibold"
      >
        {formatCents(cents)}
        {cents < 0 ? <span className="text-xs"> negativo</span> : null}
      </Text>
    </div>
  )
}

function Summary({ statement }: Readonly<{ statement: AccountStatement }>) {
  const { account, balanceCents, expectedBalanceCents } = statement

  return (
    <>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Text render={<h2 />} size="lg" weight="semibold">
            {account.name}
          </Text>
          {account.archived ? <Badge variant="outline">Arquivada</Badge> : null}
        </div>
        <Text foreground="muted" render={<p />} size="sm">
          {[accountTypeLabels[account.type], account.institution]
            .filter(Boolean)
            .join(' · ')}
        </Text>
      </div>
      <dl className="flex flex-wrap gap-6">
        <Balance cents={balanceCents} label="Saldo atual" />
        <Balance cents={expectedBalanceCents} label="Saldo previsto" />
      </dl>
    </>
  )
}

export function PageAccount() {
  const { accountId } = route.useParams()
  const { month: asked } = route.useSearch()
  const month = useFinancialMonth(asked)

  return (
    <Statement
      accountId={accountId}
      key={`${accountId}-${month.month}`}
      month={month.month}
    />
  )
}

function Statement({
  accountId,
  month,
}: Readonly<{ accountId: string; month: Month }>) {
  const navigate = route.useNavigate()
  const shown = useFinancialMonth(month)
  const { notFound, query } = useStatement(accountId, month)
  const [state, setState] = useState(() =>
    initialCollectionState(statementDefinition),
  )
  const statement = query.data
  const records = statement ? statementRecordsOf(statement) : []
  const pageSize = state.pageSize ?? 20
  const start = (state.page - 1) * pageSize

  if (notFound)
    return (
      <PageFrame>
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Conta não encontrada</EmptyTitle>
            <EmptyDescription>
              Esta conta não existe neste workspace.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button render={<Link to="/accounts">Voltar para contas</Link>} />
          </EmptyContent>
        </Empty>
      </PageFrame>
    )

  return (
    <PageFrame
      header={
        <div className="flex flex-wrap items-center justify-between gap-4">
          {statement ? (
            <Summary statement={statement} />
          ) : query.isError ? null : (
            <Skeleton className="h-11 w-64" />
          )}
          <MonthSwitcher
            month={shown}
            onMonthChange={(next) => void navigate({ search: { month: next } })}
          />
        </div>
      }
    >
      <Finance3
        categories={statement?.categories.map(({ direction, id, name }) => ({
          direction,
          id,
          label: name,
        }))}
        definition={statementDefinition}
        error={query.isError && !query.isFetching}
        onAction={(action) => {
          if (action.type === 'retry') void query.refetch()
          if (action.type !== 'open') return
          const payment = statement?.lines.find(
            ({ transaction }) => transaction.id === action.id,
          )?.transaction
          if (payment?.cardId && payment.invoiceMonth)
            void navigate({
              params: { cardId: payment.cardId },
              search: { invoice: payment.invoiceMonth },
              to: '/cards/$cardId',
            })
        }}
        onStateChange={setState}
        pageCount={Math.max(1, Math.ceil(records.length / pageSize))}
        parts={statementParts}
        pending={query.isPending}
        records={records.slice(start, start + pageSize)}
        state={state}
        total={records.length}
        locale="pt-BR"
      />
    </PageFrame>
  )
}
