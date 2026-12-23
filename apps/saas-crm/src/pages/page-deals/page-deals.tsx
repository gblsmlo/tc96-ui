import { PlusIcon } from '@phosphor-icons/react'
import { RecordDialogLeads1 } from '@tc96/blocks/application/record-dialog/leads/record-dialog-leads-1'
import {
  RecordPreview1,
  recordPreview1TaskSchema,
} from '@tc96/blocks/application/record-preview/record-preview-1'
import { Crm3 } from '@tc96/blocks/data/crm/crm-3'
import {
  Button,
  PageFrame,
  ptBRPropertyLabels,
  Stack,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import { dealFrom, stageOptionsFrom } from './deal-dialog.ts'
import { previewValueOf } from './deal-preview.ts'
import { dealsDefinition, useDeals } from './use-deals.ts'

const firstStageId = 'novo'

export function PageDeals() {
  const [previewedId, setPreviewedId] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [startStageId, setStartStageId] = useState(firstStageId)

  const create = (stageId: string) => {
    setStartStageId(stageId)
    setCreating(true)
  }
  const deals = useDeals({ onCreateInStage: create, onOpen: setPreviewedId })
  const { owners = [], stages = [], tags = [] } = deals.catalogs ?? {}
  const records = deals.page?.records ?? []
  const previewed = records.find(({ id }) => id === previewedId)
  const people = owners.map(({ id, label }) => ({ label, value: id }))

  return (
    <>
      <PageFrame
        header={
          <>
            <Stack align="center" className="justify-between" direction="row">
              <Text render={<h1 />} size="lg" weight="semibold">
                Negócios
              </Text>
              <Button onClick={() => create(firstStageId)} size="sm">
                <PlusIcon aria-hidden="true" />
                Novo negócio
              </Button>
            </Stack>
            {deals.writeFailed ? (
              <Text foreground="destructive" role="alert" size="sm">
                Não foi possível salvar a mudança. Tente de novo.
              </Text>
            ) : null}
          </>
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
        />
      </PageFrame>
      <RecordPreview1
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
        schema={recordPreview1TaskSchema}
        timeZone="America/Sao_Paulo"
        title={previewed?.title}
        value={previewed ? previewValueOf(previewed) : null}
      />
      <RecordDialogLeads1
        labels={{
          submit: 'Criar negócio',
          titleAncestor: 'Negócios',
          titlePlaceholder: 'Título do negócio',
          titleText: 'Novo negócio',
        }}
        onCreate={async (values) => {
          try {
            await deals.create(dealFrom(values, startStageId))
          } catch {
            throw new Error('Não foi possível criar o negócio. Tente de novo.')
          }
        }}
        onOpenChange={setCreating}
        open={creating}
        people={people}
        stageOptions={stageOptionsFrom(stages, startStageId)}
      />
    </>
  )
}
