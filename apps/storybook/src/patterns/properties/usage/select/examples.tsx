import { SelectProperty } from '@tc96/ui/patterns'
import {
  activityOptions,
  frequencyOptions,
  meetingTemplateGroups,
} from './select-data.ts'
import { StatefulSelect } from './select-layouts.tsx'

export const ActivityType = () => (
  <dl className="grid w-80 grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
    <dt className="text-muted-foreground">Atividade</dt>
    <dd>Retorno sobre a proposta</dd>
    <dt className="text-muted-foreground">Tipo</dt>
    <dd>
      <StatefulSelect
        ariaLabel="Tipo da atividade"
        initialValue="call"
        options={activityOptions}
        variant="plain"
      />
    </dd>
  </dl>
)

export const MeetingTemplate = () => (
  <div className="flex items-center gap-3 text-sm">
    <span className="text-muted-foreground">Modelo</span>
    <StatefulSelect
      ariaLabel="Modelo"
      groups={meetingTemplateGroups}
      initialValue={null}
      placeholder="Escolher modelo"
      allowEmpty
      labels={{ emptyOption: 'Sem modelo' }}
    />
  </div>
)

export const Frequency = () => (
  <div className="flex items-center gap-3 text-sm">
    <span className="text-muted-foreground">Repetir</span>
    <StatefulSelect
      ariaLabel="Frequência"
      initialValue="weekly"
      options={frequencyOptions}
      allowEmpty
      labels={{ emptyOption: 'Não repete' }}
    />
  </div>
)

export const ArchivedActivity = () => (
  <div className="grid w-80 gap-2 rounded-lg border p-4 text-sm">
    <span className="font-medium">Visita ao cliente</span>
    <span className="text-muted-foreground">Arquivada em 12/03/2026</span>
    <SelectProperty
      ariaLabel="Tipo da atividade"
      options={activityOptions}
      value="visit"
      labels={{ fallback: 'Tipo removido' }}
    />
  </div>
)
