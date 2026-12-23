import { RecordDialogLeads1 } from '@tc96/blocks/application/record-dialog/leads/record-dialog-leads-1'
import { RecordPreview1 } from '@tc96/blocks/application/record-preview/record-preview-1'
import { Crm3 } from '@tc96/blocks/data/crm/crm-3'
import { PageFrame, ptBRPropertyLabels, Text } from '@tc96/ui/web'
import { useState } from 'react'
import { dealDialogVocabulary } from '../../vocabulary.ts'
import { dealFrom, stageOptionsFrom } from './deal-dialog.ts'
import { previewValueOf } from './deal-preview.ts'
import { dealsDefinition, useDeals } from './use-deals.ts'
import { recordPreview1TaskSchemaPtBr } from '../../texts/record-preview-1-task-schema-ui.ts'
import { recordDialogLeads1PtBr } from '../../texts/record-dialog-leads-1.ts'
import { recordPreview1PtBr } from '../../texts/record-preview-1.ts'

const firstStageId = 'novo'

export function PageDeals() {
  const [previewedId, setPreviewedId] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [startStageId, setStartStageId] = useState(firstStageId)
  const deals = useDeals({
    onCreate: (stageId = firstStageId) => {
      setStartStageId(stageId)
      setCreating(true)
    },
    onOpen: setPreviewedId,
  })
  const { owners = [], stages = [], tags = [] } = deals.catalogs ?? {}
  const records = deals.page?.records ?? []
  const previewed = records.find(({ id }) => id === previewedId)
  const people = owners.map(({ id, label }) => ({ label, value: id }))

  return (
    <>
      <PageFrame
        header={
          deals.writeFailed ? (
            <Text foreground="destructive" role="alert" size="sm">
              Não foi possível salvar a mudança. Tente de novo.
            </Text>
          ) : null
        }
      >
        <Crm3
          definition={dealsDefinition}
          error={deals.error}
          filtered={Object.keys(deals.state.filters).length > 0}
          onAction={deals.onAction}
          onStateChange={deals.onStateChange}
          owners={owners}
          pageCount={deals.page?.pageCount}
          pending={deals.pending}
          records={records}
          stages={stages}
          state={deals.state}
          tags={tags}
          total={deals.page?.total}
          locale="pt-BR"
        />
      </PageFrame>
      <RecordPreview1
        {...recordPreview1PtBr}
        description={previewed?.contact ?? undefined}
        displayLabels={ptBRPropertyLabels}
        groups={{
          info: { options: { createdBy: people } },
          properties: { options: { owner: people } },
        }}
        onOpenChange={(open) => {
          if (!open) setPreviewedId(null)
        }}
        open={previewedId !== null}
        schema={recordPreview1TaskSchemaPtBr}
        timeZone="America/Sao_Paulo"
        title={previewed?.title}
        value={previewed ? previewValueOf(previewed) : null}
        locale="pt-BR"
      />
      <RecordDialogLeads1
        defaultValues={{ stage: startStageId }}
        labels={{ ...recordDialogLeads1PtBr.labels, ...dealDialogVocabulary }}
        onCreate={async (values) => {
          try {
            await deals.create(dealFrom(values))
          } catch {
            throw new Error('Não foi possível criar o negócio. Tente de novo.')
          }
        }}
        onOpenChange={setCreating}
        open={creating}
        people={people}
        stageOptions={stageOptionsFrom(stages)}
      />
    </>
  )
}
