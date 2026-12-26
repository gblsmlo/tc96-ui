import { recordDialogGoals2Schema } from '@tc96/blocks/records/record-dialog-goals/record-dialog-goals-2'
import { defaultRecordDialogGoals2Labels } from '@tc96/blocks/records/record-dialog-goals/record-dialog-goals-2/labels'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogGoals2PtBr = {
  labels: toPtBr(defaultRecordDialogGoals2Labels, {
    Complete: 'Completa',
    'How much goes to each goal': 'Quanto vai para cada meta',
    'Needs {amount}': 'Faltam {amount}',
    'Ready in {date}': 'Pronta em {date}',
    'Stays as a cushion': 'Fica de reserva',
    'The parts are {amount} above the amount.':
      'As partes passam {amount} do valor.',
    'There are still {amount} in open bills. Keep that much out of the goals.':
      'Ainda há {amount} em contas abertas. Deixe esse valor fora das metas.',
  }),
  schema: toPtBr(recordDialogGoals2Schema, {
    Cancel: 'Cancelar',
    Close: 'Fechar',
    'Could not save the goal.': 'Não foi possível salvar a meta.',
    'Fill in this field.': 'Preencha este campo.',
    'Invalid amount.': 'Valor inválido.',
    'The amount must be greater than zero.':
      'O valor precisa ser maior que zero.',
    'Amount to split': 'Valor para dividir',
    'Could not split the money.': 'Não foi possível dividir o dinheiro.',
    'Add the amount': 'Informe o valor',
    'Say how much was left and how much goes to each goal. The rest stays as a cushion.':
      'Diga quanto sobrou e quanto vai para cada meta. O resto fica de reserva.',
    'What was left': 'O que sobrou',
    'Put it aside': 'Guardar',
    'Saving…': 'Salvando…',
    'Split what was left': 'Dividir o que sobrou',
  }),
}
