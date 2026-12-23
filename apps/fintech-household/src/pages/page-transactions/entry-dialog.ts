import {
  defineRecordDialog,
  type RecordDialogDefinition,
  type RecordDialogProperty,
} from '@tc96/ui/web'
import { jointMoney } from '../../api/transactions.ts'
import type { TransactionCatalogs } from '../../api/transactions.ts'
import { transactionsOf } from '../../domain/entries.ts'
import { formatCents } from '../../domain/format.ts'
import type {
  Day,
  EntryRepeat,
  NewEntry,
  Transaction,
  TransactionStatus,
} from '../../domain/types.ts'
import {
  categoryDirectionLabels,
  transactionStatusLabels,
} from '../../vocabulary.ts'
import { categoryLabel } from './rows.ts'
import { jointMoneyOption } from './vocabulary.ts'

export type EditableKind = Exclude<Transaction['kind'], 'invoice_payment'>

/** What the form holds; a property the schema of the moment lacks is absent. */
export interface FormValues {
  amountCents: number | null
  count?: number | null
  counterpartAccountId?: string | null
  date: string | null
  description?: string | null
  expenseCategoryId?: string | null
  incomeCategoryId?: string | null
  name?: string | null
  payerId?: string | null
  repeat?: string | null
  source?: string | null
  status?: string | null
  tagIds?: readonly string[]
  type?: string | null
}

/*
 * `visibleWhen` compares one property with one value or with a minimum number.
 * The option values are numbers so that one condition hides Situação for every
 * card, and shows Parcelas for both ways of repeating.
 */
const repeats = { installments: '1', monthly: '2', once: '0' }

const sourceValues = ({ accounts, cards }: TransactionCatalogs) =>
  new Map([
    ...accounts.map(({ id }, index) => [id, String(index + 1)] as const),
    ...cards.map(({ id }, index) => [id, String(-index - 1)] as const),
  ])

const sourceIdOf = (
  catalogs: TransactionCatalogs,
  value: string | null | undefined,
) => {
  const found = [...sourceValues(catalogs)].find(([, own]) => own === value)
  if (!found) return { accountId: null, cardId: null }
  const [id] = found
  return catalogs.cards.some((card) => card.id === id)
    ? { accountId: null, cardId: id }
    : { accountId: id, cardId: null }
}

interface SchemaOptions {
  /** Absent for a new entry, whose type the person chooses. */
  editing?: EditableKind
  home: boolean
}

const step = (id: string, label: string, properties: string[]) => ({
  id,
  label,
  properties,
})

export function entrySchema({
  editing,
  home,
}: SchemaOptions): RecordDialogDefinition {
  const creating = editing === undefined
  const transfer = editing === 'transfer'
  const pays = home && (creating || editing === 'expense')
  const categoryOf = (
    direction: 'expense' | 'income',
  ): RecordDialogProperty => ({
    allowEmpty: true,
    id: `${direction}CategoryId`,
    kind: 'select' as const,
    label: 'Categoria',
    placeholder: 'Sem categoria',
    ...(creating
      ? { visibleWhen: { equals: direction, property: 'type' } }
      : {}),
  })

  const first: RecordDialogProperty[] = [
    { id: 'name', kind: 'text' as const, label: 'Descrição', required: true },
    ...(creating
      ? [
          {
            id: 'type',
            kind: 'select' as const,
            label: 'Tipo',
            options: [
              { label: categoryDirectionLabels.expense, value: 'expense' },
              { label: categoryDirectionLabels.income, value: 'income' },
            ],
            required: true,
          },
        ]
      : []),
    ...(pays
      ? [
          {
            id: 'payerId',
            kind: 'select' as const,
            label: 'Quem pagou',
            required: true,
            ...(creating
              ? { visibleWhen: { equals: 'expense', property: 'type' } }
              : {}),
          },
        ]
      : []),
    {
      allowEmpty: true,
      id: 'source',
      kind: 'select' as const,
      label: transfer ? 'Conta de origem' : 'Conta ou cartão',
      placeholder: 'Sem conta',
    },
    ...(transfer
      ? [
          {
            id: 'counterpartAccountId',
            kind: 'select' as const,
            label: 'Conta de destino',
            required: true,
          },
        ]
      : []),
    ...(creating || editing === 'expense' ? [categoryOf('expense')] : []),
    ...(creating || editing === 'income' ? [categoryOf('income')] : []),
  ]
  const second: RecordDialogProperty[] = [
    {
      calendarDay: true,
      id: 'date',
      kind: 'date' as const,
      label: 'Data',
      required: true,
    },
    {
      id: 'status',
      kind: 'select' as const,
      label: 'Situação',
      options: (['settled', 'expected'] as const).map((value) => ({
        label: transactionStatusLabels[value],
        value,
      })),
      visibleWhen: { above: 0, property: 'source' },
    },
    ...(creating
      ? [
          {
            id: 'repeat',
            kind: 'select' as const,
            label: 'Repetir',
            options: [
              { label: 'Uma vez', value: repeats.once },
              { label: 'Parcelado', value: repeats.installments },
              { label: 'Todo mês', value: repeats.monthly },
            ],
          },
          {
            id: 'count',
            kind: 'number' as const,
            label: 'Parcelas',
            labelWhen: {
              label: 'Meses',
              when: { equals: repeats.monthly, property: 'repeat' },
            },
            max: 48,
            min: 2,
            placeholder: 'De 2 a 48',
            required: true,
            visibleWhen: { above: 0, property: 'repeat' },
          },
        ]
      : []),
    { id: 'tagIds', kind: 'tags' as const, label: 'Tags' },
  ]
  const properties = [...first, ...second]
  const idsOf = (list: readonly { id: string }[]) => list.map(({ id }) => id)

  return defineRecordDialog({
    defaults: idsOf(properties),
    groups: [
      step('entry', 'Lançamento', idsOf(first)),
      step('details', 'Detalhes', idsOf(second)),
    ],
    headline: {
      description: { label: 'Observações', placeholder: 'Observações' },
      title: {
        currency: 'BRL',
        id: 'amountCents',
        kind: 'money',
        label: 'Valor',
        min: 1,
        required: true,
      },
    },
    key: `household-transaction-${editing ?? 'new'}`,
    properties,
    texts: {
      cancel: 'Cancelar',
      close: 'Fechar',
      discardCancel: 'Continuar editando',
      discardConfirm: 'Descartar',
      discardTitle: 'Descartar o que você preencheu?',
      emptyValue: 'Sem {property}',
      issues: {
        invalid: 'Informe um número inteiro.',
        range: 'Use um número de 2 a 48.',
        required: 'Preencha este campo.',
      },
      next: 'Continuar',
      previous: 'Voltar',
      saveFailed: 'Não foi possível salvar. Tente de novo.',
      stepCount: 'Passo {current} de {total}',
      submit: creating ? 'Lançar' : 'Salvar',
      submitting: 'Salvando…',
      title: creating ? 'Novo lançamento' : 'Editar transação',
      titleRequired: 'Informe um valor maior que zero.',
    },
  })
}

export function entryOptions(
  catalogs: TransactionCatalogs,
  members: readonly { id: string; name: string }[],
  current?: Transaction,
) {
  const values = sourceValues(catalogs)
  const sources = [
    ...catalogs.accounts
      .filter(({ archived }) => !archived)
      .map(({ id, name }) => ({ label: name, value: values.get(id) ?? '' })),
    ...(current?.kind === 'income' || current?.kind === 'transfer'
      ? []
      : catalogs.cards
          .filter(({ archived }) => !archived)
          .map(({ id, name }) => ({
            label: `${name} (cartão)`,
            value: values.get(id) ?? '',
          }))),
  ]
  const categoriesOf = (direction: 'expense' | 'income') =>
    catalogs.categories
      .filter(
        (category) =>
          category.direction === direction &&
          (!category.archived || category.id === current?.categoryId),
      )
      .map((category) => ({
        label: categoryLabel(category, catalogs.categories),
        value: category.id,
      }))
      .toSorted((a, b) => a.label.localeCompare(b.label, 'pt-BR'))

  return {
    counterpartAccountId: catalogs.accounts.map(({ id, name }) => ({
      label: name,
      value: id,
    })),
    expenseCategoryId: categoriesOf('expense'),
    incomeCategoryId: categoriesOf('income'),
    payerId: [
      { label: jointMoneyOption.label, value: jointMoneyOption.id },
      ...members.map(({ id, name }) => ({ label: name, value: id })),
    ],
    source: sources,
    tagIds: catalogs.tags.map(({ id, name }) => ({ label: name, value: id })),
  }
}

export function newEntryValues(
  catalogs: TransactionCatalogs,
  today: Day,
): Partial<FormValues> {
  const account =
    catalogs.accounts.find(
      ({ archived, type }) => !archived && type === 'checking',
    ) ?? catalogs.accounts[0]
  return {
    date: today,
    payerId: jointMoney,
    repeat: repeats.once,
    source: account ? sourceValues(catalogs).get(account.id) : null,
    status: 'settled',
    type: 'expense',
  }
}

export function valuesOfTransaction(
  transaction: Transaction,
  catalogs: TransactionCatalogs,
): Partial<FormValues> {
  const sourceId = transaction.cardId ?? transaction.accountId
  return {
    amountCents: transaction.amountCents,
    counterpartAccountId: transaction.counterpartAccountId,
    date: transaction.date,
    description: transaction.notes,
    expenseCategoryId: transaction.categoryId,
    incomeCategoryId: transaction.categoryId,
    name: transaction.title,
    payerId: transaction.paidById ?? jointMoney,
    source: sourceId ? sourceValues(catalogs).get(sourceId) : null,
    status: transaction.status,
    tagIds: transaction.tagIds,
  }
}

interface ConversionContext {
  catalogs: TransactionCatalogs
  today: Day
}

const statusOf = (
  { date, status }: FormValues,
  today: Day,
): TransactionStatus => {
  if (status === 'expected' || status === 'settled') return status
  return (date ?? today) > today ? 'expected' : 'settled'
}

/** The fields an edit and a new entry share. */
export function fieldsOf(
  values: FormValues,
  kind: EditableKind,
  { catalogs, today }: ConversionContext,
) {
  const source = sourceIdOf(catalogs, values.source)
  const payer = kind === 'expense' ? values.payerId : null
  const paidById = payer && payer !== jointMoney ? payer : null
  const categoryId =
    kind === 'expense' ? values.expenseCategoryId : values.incomeCategoryId
  return {
    accountId: paidById ? null : source.accountId,
    amountCents: values.amountCents ?? 0,
    cardId: source.cardId,
    categoryId: kind === 'transfer' ? null : (categoryId ?? null),
    date: values.date ?? today,
    notes: values.description?.trim() ?? '',
    paidById,
    status: source.cardId ? ('settled' as const) : statusOf(values, today),
    tagIds: [...(values.tagIds ?? [])],
    title: values.name?.trim() ?? '',
  }
}

const repeatOf = ({ count, repeat }: FormValues): EntryRepeat => {
  if (repeat === repeats.installments)
    return { count: count ?? 0, type: 'installments' }
  if (repeat === repeats.monthly) return { count: count ?? 0, type: 'monthly' }
  return { type: 'once' }
}

export function newEntryOf(
  values: FormValues,
  context: ConversionContext,
): NewEntry {
  const kind = values.type === 'income' ? 'income' : 'expense'
  return {
    ...fieldsOf(values, kind, context),
    kind,
    repeat: repeatOf(values),
  }
}

/** Rules across fields; the message shows under the property. */
export function validateEntry(
  values: FormValues,
  { catalogs }: ConversionContext,
  editing?: EditableKind,
): Record<string, string> {
  const kind = editing ?? (values.type === 'income' ? 'income' : 'expense')
  const { accountId, cardId } = sourceIdOf(catalogs, values.source)
  const member =
    kind === 'expense' && values.payerId && values.payerId !== jointMoney
  if (member && cardId)
    return {
      source: 'A compra no cartão da casa sai do dinheiro conjunto.',
    }
  if (member) return {}
  if (kind === 'expense')
    return accountId || cardId ? {} : { source: 'Escolha a conta ou o cartão.' }
  if (!accountId)
    return {
      source: cardId
        ? 'Uma receita entra em uma conta, não em um cartão.'
        : 'Escolha a conta.',
    }
  return values.counterpartAccountId === accountId
    ? { counterpartAccountId: 'Escolha outra conta.' }
    : {}
}

/** What the entry creates, when it is more than one transaction. */
export function entryPreview(
  values: FormValues,
  context: ConversionContext,
): string | null {
  const entry = newEntryOf(values, context)
  const { repeat } = entry
  if (
    repeat.type === 'once' ||
    !Number.isInteger(repeat.count) ||
    repeat.count < 2 ||
    repeat.count > 48 ||
    !Number.isInteger(entry.amountCents) ||
    entry.amountCents < repeat.count
  )
    return null
  const [first, second] = transactionsOf(entry, {
    entryId: 'preview',
    idOf: String,
    workspaceId: 'preview',
  }).map(({ amountCents }) => formatCents(amountCents))
  if (repeat.type === 'monthly')
    return `Serão criadas ${repeat.count} transações de ${first}, uma por mês.`
  return first === second
    ? `Serão criadas ${repeat.count} parcelas de ${first}.`
    : `Serão criadas ${repeat.count} parcelas: a primeira de ${first} e as outras de ${second}.`
}
