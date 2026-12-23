import { RecordDialogFinance1 } from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import { RecordPreview1 } from '@tc96/blocks/application/record-preview/record-preview-1'
import {
  Finance1,
  type FinanceEntry,
} from '@tc96/blocks/data/finance/finance-1'
import { PageFrame, ptBRPropertyLabels, Stack, Text } from '@tc96/ui/web'
import { useState } from 'react'
import { entryFrom } from './entry-dialog.ts'
import { previewValueOf } from './entry-preview.ts'
import { EntrySummaryCards } from './entry-summary.tsx'
import { entriesDefinition, entriesParts, useEntries } from './use-entries.ts'
import { recordPreview1FinanceSchemaPtBr } from '../../texts/record-preview-1-finance-schema-ui.ts'
import { recordDialogFinance1PtBr } from '../../texts/record-dialog-finance-1.ts'
import { recordPreview1PtBr } from '../../texts/record-preview-1.ts'

const timeZone = 'America/Sao_Paulo'
const today = '2026-12-01'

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
          <Stack gap="4">
            {entries.writeFailed ? (
              <Text foreground="destructive" role="alert" size="sm">
                Não foi possível salvar a mudança. Tente de novo.
              </Text>
            ) : null}
            <EntrySummaryCards
              error={entries.summary.error}
              onRetry={entries.summary.retry}
              summary={entries.summary.data}
            />
          </Stack>
        }
      >
        <Finance1
          accounts={accounts}
          catalogs={{ owners }}
          counts={entries.page?.counts}
          definition={entriesDefinition}
          error={entries.error}
          filtered={Object.keys(entries.state.filters).length > 0}
          onAction={(action) => {
            if (action.type === 'create') setCreating(true)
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
          locale="pt-BR"
        />
      </PageFrame>
      <RecordPreview1
        {...recordPreview1PtBr}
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
        schema={recordPreview1FinanceSchemaPtBr}
        timeZone={timeZone}
        title={previewed?.title}
        value={previewed ? previewValueOf(previewed) : null}
        locale="pt-BR"
      />
      {dialog ? (
        <RecordDialogFinance1
          {...recordDialogFinance1PtBr('saas', 'income')}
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
          locale="pt-BR"
        />
      ) : null}
    </>
  )
}
