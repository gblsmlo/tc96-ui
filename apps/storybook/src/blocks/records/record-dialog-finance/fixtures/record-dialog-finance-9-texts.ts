import { defaultRecordDialogFinance9Labels } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-9/labels'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogFinance9PtBr = {
  labels: toPtBr(defaultRecordDialogFinance9Labels, {
    Cancel: 'Cancelar',
    Close: 'Fechar',
    'We choose': 'Nós escolhemos',
    'It counts for every expense of the house from now on.':
      'Vale para todo gasto da casa daqui em diante.',
    Equally: 'Igual',
    'Could not save the agreement.': 'Não foi possível salvar o acordo.',
    'By income': 'Pela renda',
    'Income of {name}': 'Renda de {name}',
    '{percent} still has no one to pay it.':
      'Faltam {percent} sem ninguém para pagar.',
    'The parts pass the total by {percent}.':
      'As partes passam do total em {percent}.',
    'Part of {name}': 'Parte de {name}',
    'How do you split the expenses?': 'Como vocês dividem os gastos?',
    'Of every {amount} of the house': 'De cada {amount} da casa',
    'Save agreement': 'Salvar acordo',
    'Saving…': 'Salvando…',
    'House agreement': 'Acordo da casa',
  }),
}
