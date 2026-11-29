import type {
  RecordGroupLead1CatalogLabels,
  RecordGroupLead1LabelsOverride,
  RecordGroupLead1Link,
  RecordGroupLead1Record,
} from '@tc96/ui/blocks/application/record-group/lead/record-group-lead-1'
import { priorityLabels } from '@tc96/ui/lib/vocabulary'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { shellLabels } from './shell.tsx'

export const initialStage: RecordGroupLead1Record = {
  interest: 'banking',
  urgency: null,
}

export const stageLink: RecordGroupLead1Link = {
  href: '#/agenda/consulta-inicial',
  label: 'Consulta inicial',
  meta: 'Agendada · 14 out às 10:00',
}

export const stageCatalogLabels: RecordGroupLead1CatalogLabels = {
  interest: {
    banking: 'Revisional bancária',
    family: 'Família',
    labor: 'Trabalhista',
  },
  urgency: priorityLabels,
}

export const stageLabels: RecordGroupLead1LabelsOverride = {
  ...shellLabels,
  empty: 'Nenhum dado da etapa ainda',
  fields: { interest: 'Interesse', urgency: 'Urgência' },
  loading: 'Carregando etapa',
  noInterest: 'Sem interesse',
  noUrgency: 'Sem urgência',
  select: ptBRPropertyLabels.select,
  title: 'Novo Lead',
}
