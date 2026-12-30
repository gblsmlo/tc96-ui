import {
  type RecordSingleLegal2Labels,
  recordSingleLegal2Schemas,
} from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const recordSingleLegal2SchemasPtBr = toPtBr(recordSingleLegal2Schemas, {
  ...emailActivityTexts,
  Associations: 'Vínculos',
  'Case or lawsuit': 'Caso ou processo',
  'Loading associations': 'Carregando vínculos',
  'Loading fees': 'Carregando honorários',
  'New association': 'Novo vínculo',
  'No associations yet': 'Nenhum vínculo ainda',
  'No fees recorded': 'Nenhum honorário lançado',
  'No other party': 'Sem outra parte',
  'No practice area': 'Sem área',
  'Other party': 'Outra parte',
  'Practice area': 'Área do Direito',
  'Record fees': 'Lançar honorários',
  'Reverse payment': 'Estornar pagamento',
  'Send receipt': 'Enviar recibo',
})

export const recordSingleLegal2Labels: RecordSingleLegal2Labels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
  title: 'Título',
}
