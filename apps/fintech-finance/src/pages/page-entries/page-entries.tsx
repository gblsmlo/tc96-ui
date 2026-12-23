import { PlusIcon } from '@phosphor-icons/react'
import { RecordDialogFinance1 } from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import {
  RecordPreview1,
  recordPreview1FinanceSchema,
} from '@tc96/blocks/application/record-preview/record-preview-1'
import {
  Stats8,
  type Stats8Summary,
} from '@tc96/blocks/application/stats/stats-8'
import {
  Finance1,
  type FinanceEntry,
} from '@tc96/blocks/data/finance/finance-1'
import {
  Button,
  PageFrame,
  ptBRPropertyLabels,
  Stack,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import { entryFrom } from './entry-dialog.ts'
import { previewValueOf } from './entry-preview.ts'
import { entriesDefinition, entriesParts, useEntries } from './use-entries.ts'

const timeZone = 'America/Sao_Paulo'
const today = '2026-12-01'

/** `Stats8` asks for a summary also while it shows the loading or the error state. */
const unreadSummary: Stats8Summary = {
  closingBalanceCents: 0,
  from: today,
  inflowCents: 0,
  openingBalanceCents: 0,
  outflowCents: 0,
  scope: 'all',
  to: today,
}

const readOnly = (entry: FinanceEntry): FinanceEntry => ({
  ...entry,
  canEdit: false,
  canEditAmount: false,
  canEditDue: false,
  canEditStatus: false,
})

export function PageEntries() {
  const [creating, setCreating] = useState(false)
  const [previewedId, setPreviewedId] = useState<string | null>(null)
  const entries = useEntries()
  const { accounts = [], dialog, owners = [] } = entries.catalogs ?? {}
  const records = entries.page?.records ?? []
  const previewed = records.find(({ id }) => id === previewedId)

  return (
    <>
      <PageFrame
        header={
          <>
            <Stack align="center" direction="row" justify="between">
              <Text render={<h1 />} size="lg" weight="semibold">
                Lançamentos
              </Text>
              <Button onClick={() => setCreating(true)} size="sm">
                <PlusIcon aria-hidden="true" />
                Novo lançamento
              </Button>
            </Stack>
            {entries.writeFailed ? (
              <Text foreground="destructive" role="alert" size="sm">
                Não foi possível salvar a mudança. Tente de novo.
              </Text>
            ) : null}
          </>
        }
      >
        <Stack gap="4">
          <Stats8
            error={entries.summary.error}
            onRetry={entries.summary.retry}
            pending={entries.summary.pending}
            summary={entries.summary.data ?? unreadSummary}
          />
          <Finance1
            accounts={accounts}
            catalogs={{ owners }}
            counts={entries.page?.counts}
            definition={entriesDefinition}
            error={entries.error}
            filtered={Object.keys(entries.state.filters).length > 0}
            onAction={(action) => {
              if (action.type === 'open') setPreviewedId(action.id)
              if (action.type === 'retry') entries.retry()
            }}
            onStateChange={entries.onStateChange}
            pageCount={entries.page?.pageCount}
            parts={entriesParts}
            pending={entries.pending}
            records={records.map(readOnly)}
            state={entries.state}
            total={entries.page?.total}
          />
        </Stack>
      </PageFrame>
      <RecordPreview1
        displayLabels={ptBRPropertyLabels}
        groups={{
          info: {
            options: {
              createdBy: owners.map(({ id, label }) => ({ label, value: id })),
            },
          },
        }}
        moreActions={
          previewed?.canSettle ? [{ id: 'settle', label: 'Quitar' }] : []
        }
        onMoreAction={() => {
          if (previewed) entries.settle(previewed.id)
        }}
        onOpenChange={(open) => {
          if (!open) setPreviewedId(null)
        }}
        open={previewedId !== null}
        schema={recordPreview1FinanceSchema}
        timeZone={timeZone}
        title={previewed?.title}
        value={previewed ? previewValueOf(previewed) : null}
      />
      {dialog ? (
        <RecordDialogFinance1
          accounts={dialog.accounts}
          categories={dialog.categories}
          category="saas"
          defaultValues={{ ownerId: dialog.currentUserId }}
          onCreate={async (values) => {
            try {
              await entries.create(entryFrom(values))
            } catch {
              throw new Error(
                'Não foi possível criar o lançamento. Tente de novo.',
              )
            }
          }}
          onOpenChange={setCreating}
          open={creating}
          options={{ clientId: dialog.clients, ownerId: dialog.owners }}
          timeZone={timeZone}
          today={today}
          type="income"
        />
      ) : null}
    </>
  )
}
