import type {
  RecordGroupDocuments2CatalogLabels,
  RecordGroupDocuments2LabelsOverride,
  RecordGroupDocuments2Version,
} from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-2'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { shellLabels } from './shell.tsx'

export const briefCatalogLabels = {
  objective: {
    'new-appointments': 'Gerar novas consultas',
    'practice-area': 'Divulgar área de atuação',
    referrals: 'Fortalecer indicação',
  },
  status: { draft: 'Rascunho', published: 'Publicada' },
  target: {
    'booked-appointment': 'Consulta agendada',
    'whatsapp-conversation': 'Conversa no WhatsApp',
  },
} satisfies RecordGroupDocuments2CatalogLabels

export const versionsLabels: RecordGroupDocuments2LabelsOverride = {
  ...shellLabels,
  close: 'Fechar',
  draftSaved: (savedAt) => `Rascunho salvo em ${savedAt}`,
  empty: 'Nenhuma versão ainda',
  emptyFields: {
    expectedTarget: 'Sem alvo esperado',
    primaryObjective: 'Sem objetivo 1',
    secondaryObjective: 'Sem objetivo 2',
  },
  fieldOfVersion: (field, number) => `${field} da versão ${number}`,
  fields: {
    expectedTarget: 'Alvo esperado',
    primaryObjective: 'Objetivo 1',
    secondaryObjective: 'Objetivo 2',
  },
  loading: 'Carregando versões',
  publishedOn: (savedAt) => `Publicada em ${savedAt}`,
  select: ptBRPropertyLabels.select,
  title: 'Versões',
  version: (number) => `Versão ${number}`,
}

export const initialVersions: readonly RecordGroupDocuments2Version[] = [
  {
    number: 2,
    savedAt: '08 out',
    status: 'draft',
    values: {
      expectedTarget: 'whatsapp-conversation',
      primaryObjective: 'new-appointments',
      secondaryObjective: null,
    },
  },
  {
    number: 1,
    savedAt: '26 set',
    status: 'published',
    values: {
      expectedTarget: 'booked-appointment',
      primaryObjective: 'new-appointments',
      secondaryObjective: null,
    },
  },
]

export const versionStatusOf = (version: RecordGroupDocuments2Version) =>
  version.status

export const versionFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os status',
    id: 'status',
    label: propertyLabels.status,
    options: [
      { label: 'Rascunho', value: 'draft' },
      { label: 'Publicada', value: 'published' },
    ],
  },
]

export const versionSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Mais recentes', value: 'newest' },
  { label: 'Mais antigas', value: 'oldest' },
]

export const compareVersions = (
  a: RecordGroupDocuments2Version,
  b: RecordGroupDocuments2Version,
  sort: string,
) => (sort === 'oldest' ? a.number - b.number : b.number - a.number)
