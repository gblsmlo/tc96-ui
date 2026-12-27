import {
  type RecordSingleLegal1Labels,
  recordSingleLegal1Schemas,
} from '@tc96/blocks/records/record-single-legal/record-single-legal-1'
import { toPtBr } from '../../../../config/translate.ts'
import {
  recordSingleLabels,
  recordSingleSchemaTexts,
} from '../../shared/record-single/record-single-texts.ts'

export const recordSingleLegal1SchemasPtBr = toPtBr(recordSingleLegal1Schemas, {
  ...recordSingleSchemaTexts,
  Activity: 'Atividades',
  'Filter, group and sort': 'Filtrar, agrupar e ordenar',
  'Group by': 'Agrupar por',
})

export const recordSingleLegal1Labels: RecordSingleLegal1Labels = {
  ...recordSingleLabels,
  cancelPublication: 'Cancelar',
  closePublication: 'Fechar',
  decisions: {
    deadline: 'Criar prazo',
    hearing: 'Marcar audiência',
    history: 'Só histórico',
    task: 'Criar tarefa',
  },
  publication: 'Publicação',
}
