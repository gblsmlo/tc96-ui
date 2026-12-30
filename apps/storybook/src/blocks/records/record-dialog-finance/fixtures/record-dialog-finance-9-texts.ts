import { recordDialogFinance9Schema } from '@tc96/blocks/records/record-dialog'
import { defaultRecordDialogFinance9Labels } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-9/labels'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogFinance9PtBr = {
  labels: toPtBr(defaultRecordDialogFinance9Labels, {
    'Income of {name}': 'Renda de {name}',
    'Of every {amount} of the house': 'De cada {amount} da casa',
    'Part of {name}, in %': 'Parte de {name}, em %',
    'The parts pass the total by {percent}.':
      'As partes passam do total em {percent}.',
    '{percent} still has no one to pay it.':
      'Faltam {percent} sem ninguém para pagar.',
  }),
  schema: toPtBr(recordDialogFinance9Schema, {
    'By income': 'Pela renda',
    'Could not save the agreement.': 'Não foi possível salvar o acordo.',
    'Enter a number from 0 to 100.': 'Informe um número de 0 a 100.',
    'Enter a whole number.': 'Informe um número inteiro.',
    Equally: 'Igual',
    'House agreement': 'Acordo da casa',
    'How do you split the expenses?': 'Como vocês dividem os gastos?',
    'It counts for every expense of the house from now on.':
      'Vale para todo gasto da casa daqui em diante.',
    'Save agreement': 'Salvar acordo',
    Split: 'Divisão',
    'We choose': 'Nós escolhemos',
  }),
}
