import { recordSingleContacts1Schemas } from '@tc96/blocks/records/record-single-contacts/record-single-contacts-1'
import { toPtBr } from '../../../../config/translate.ts'
import { recordSingleSchemaTexts } from '../../shared/record-single/record-single-texts.ts'

export const recordSingleContacts1SchemasPtBr = toPtBr(
  recordSingleContacts1Schemas,
  {
    ...recordSingleSchemaTexts,
    Activity: 'Atividades',
    State: 'UF',
    'Tax ID': 'CPF',
  },
)
