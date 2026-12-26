import { recordDialogGoals1Schema } from '@tc96/blocks/records/record-dialog-goals/record-dialog-goals-1'
import { defaultRecordDialogGoals1Labels } from '@tc96/blocks/records/record-dialog-goals/record-dialog-goals-1/labels'
import { toPtBr } from '../../../../config/translate.ts'

export const recordDialogGoals1PtBr = {
  labels: toPtBr(defaultRecordDialogGoals1Labels, {
    'Choose a month after this one.': 'Escolha um mês depois deste.',
    'It fits: about {free} is free in a month.':
      'Cabe: costuma sobrar {free} por mês.',
    'It is {amount} above the {free} usually free in a month.':
      'Passa em {amount} do que costuma sobrar por mês, {free}.',
    'What it takes': 'Quanto guardar',
    '{amount} a month, for {count} months':
      '{amount} por mês, durante {count} meses',
    '{amount} is already put aside and counts here.':
      'Já conta com os {amount} guardados.',
  }),
  schema: toPtBr(recordDialogGoals1Schema, {
    Cancel: 'Cancelar',
    Close: 'Fechar',
    'Could not save the goal.': 'Não foi possível salvar a meta.',
    'Fill in this field.': 'Preencha este campo.',
    'Invalid amount.': 'Valor inválido.',
    'The amount must be greater than zero.':
      'O valor precisa ser maior que zero.',
    'Add the amount': 'Informe o valor',
    'Choose the date': 'Escolha a data',
    'Create goal': 'Criar meta',
    'Creating…': 'Criando…',
    'Total cost': 'Quanto custa',
    Name: 'Nome',
    'New goal': 'Nova meta',
    'Say what it costs and by when. The dialog works out how much to put aside in a month.':
      'Diga quanto custa e até quando. A conta de quanto guardar por mês sai pronta.',
    'What you want': 'O que você quer',
    'Ready by': 'Pronta até',
    'What is the money for?': 'Para que é o dinheiro?',
  }),
}
