import { recordSingleContacts2Schemas } from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import { associationsTexts } from '../../shared/record-group-texts.ts'
import { emailActivityTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleContacts2SchemasPtBr = toPtBr(
  recordSingleContacts2Schemas,
  {
    ...emailActivityTexts,
    ...associationsTexts,
    State: 'UF',
    'Tax ID': 'CNPJ',
  },
)
