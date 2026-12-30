import {
  type RecordSingleDocument1Labels,
  recordSingleDocument1Schemas,
} from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const recordSingleDocument1SchemasPtBr = toPtBr(
  recordSingleDocument1Schemas,
  {
    ...emailActivityTexts,
    'Chosen people': 'Pessoas escolhidas',
    Pinned: 'Fixada',
    'Only the author': 'Só quem escreveu',
  },
)

export const recordSingleDocument1Labels: RecordSingleDocument1Labels = {
  ...recordSingleLabels,
  moreActions: 'Mais ações',
  title: 'Título',
}
