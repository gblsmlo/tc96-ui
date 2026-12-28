import { recordSingleCrm4Schemas } from '@tc96/blocks/records/record-single-crm/record-single-crm-4'
import { toPtBr } from '../../../../config/translate.ts'
import { crmTexts } from './crm-record-texts.ts'

export const recordSingleCrm4SchemasPtBr = toPtBr(recordSingleCrm4Schemas, {
  ...crmTexts,
  'Choose the reason': 'Escolher o motivo',
  'Choose the main contact': 'Escolher o contato principal',
  'Close date': 'Fechamento',
  'Loading main contact': 'Carregando contato principal',
  'Loss reason': 'Motivo da perda',
  'No main contact': 'Nenhum contato principal',
})
