import { TagsProperty } from '@tc96/ui/patterns'
import { ptBRPropertyLabels } from '../../properties-labels.ts'
import {
  placementOptions,
  placementsCountLabel,
  tagOptions,
} from './tags-data.ts'
import { StatefulTags } from './tags-layouts.tsx'

export const TaskTags = () => (
  <dl className="grid grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
    <dt className="text-muted-foreground">Tarefa</dt>
    <dd>Protocolar recurso no TRT</dd>
    <dt className="text-muted-foreground">Tags</dt>
    <dd>
      <StatefulTags
        ariaLabel="Tags da tarefa"
        initialValue={['documents', 'urgent']}
        options={tagOptions}
      />
    </dd>
  </dl>
)

export const CampaignPlacements = () => (
  <div className="flex items-center justify-between gap-4 rounded-lg border px-3 py-2 text-sm">
    <span className="font-medium">Lançamento de outono</span>
    <StatefulTags
      ariaLabel="Posicionamentos"
      display="count"
      initialValue={['instagram-feed', 'instagram-stories']}
      options={placementOptions}
      variant="badge"
      labels={{ count: placementsCountLabel }}
    />
  </div>
)

export const ArchivedContact = () => (
  <div className="grid gap-2 text-sm">
    <span className="font-medium">Ana Souza</span>
    <TagsProperty
      placeholder="Adicionar uma tag"
      ariaLabel="Tags do contato"
      options={tagOptions}
      readOnly
      value={['contract', 'return']}
      variant="badge"
      labels={ptBRPropertyLabels.tags}
    />
  </div>
)
