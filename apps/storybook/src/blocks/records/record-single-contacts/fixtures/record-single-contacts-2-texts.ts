import { recordSingleContacts2Schemas } from '@tc96/blocks/records/record-single-contacts/record-single-contacts-2'
import { toPtBr } from '../../../../config/translate.ts'
import { recordSingleSchemaTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleContacts2SchemasPtBr = toPtBr(
  recordSingleContacts2Schemas,
  {
    ...recordSingleSchemaTexts,
    Activity: 'Atividades',
    State: 'UF',
    'Tax ID': 'CNPJ',
  },
)
