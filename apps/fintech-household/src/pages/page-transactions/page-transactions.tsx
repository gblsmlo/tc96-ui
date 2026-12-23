import { ArrowsLeftRightIcon } from '@phosphor-icons/react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import {
  RecordDialogFinance7,
  recordDialogFinance7Schema,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-7'
import { Finance1 } from '@tc96/blocks/data/finance/finance-1'
import {
  Button,
  extendRecordDialog,
  PageFrame,
  ptBRPropertyLabels,
  RecordDialogForm,
  Stack,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import type { TransactionCatalogs } from '../../api/transactions.ts'
import type { Month, Transaction } from '../../domain/types.ts'
import { MonthSwitcher } from '../../shell/month-switcher.tsx'
import {
  useCanWrite,
  useFinancialMonth,
  useSession,
  useWorkspace,
} from '../../shell/session.tsx'
import { definitions, SearchText, transactionsParts } from './collection.tsx'
import { DeleteDialog } from './delete-dialog.tsx'
import {
  type EditableKind,
  entryOptions,
  entryPreview,
  entrySchema,
  fieldsOf,
  type FormValues,
  newEntryOf,
  newEntryValues,
  validateEntry,
  valuesOfTransaction,
} from './entry-dialog.ts'
import { MonthSummaryLine } from './month-summary.tsx'
import { accountOptionsOf, categoryOptionsOf, rowOf } from './rows.ts'
import { TransactionSheet } from './transaction-sheet.tsx'
import { useTransactions } from './use-transactions.ts'
import { jointMoneyOption } from './vocabulary.ts'
import { recordDialogFinance7PtBr } from '../../texts/record-dialog-finance-7.ts'

const transferSchema = extendRecordDialog(recordDialogFinance7PtBr.schema, {
  remove: { properties: ['categoryId'] },
})

type Chosen = { step: 'delete' | 'edit' | 'view'; transaction: Transaction }

/** Each workspace starts with its own filters, search and open record. */
export function PageTransactions() {
  return <Transactions key={useWorkspace().id} />
}

function Transactions() {
  const navigate = useNavigate()
  const search = useSearch({ from: '/_app/transactions' })
  const month = useFinancialMonth(search.month)
  const { members, today } = useSession()
  const workspace = useWorkspace()
  const canWrite = useCanWrite()
  const transactions = useTransactions(month.month)
  const [dialog, setDialog] = useState<'entry' | 'transfer' | null>(null)
  const [chosen, setChosen] = useState<Chosen | null>(null)

  const { catalogs, change, create, page, remove, transfer } = transactions
  const records = page?.records ?? []
  const home = workspace.kind === 'home'
  const definition =
    definitions[home ? 'home' : 'separate'][canWrite ? 'write' : 'read']

  const showMonth = (next: Month) => {
    transactions.toFirstPage()
    void navigate({ search: { month: next }, to: '/transactions' })
  }
  const close = () => {
    setChosen(null)
    change.reset()
    remove.reset()
  }

  return (
    <>
      <PageFrame
        header={
          <Stack gap="4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <MonthSwitcher month={month} onMonthChange={showMonth} />
              <div className="flex flex-wrap items-center gap-6">
                {page ? <MonthSummaryLine summary={page.summary} /> : null}
                {canWrite && catalogs ? (
                  <Button
                    onClick={() => setDialog('transfer')}
                    variant="outline"
                  >
                    <ArrowsLeftRightIcon aria-hidden="true" />
                    Transferir
                  </Button>
                ) : null}
              </div>
            </div>
            {canWrite ? null : (
              <Text foreground="muted" render={<p />} size="sm">
                Seu acesso é só de leitura.
              </Text>
            )}
          </Stack>
        }
      >
        <SearchText value={transactions.search}>
          <Finance1
            accounts={accountOptionsOf(
              catalogs?.accounts ?? [],
              catalogs?.cards ?? [],
            )}
            catalogs={{
              categories: categoryOptionsOf(catalogs?.categories ?? []),
              owners: [
                ...members.map(({ id, name }) => ({ id, label: name })),
                jointMoneyOption,
              ],
              tags: (catalogs?.tags ?? []).map(({ id, name }) => ({
                id,
                label: name,
              })),
            }}
            categories={categoryOptionsOf(catalogs?.categories ?? [])}
            counts={page?.counts}
            definition={definition}
            error={transactions.error}
            filtered={
              transactions.search !== '' ||
              Object.keys(transactions.state.filters).length > 0
            }
            onAction={(action) => {
              if (action.type === 'create') setDialog('entry')
              if (action.type === 'retry') transactions.retry()
              if (action.type === 'event')
                transactions.setSearch(action.payload)
              if (action.type === 'open') {
                const transaction = records.find(({ id }) => id === action.id)
                if (transaction) setChosen({ step: 'view', transaction })
              }
            }}
            onStateChange={transactions.onStateChange}
            pageCount={page?.pageCount}
            parts={transactionsParts}
            pending={transactions.pending}
            records={records.map((record) => rowOf(record, today))}
            state={transactions.state}
            total={page?.total}
            locale="pt-BR"
          />
        </SearchText>
      </PageFrame>

      {catalogs && dialog === 'entry' ? (
        <EntryDialog
          catalogs={catalogs}
          home={home}
          onClose={() => setDialog(null)}
          onSave={async (values) => {
            await create.mutateAsync(newEntryOf(values, { catalogs, today }))
          }}
        />
      ) : null}
      {catalogs && dialog === 'transfer' ? (
        <RecordDialogFinance7
          {...recordDialogFinance7PtBr}
          accounts={catalogs.accounts
            .filter(({ archived }) => !archived)
            .map(({ id, name, type }, index) => ({
              id,
              isDefault: index === 0,
              label: name,
              type: type === 'cash' ? 'cash' : 'bank',
            }))}
          onCreate={async (values) => {
            await transfer.mutateAsync({
              accountId: values.accountId ?? '',
              amountCents: values.amountCents ?? 0,
              counterpartAccountId: values.counterpartAccountId ?? '',
              date: values.dueOn ?? today,
            })
          }}
          onOpenChange={() => setDialog(null)}
          open
          schema={transferSchema}
          titleAncestor="Transações"
          today={today}
          locale="pt-BR"
        />
      ) : null}

      {catalogs && chosen?.step === 'view' ? (
        <TransactionSheet
          canWrite={canWrite}
          catalogs={catalogs}
          error={change.error?.message ?? null}
          members={members}
          onClose={close}
          onDelete={() => setChosen({ ...chosen, step: 'delete' })}
          onEdit={() => setChosen({ ...chosen, step: 'edit' })}
          onSettle={() =>
            change.mutate(
              { date: today, id: chosen.transaction.id, status: 'settled' },
              { onSuccess: close },
            )
          }
          settling={change.isPending}
          today={today}
          transaction={chosen.transaction}
        />
      ) : null}
      {catalogs && chosen?.step === 'edit' ? (
        <EntryDialog
          catalogs={catalogs}
          current={chosen.transaction}
          home={home}
          onClose={close}
          onSave={async (values) => {
            const { kind, id } = chosen.transaction
            await change.mutateAsync({
              ...fieldsOf(values, kind as EditableKind, { catalogs, today }),
              ...(kind === 'transfer'
                ? { counterpartAccountId: values.counterpartAccountId }
                : {}),
              id,
            })
          }}
        />
      ) : null}
      {chosen?.step === 'delete' ? (
        <DeleteDialog
          error={remove.error?.message ?? null}
          onClose={close}
          onDelete={(scope) =>
            remove.mutate(
              { id: chosen.transaction.id, scope },
              { onSuccess: close },
            )
          }
          pending={remove.isPending}
          transaction={chosen.transaction}
        />
      ) : null}
    </>
  )
}

interface EntryDialogProps {
  catalogs: TransactionCatalogs
  /** The transaction being edited; without it the dialog records a new entry. */
  current?: Transaction
  home: boolean
  onClose: () => void
  onSave: (values: FormValues) => Promise<void>
}

function EntryDialog({
  catalogs,
  current,
  home,
  onClose,
  onSave,
}: Readonly<EntryDialogProps>) {
  const { members, today } = useSession()
  const context = { catalogs, today }
  const editing = current?.kind as EditableKind | undefined

  return (
    <RecordDialogForm
      defaultValues={
        current
          ? valuesOfTransaction(current, catalogs)
          : newEntryValues(catalogs, today)
      }
      displayLabels={ptBRPropertyLabels}
      layout="row"
      locale="pt-BR"
      onCreate={(values) => onSave(values as unknown as FormValues)}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open
      options={entryOptions(catalogs, members, current)}
      schema={entrySchema({ editing, home })}
      titleAncestor="Transações"
      today={today}
      validate={(values) =>
        validateEntry(values as unknown as FormValues, context, editing)
      }
    >
      {current
        ? undefined
        : (values) => {
            const preview = entryPreview(
              values as unknown as FormValues,
              context,
            )
            return preview ? (
              <Text foreground="muted" render={<p />} role="status" size="sm">
                {preview}
              </Text>
            ) : null
          }}
    </RecordDialogForm>
  )
}
