import { Link } from '@tanstack/react-router'
import {
  Button,
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  Text,
} from '@tc96/ui/web'
import type { ReactNode } from 'react'
import {
  situationOf,
  type TransactionCatalogs,
} from '../../api/transactions.ts'
import { formatCents, formatDay, formatMonth } from '../../domain/format.ts'
import type { Day, Transaction } from '../../domain/types.ts'
import { transactionKindLabels } from '../../vocabulary.ts'
import { SituationBadge } from './collection.tsx'
import { categoryLabel } from './rows.ts'
import { jointMoneyOption } from './vocabulary.ts'

interface TransactionSheetProps {
  canWrite: boolean
  catalogs: TransactionCatalogs
  error: string | null
  members: readonly { id: string; name: string }[]
  onClose: () => void
  onDelete: () => void
  onEdit: () => void
  onSettle: () => void
  settling: boolean
  today: Day
  transaction: Transaction
}

function detailsOf(
  transaction: Transaction,
  catalogs: TransactionCatalogs,
  members: TransactionSheetProps['members'],
): [string, string][] {
  const nameOf = (list: readonly { id: string; name: string }[], id: unknown) =>
    list.find((item) => item.id === id)?.name
  const { accountId, cardId, categoryId, installment, kind } = transaction
  const account = nameOf(catalogs.accounts, accountId) ?? 'Sem conta'
  const card = nameOf(catalogs.cards, cardId)
  const category = catalogs.categories.find(({ id }) => id === categoryId)
  const tags = transaction.tagIds
    .map((id) => nameOf(catalogs.tags, id))
    .filter(Boolean)
  const places: [string, string][] =
    kind === 'transfer' || kind === 'invoice_payment'
      ? [
          ['Conta de origem', account],
          [
            kind === 'transfer' ? 'Conta de destino' : 'Cartão',
            card ??
              nameOf(catalogs.accounts, transaction.counterpartAccountId) ??
              '—',
          ],
        ]
      : [
          [card ? 'Cartão' : 'Conta', card ?? account],
          [
            'Categoria',
            category
              ? categoryLabel(category, catalogs.categories)
              : 'Sem categoria',
          ],
        ]
  return [
    ['Valor', formatCents(transaction.amountCents)],
    ['Tipo', transactionKindLabels[kind]],
    ['Data', formatDay(transaction.date)],
    ...places,
    ...(installment
      ? [['Parcela', `${installment.number}/${installment.count}`] as const]
      : []),
    ...(transaction.recurring ? [['Repetição', 'Todo mês'] as const] : []),
    ...(kind === 'expense'
      ? [
          [
            'Quem pagou',
            transaction.paidById
              ? (nameOf(members, transaction.paidById) ?? 'Alguém que saiu')
              : jointMoneyOption.label,
          ] as const,
        ]
      : []),
    ['Tags', tags.join(', ') || '—'],
    ['Observações', transaction.notes || '—'],
  ] as [string, string][]
}

function Row({
  children,
  label,
}: Readonly<{ children: ReactNode; label: string }>) {
  return (
    <div className="flex items-start justify-between gap-4">
      <Text foreground="muted" render={<dt />} size="sm">
        {label}
      </Text>
      <Text className="text-right tabular-nums" render={<dd />} size="sm">
        {children}
      </Text>
    </div>
  )
}

export function TransactionSheet({
  canWrite,
  catalogs,
  error,
  members,
  onClose,
  onDelete,
  onEdit,
  onSettle,
  settling,
  today,
  transaction,
}: Readonly<TransactionSheetProps>) {
  const { cardId, invoiceMonth, kind, status } = transaction
  const payment = kind === 'invoice_payment'

  return (
    <Sheet
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
    >
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>{transaction.title}</SheetTitle>
          <SheetDescription>Detalhes da transação</SheetDescription>
        </SheetHeader>
        <SheetPanel>
          <div className="flex flex-col gap-4">
            <dl className="flex flex-col gap-3">
              <Row label="Situação">
                <SituationBadge situation={situationOf(transaction, today)} />
              </Row>
              {detailsOf(transaction, catalogs, members).map(
                ([label, value]) => (
                  <Row key={label} label={label}>
                    {value}
                  </Row>
                ),
              )}
            </dl>
            {payment && cardId && invoiceMonth ? (
              <Text render={<p />} size="sm">
                Este pagamento não é editado aqui. Ele está na{' '}
                <Link
                  className="underline underline-offset-4"
                  params={{ cardId }}
                  search={{ invoice: invoiceMonth }}
                  to="/cards/$cardId"
                >
                  fatura de {formatMonth(invoiceMonth).toLowerCase()} do cartão
                </Link>
                .
              </Text>
            ) : null}
            {error ? (
              <Text foreground="destructive" role="alert" size="sm">
                {error}
              </Text>
            ) : null}
          </div>
        </SheetPanel>
        {canWrite ? (
          <SheetFooter>
            <Button onClick={onDelete} variant="destructive-outline">
              Excluir
            </Button>
            {payment ? null : (
              <Button onClick={onEdit} variant="outline">
                Editar
              </Button>
            )}
            {status === 'expected' && !payment ? (
              <Button loading={settling} onClick={onSettle}>
                {kind === 'income'
                  ? 'Marcar como recebida'
                  : kind === 'transfer'
                    ? 'Marcar como efetivada'
                    : 'Marcar como paga'}
              </Button>
            ) : null}
          </SheetFooter>
        ) : null}
      </SheetPopup>
    </Sheet>
  )
}
