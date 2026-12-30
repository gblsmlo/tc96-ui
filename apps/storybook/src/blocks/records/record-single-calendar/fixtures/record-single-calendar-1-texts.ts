import {
  type RecordSingleCalendar1Labels,
  recordSingleCalendar1Schemas,
} from '@tc96/blocks/records/record-single'
import { toPtBr } from '../../../../config/translate.ts'
import {
  emailActivityTexts,
  recordSingleLabels,
} from '../../shared/record-single/record-single-texts.ts'

export const recordSingleCalendar1SchemasPtBr = toPtBr(
  recordSingleCalendar1Schemas,
  {
    ...emailActivityTexts,
    'Canceled on': 'Cancelado em',
    'Meeting link': 'Link da reunião',
    'No format': 'Sem formato',
    'No meeting link': 'Sem link',
    'No participants': 'Sem participantes',
  },
)

export const recordSingleCalendar1Labels: RecordSingleCalendar1Labels = {
  ...recordSingleLabels,
  description: 'Descrição',
  descriptionPlaceholder: 'Adicione uma descrição',
  moreActions: 'Mais ações',
  title: 'Título',
}
