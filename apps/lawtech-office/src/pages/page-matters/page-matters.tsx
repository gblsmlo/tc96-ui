import { PlusIcon } from '@phosphor-icons/react'
import { useQuery } from '@tanstack/react-query'
import { RecordDialogLegal1 } from '@tc96/blocks/application/record-dialog/legal/record-dialog-legal-1'
import {
  RecordPreview1,
  recordPreview1MatterSchema,
} from '@tc96/blocks/application/record-preview/record-preview-1'
import { Legal1, legalMatterTakesPhase } from '@tc96/blocks/data/legal/legal-1'
import {
  Button,
  PageFrame,
  ptBRPropertyLabels,
  Stack,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import { matterFilesQuery } from '../../api/matters.ts'
import { matterFrom } from './matter-dialog.ts'
import { previewValueOf } from './matter-preview.ts'
import { mattersDefinition, mattersParts, useMatters } from './use-matters.ts'

const timeZone = 'America/Sao_Paulo'
const currentUserId = 'beatriz'

const initialsOf = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

export function PageMatters() {
  const [creating, setCreating] = useState(false)
  const [previewedId, setPreviewedId] = useState<string | null>(null)
  const matters = useMatters({ onOpen: setPreviewedId })
  const catalogs = matters.catalogs
  const { clients = [], people = [], phases = [], tags = [] } = catalogs ?? {}
  const records = matters.page?.records ?? []
  const previewed = records.find(({ id }) => id === previewedId)
  const files = useQuery({
    ...matterFilesQuery(previewedId ?? ''),
    enabled: previewedId !== null,
  })
  const owners = people.map(({ id, label }) => ({
    fallback: initialsOf(label),
    label,
    value: id,
  }))
  const phasesOf = (kind: 'lawsuit' | 'matter') =>
    phases.filter((phase) => legalMatterTakesPhase({ kind }, phase))
  const filesStatus = () => {
    if (files.isError) return 'error'
    return files.data ? 'ready' : 'loading'
  }

  return (
    <>
      <PageFrame
        header={
          <>
            <Stack align="center" className="justify-between" direction="row">
              <Text render={<h1 />} size="lg" weight="semibold">
                Processos
              </Text>
              <Button onClick={() => setCreating(true)} size="sm">
                <PlusIcon aria-hidden="true" />
                Novo processo
              </Button>
            </Stack>
            {matters.writeFailed ? (
              <Text foreground="destructive" role="alert" size="sm">
                Não foi possível salvar a mudança. Tente de novo.
              </Text>
            ) : null}
          </>
        }
      >
        <Legal1
          catalogs={{ clients, people, phases, tags }}
          counts={matters.page?.counts}
          definition={mattersDefinition}
          error={matters.error}
          filtered={Object.keys(matters.state.filters).length > 0}
          onAction={matters.onAction}
          onStateChange={matters.onStateChange}
          pageCount={matters.page?.pageCount}
          parts={mattersParts}
          pending={matters.pending}
          records={records}
          state={matters.state}
          total={matters.page?.total}
        />
      </PageFrame>
      <RecordPreview1
        description={previewed?.number ?? undefined}
        displayLabels={ptBRPropertyLabels}
        groups={{
          info: { options: { createdBy: owners } },
          parties: {
            options: {
              client: clients.map(({ label }) => ({
                fallback: initialsOf(label),
                label,
                value: label,
              })),
            },
          },
          properties: {
            options: {
              owner: owners,
              phase: phases.map(({ id, label }) => ({ label, value: id })),
              tags: tags.map(({ id, label }) => ({ label, value: id })),
            },
          },
        }}
        onOpenChange={(open) => {
          if (!open) setPreviewedId(null)
        }}
        onRetry={() => void files.refetch()}
        open={previewedId !== null}
        schema={recordPreview1MatterSchema}
        status={filesStatus()}
        timeZone={timeZone}
        title={previewed?.title}
        value={
          previewed && files.data ? previewValueOf(previewed, files.data) : null
        }
      />
      {catalogs ? (
        <RecordDialogLegal1
          actions={catalogs.actions}
          clients={clients.map(({ id, label }) => ({
            fallback: initialsOf(label),
            label,
            value: id,
          }))}
          contracts={catalogs.contracts}
          currentUserId={currentUserId}
          divisions={catalogs.divisions}
          kind="lawsuit"
          lawyers={[]}
          matterPhases={phasesOf('matter')}
          onOpenChange={setCreating}
          onSave={async (values) => {
            try {
              await matters.create(matterFrom(values, clients))
            } catch {
              throw new Error(
                'Não foi possível criar o processo. Tente de novo.',
              )
            }
          }}
          open={creating}
          owners={owners}
          phases={phasesOf('lawsuit')}
          source="manual"
          subjects={catalogs.subjects}
          timeZone={timeZone}
          venues={catalogs.venues}
        />
      ) : null}
    </>
  )
}
