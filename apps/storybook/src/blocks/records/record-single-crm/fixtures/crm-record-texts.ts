import type { RecordSingleCrm4Labels } from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const crmTexts = {
  ...emailActivityTexts,
  'Choose a company': 'Escolher uma empresa',
  'Loading company': 'Carregando empresa',
  'Loading opportunities': 'Carregando oportunidades',
  'New opportunity': 'Nova oportunidade',
  'No opportunities yet': 'Nenhuma oportunidade ainda',
  Opportunities: 'Oportunidades',
}

export const crmLabels: RecordSingleCrm4Labels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
  noNextStep: 'Sem próximo passo: criar um',
}
