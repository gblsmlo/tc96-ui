import {
  type RecordSingleContacts1Labels,
  recordSingleContacts1Schemas,
} from '@tc96/blocks/records/record-single-contacts/record-single-contacts-1'
import { toPtBr } from '../../../../config/translate.ts'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const recordSingleContacts1SchemasPtBr = toPtBr(
  recordSingleContacts1Schemas,
  {
    ...emailActivityTexts,
    State: 'UF',
    'Tax ID': 'CPF',
  },
)

export const recordSingleContacts1Labels: RecordSingleContacts1Labels = {
  ...recordSingleLabels,
  openCompany: (name) => `Abrir ${name}`,
  title: 'Título',
}
