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
  Refunded: 'Reembolsado',
})

export const recordSingleLegal1Labels: RecordSingleLegal1Labels = {
  ...recordSingleLabels,
  decide: 'Decidir',
  decision: 'Decidir',
  decisions: {
    deadline: 'Criar prazo',
    hearing: 'Marcar audiência',
    history: 'Só histórico',
    task: 'Criar tarefa',
  },
  publicationText: 'Texto completo',
  read: 'Ler',
  reading: 'Lendo',
}
