import type {
  RecordGroupActivity1Entry,
  RecordGroupActivity1Labels,
} from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-1'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

const gabriel = { label: 'Gabriel Melo', value: 'gabriel' }
const ana = { label: 'Ana Souza', value: 'ana' }

export const activityLabels: Partial<RecordGroupActivity1Labels> = {
  ...shellLabels,
  add: 'Registrar atividade',
  empty: 'Nenhuma atividade ainda',
  loading: 'Carregando atividades',
  title: 'Atividade',
}

export const activityEntries: readonly RecordGroupActivity1Entry[] = [
  {
    actor: gabriel,
    at: '2026-09-09T14:20',
    atLabel: 'há 1 mês',
    atTitle: '09/09/2026 14:20',
    id: 'company',
    object: 'PayPal',
    preposition: 'para',
    subject: 'Empresa',
    verb: 'alterou',
  },
  {
    actor: { label: 'Automação', value: 'system' },
    at: '2026-09-09T14:19',
    atLabel: 'há 1 mês',
    atTitle: '09/09/2026 14:19',
    id: 'stage',
    object: 'Qualificado',
    preposition: 'para',
    subject: propertyLabels.stage,
    system: true,
    verb: 'moveu',
  },
  {
    actor: ana,
    at: '2026-09-09T14:15',
    atLabel: 'há 1 mês',
    atTitle: '09/09/2026 14:15',
    id: 'created',
    subject: 'Pessoa',
    verb: 'criou',
  },
]

const activityKinds: Record<string, string> = {
  company: 'update',
  created: 'create',
  stage: 'automation',
}

export const activityKindOf = (entry: RecordGroupActivity1Entry) =>
  activityKinds[entry.id] ?? 'update'

export const activityFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os tipos',
    id: 'kind',
    label: propertyLabels.type,
    options: [
      { label: 'Criação', value: 'create' },
      { label: 'Alteração', value: 'update' },
      { label: 'Automação', value: 'automation' },
    ],
  },
]

export const activitySortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Mais recentes', value: 'newest' },
  { label: 'Mais antigas', value: 'oldest' },
]

export const compareActivity = (
  a: RecordGroupActivity1Entry,
  b: RecordGroupActivity1Entry,
  sort: string,
) => (sort === 'oldest' ? a.at.localeCompare(b.at) : b.at.localeCompare(a.at))
