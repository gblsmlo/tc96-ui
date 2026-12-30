import {
  type RecordSingleContact1Labels,
  recordSingleContact1Schemas,
} from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const recordSingleContact1SchemasPtBr = toPtBr(
  recordSingleContact1Schemas,
  {
    ...emailActivityTexts,
    State: 'UF',
    'Tax ID': 'CPF',
  },
)

export const recordSingleContact1Labels: RecordSingleContact1Labels = {
  ...recordSingleLabels,
  openCompany: (name) => `Abrir ${name}`,
  title: 'Título',
}
