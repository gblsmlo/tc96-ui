import type { FinanceRecordDialogLabels } from '@tc96/blocks/records/shared/record-dialog/finance-labels'
import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordDialogFinance1LawtechExpenseTexts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição da despesa',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    dueOn: {
      label: vocabulary.property.due,
      labelWhen: {
        label: '1º vencimento',
      },
      placeholder: 'Escolher vencimento',
    },
    installments: {
      label: 'Parcelas',
      options: {
        '1': {
          label: 'À vista',
        },
        '2': {
          label: '2x',
        },
        '3': {
          label: '3x',
        },
        '4': {
          label: '4x',
        },
        '5': {
          label: '5x',
        },
        '6': {
          label: '6x',
        },
        '7': {
          label: '7x',
        },
        '8': {
          label: '8x',
        },
        '9': {
          label: '9x',
        },
        '10': {
          label: '10x',
        },
        '11': {
          label: '11x',
        },
        '12': {
          label: '12x',
        },
        '18': {
          label: '18x',
        },
        '24': {
          label: '24x',
        },
        '36': {
          label: '36x',
        },
        '48': {
          label: '48x',
        },
        '60': {
          label: '60x',
        },
        '120': {
          label: '120x',
        },
      },
      placeholder: 'Escolher parcelas',
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    caseId: {
      label: vocabulary.property.case,
      placeholder: 'Escolher caso ou processo',
    },
    categoryId: {
      label: vocabulary.property.category,
      placeholder: 'Escolher categoria',
    },
    costCenterId: {
      label: vocabulary.property.costCenter,
      placeholder: 'Escolher centro de custo',
    },
    ownerId: {
      label: vocabulary.property.owner,
      placeholder: 'Escolher responsável',
    },
  },
  groups: {
    values: {
      label: 'Valores',
    },
    classification: {
      label: 'Classificação',
    },
  },
  texts: {
    titleAncestor: 'Lançamentos',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Criando…',
    title: 'Novo lançamento',
    titleRequired: 'Dê uma descrição ao lançamento.',
    submit: 'Criar despesa',
  },
} satisfies TextTree

export const recordDialogFinance1LawtechIncomeTexts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição da receita',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    dueOn: {
      label: vocabulary.property.due,
      labelWhen: {
        label: '1º vencimento',
      },
      placeholder: 'Escolher vencimento',
    },
    installments: {
      label: 'Parcelas',
      options: {
        '1': {
          label: 'À vista',
        },
        '2': {
          label: '2x',
        },
        '3': {
          label: '3x',
        },
        '4': {
          label: '4x',
        },
        '5': {
          label: '5x',
        },
        '6': {
          label: '6x',
        },
        '7': {
          label: '7x',
        },
        '8': {
          label: '8x',
        },
        '9': {
          label: '9x',
        },
        '10': {
          label: '10x',
        },
        '11': {
          label: '11x',
        },
        '12': {
          label: '12x',
        },
        '18': {
          label: '18x',
        },
        '24': {
          label: '24x',
        },
        '36': {
          label: '36x',
        },
        '48': {
          label: '48x',
        },
        '60': {
          label: '60x',
        },
        '120': {
          label: '120x',
        },
      },
      placeholder: 'Escolher parcelas',
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    clientId: {
      label: vocabulary.property.client,
      placeholder: 'Escolher cliente',
    },
    contractId: {
      label: vocabulary.property.contract,
      placeholder: 'Escolher contrato',
    },
    feeType: {
      label: vocabulary.property.feeType,
      options: {
        contractual: {
          label: 'Contratual',
        },
        sucumbencia: {
          label: 'Sucumbência',
        },
      },
      placeholder: 'Escolher tipo de honorário',
    },
    caseId: {
      label: vocabulary.property.case,
      placeholder: 'Escolher caso ou processo',
    },
    categoryId: {
      label: vocabulary.property.category,
      placeholder: 'Escolher categoria',
    },
    costCenterId: {
      label: vocabulary.property.costCenter,
      placeholder: 'Escolher centro de custo',
    },
    ownerId: {
      label: vocabulary.property.owner,
      placeholder: 'Escolher responsável',
    },
  },
  groups: {
    values: {
      label: 'Valores',
    },
    links: {
      label: 'Vínculos',
    },
    classification: {
      label: 'Classificação',
    },
  },
  texts: {
    titleAncestor: 'Lançamentos',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Criando…',
    title: 'Novo lançamento',
    titleRequired: 'Dê uma descrição ao lançamento.',
    submit: 'Criar receita',
  },
} satisfies TextTree

export const recordDialogFinance1SaasExpenseTexts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição da despesa',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    dueOn: {
      label: vocabulary.property.due,
      labelWhen: {
        label: '1º vencimento',
      },
      placeholder: 'Escolher vencimento',
    },
    installments: {
      label: 'Parcelas',
      options: {
        '1': {
          label: 'À vista',
        },
        '2': {
          label: '2x',
        },
        '3': {
          label: '3x',
        },
        '4': {
          label: '4x',
        },
        '5': {
          label: '5x',
        },
        '6': {
          label: '6x',
        },
        '7': {
          label: '7x',
        },
        '8': {
          label: '8x',
        },
        '9': {
          label: '9x',
        },
        '10': {
          label: '10x',
        },
        '11': {
          label: '11x',
        },
        '12': {
          label: '12x',
        },
        '18': {
          label: '18x',
        },
        '24': {
          label: '24x',
        },
        '36': {
          label: '36x',
        },
        '48': {
          label: '48x',
        },
        '60': {
          label: '60x',
        },
        '120': {
          label: '120x',
        },
      },
      placeholder: 'Escolher parcelas',
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    categoryId: {
      label: vocabulary.property.category,
      placeholder: 'Escolher categoria',
    },
    ownerId: {
      label: vocabulary.property.owner,
      placeholder: 'Escolher responsável',
    },
  },
  groups: {
    values: {
      label: 'Valores',
    },
    classification: {
      label: 'Classificação',
    },
  },
  texts: {
    titleAncestor: 'Lançamentos',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Criando…',
    title: 'Novo lançamento',
    titleRequired: 'Dê uma descrição ao lançamento.',
    submit: 'Criar despesa',
  },
} satisfies TextTree

export const recordDialogFinance1SaasIncomeTexts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição da receita',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    dueOn: {
      label: vocabulary.property.due,
      labelWhen: {
        label: '1º vencimento',
      },
      placeholder: 'Escolher vencimento',
    },
    installments: {
      label: 'Parcelas',
      options: {
        '1': {
          label: 'À vista',
        },
        '2': {
          label: '2x',
        },
        '3': {
          label: '3x',
        },
        '4': {
          label: '4x',
        },
        '5': {
          label: '5x',
        },
        '6': {
          label: '6x',
        },
        '7': {
          label: '7x',
        },
        '8': {
          label: '8x',
        },
        '9': {
          label: '9x',
        },
        '10': {
          label: '10x',
        },
        '11': {
          label: '11x',
        },
        '12': {
          label: '12x',
        },
        '18': {
          label: '18x',
        },
        '24': {
          label: '24x',
        },
        '36': {
          label: '36x',
        },
        '48': {
          label: '48x',
        },
        '60': {
          label: '60x',
        },
        '120': {
          label: '120x',
        },
      },
      placeholder: 'Escolher parcelas',
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    clientId: {
      label: vocabulary.property.client,
      placeholder: 'Escolher cliente',
    },
    categoryId: {
      label: vocabulary.property.category,
      placeholder: 'Escolher categoria',
    },
    ownerId: {
      label: vocabulary.property.owner,
      placeholder: 'Escolher responsável',
    },
  },
  groups: {
    values: {
      label: 'Valores',
    },
    classification: {
      label: 'Classificação',
    },
  },
  texts: {
    titleAncestor: 'Lançamentos',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Criando…',
    title: 'Novo lançamento',
    titleRequired: 'Dê uma descrição ao lançamento.',
    submit: 'Criar receita',
  },
} satisfies TextTree

export const recordDialogFinance2Texts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição da despesa',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    dueOn: {
      label: 'Pago em',
      placeholder: 'Escolher data',
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    categoryId: {
      label: vocabulary.property.category,
      placeholder: 'Escolher categoria',
    },
    costCenterId: {
      label: vocabulary.property.costCenter,
      placeholder: 'Escolher centro de custo',
    },
    reimbursable: {
      label: 'Reembolsável pelo cliente',
    },
    receipts: {
      label: 'Comprovantes',
    },
  },
  groups: {
    payment: {
      label: 'Pagamento',
    },
    classification: {
      label: 'Classificação',
    },
  },
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submit: 'Adicionar despesa',
    submitting: 'Adicionando…',
    title: 'Nova despesa',
    titleRequired: 'Dê uma descrição à despesa.',
  },
} satisfies TextTree

export const recordDialogFinance3Texts = {
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    receivedOn: {
      label: 'Recebido em',
      placeholder: 'Escolher data',
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    alvaraNumber: {
      label: 'Número do alvará',
      placeholder: 'Adicionar número',
    },
    sucumbenciaCents: {
      label: 'Sucumbência',
    },
    sucumbenciaPayerId: {
      label: 'Pagador da sucumbência',
      placeholder: 'Escolher pagador',
    },
  },
  groups: {
    alvara: {
      label: 'Alvará',
    },
    sucumbencia: {
      label: 'Sucumbência',
    },
    division: {
      label: 'Divisão do alvará',
    },
  },
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submit: 'Confirmar divisão',
    submitting: 'Confirmando…',
    title: 'Registrar alvará',
  },
} satisfies TextTree

export const recordDialogFinance4ReceivedTexts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    dueOn: {
      label: 'Recebido em',
      placeholder: 'Escolher data',
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    clientId: {
      label: vocabulary.property.client,
      placeholder: 'Escolher cliente',
    },
    caseId: {
      label: vocabulary.property.case,
      placeholder: 'Escolher caso ou processo',
    },
    ownerId: {
      label: vocabulary.property.owner,
      placeholder: 'Escolher responsável',
    },
  },
  groups: {
    values: {
      label: 'Valores',
    },
    links: {
      label: 'Vínculos',
    },
  },
  texts: {
    titleAncestor: 'Dinheiro do cliente',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Salvando…',
    titleRequired: 'Dê uma descrição ao valor.',
    submit: 'Registrar recebimento',
    title: 'Valor de cliente recebido',
  },
} satisfies TextTree

export const recordDialogFinance4TransferTexts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    dueOn: {
      label: 'Repasse em',
      placeholder: 'Escolher data',
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    clientId: {
      label: vocabulary.property.client,
      placeholder: 'Escolher cliente',
    },
    caseId: {
      label: vocabulary.property.case,
      placeholder: 'Escolher caso ou processo',
    },
    ownerId: {
      label: vocabulary.property.owner,
      placeholder: 'Escolher responsável',
    },
  },
  groups: {
    values: {
      label: 'Valores',
    },
    links: {
      label: 'Vínculos',
    },
  },
  texts: {
    titleAncestor: 'Dinheiro do cliente',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Salvando…',
    titleRequired: 'Dê uma descrição ao valor.',
    submit: 'Registrar repasse',
    title: 'Repasse ao cliente',
  },
} satisfies TextTree

export const recordDialogFinance5FintechTexts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição do pagamento',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    occurredAt: {
      label: vocabulary.property.schedule,
      placeholder: 'Escolher data',
    },
    status: {
      label: vocabulary.property.status,
      options: {
        pending: {
          label: vocabulary.state.pending,
        },
        settled: {
          label: vocabulary.state.paid,
        },
      },
      placeholder: 'Escolher status',
    },
    method: {
      label: vocabulary.property.method,
      options: {
        pix: {
          label: 'Pix',
        },
        card: {
          label: 'Cartão',
        },
        boleto: {
          label: 'Boleto',
        },
      },
      placeholder: 'Escolher forma de pagamento',
    },
    lastFour: {
      label: 'Final do cartão',
      placeholder: 'Informar final',
    },
    client: {
      label: vocabulary.property.client,
      placeholder: 'Informar cliente',
    },
  },
  groups: {
    values: {
      label: 'Valores',
    },
    method: {
      label: 'Cliente e forma de pagamento',
    },
  },
  texts: {
    titleAncestor: 'Pagamentos',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submit: 'Registrar pagamento',
    submitting: 'Salvando…',
    title: 'Novo pagamento',
    titleRequired: 'Dê uma descrição ao pagamento.',
  },
} satisfies TextTree

export const recordDialogFinance5SaasTexts = {
  headline: {
    title: {
      label: 'Descrição',
      placeholder: 'Descrição do pagamento',
    },
  },
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    occurredAt: {
      label: vocabulary.property.schedule,
      placeholder: 'Escolher data',
    },
    status: {
      label: vocabulary.property.status,
      options: {
        pending: {
          label: vocabulary.state.pending,
        },
        settled: {
          label: vocabulary.state.paid,
        },
      },
      placeholder: 'Escolher status',
    },
    method: {
      label: vocabulary.property.method,
      options: {
        pix: {
          label: 'Pix',
        },
        card: {
          label: 'Cartão',
        },
        boleto: {
          label: 'Boleto',
        },
      },
      placeholder: 'Escolher forma de pagamento',
    },
    lastFour: {
      label: 'Final do cartão',
      placeholder: 'Informar final',
    },
    clientId: {
      label: vocabulary.property.client,
      placeholder: 'Escolher cliente',
    },
  },
  groups: {
    values: {
      label: 'Valores',
    },
    method: {
      label: 'Cliente e forma de pagamento',
    },
  },
  texts: {
    titleAncestor: 'Pagamentos',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submit: 'Registrar pagamento',
    submitting: 'Salvando…',
    title: 'Novo pagamento',
    titleRequired: 'Dê uma descrição ao pagamento.',
  },
} satisfies TextTree

export const recordDialogFinance6Texts = {
  properties: {
    amountCents: {
      label: vocabulary.property.amount,
    },
    accountId: {
      label: vocabulary.property.account,
      placeholder: 'Escolher conta',
    },
    day: {
      label: vocabulary.property.schedule,
      placeholder: 'Escolher data',
    },
    direction: {
      label: vocabulary.property.type,
      options: {
        in: {
          label: 'Entrada',
        },
        out: {
          label: 'Saída',
        },
      },
      placeholder: 'Escolher tipo',
    },
    reason: {
      label: 'Motivo',
      options: {
        bank_fee: {
          label: 'Tarifa bancária',
        },
        interest: {
          label: 'Juros e rendimentos',
        },
        reversal: {
          label: 'Estorno',
        },
        correction: {
          label: 'Correção de lançamento',
        },
        other: {
          label: 'Outro',
        },
      },
      placeholder: 'Escolher motivo',
    },
    entryId: {
      label: 'Lançamento',
      placeholder: 'Escolher lançamento',
    },
    categoryId: {
      label: vocabulary.property.category,
      placeholder: 'Escolher categoria',
    },
  },
  groups: {
    adjustment: {
      label: 'Ajuste',
    },
    links: {
      label: 'Vínculos',
    },
  },
  texts: {
    titleAncestor: 'Extrato',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submit: 'Adicionar ajuste',
    submitting: 'Salvando…',
    title: 'Novo ajuste',
  },
} satisfies TextTree

export const recordDialogFinance7Texts = {
  headline: {
    title: {
      label: vocabulary.property.amount,
    },
  },
  properties: {
    dueOn: {
      label: vocabulary.property.schedule,
      placeholder: 'Escolher data',
    },
    accountId: {
      label: 'Conta de origem',
      placeholder: 'Escolher conta de origem',
    },
    counterpartAccountId: {
      label: 'Conta de destino',
      placeholder: 'Escolher conta de destino',
    },
    categoryId: {
      label: vocabulary.property.category,
      placeholder: 'Escolher categoria',
    },
  },
  texts: {
    titleAncestor: 'Lançamentos',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      future: 'A data não pode ser futura.',
      invalid: 'Valor inválido.',
      pattern: 'Informe exatamente 4 dígitos.',
      range: 'O valor deve ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submit: 'Transferir',
    submitting: 'Transferindo…',
    title: 'Nova transferência',
    titleRequired: 'Informe o valor da transferência.',
  },
} satisfies TextTree

export const recordDialogFinance8Texts = {
  headline: {
    title: {
      label: 'Quanto foi?',
      placeholder: 'Quanto foi?',
    },
  },
  properties: {
    categoryId: {
      label: 'Com o quê?',
    },
    owner: {
      label: 'De quem é?',
      options: {
        mine: {
          label: 'Meu',
        },
        house: {
          label: 'Da casa',
        },
      },
    },
  },
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    saveFailed: 'Não foi possível salvar o gasto.',
    submit: 'Salvar gasto',
    submitting: 'Salvando…',
    title: 'Anotar gasto',
  },
} satisfies TextTree

export const recordDialogFinance9Texts = {
  properties: {
    mode: {
      label: 'Divisão',
      options: {
        equal: {
          label: 'Igual',
        },
        income: {
          label: 'Pela renda',
        },
        custom: {
          label: 'Nós escolhemos',
        },
      },
    },
  },
  groups: {
    agreement: {
      label: 'Como vocês dividem os gastos?',
    },
  },
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    description: 'Vale para todo gasto da casa daqui em diante.',
    issues: {
      invalid: 'Informe um número inteiro.',
      range: 'Informe um número de 0 a 100.',
    },
    saveFailed: 'Não foi possível salvar o acordo.',
    submit: 'Salvar acordo',
    submitting: 'Salvando…',
    title: 'Acordo da casa',
  },
} satisfies TextTree

export const recordDialogFinance9Labels = {
  incomeOf: 'Renda de {name}',
  missing: 'Faltam {percent} sem ninguém para pagar.',
  over: 'As partes passam do total em {percent}.',
  percentOf: 'Parte de {name}, em %',
  result: 'De cada {amount} da casa',
} satisfies TextTree

export const recordDialogFinance8Labels = {
  left: 'Ainda sobram {amount}',
  over: 'Passa {amount} do que está livre',
  part: '{name} paga {amount}',
} satisfies TextTree

/** For every finance dialog that takes a receipt. */
export const recordDialogFinanceDisplayLabels = {
  files: { add: 'Anexar comprovante' },
} satisfies RecordPropertyDisplayLabels

export const recordDialogFinance1Texts = {
  lawtech: {
    expense: recordDialogFinance1LawtechExpenseTexts,
    income: recordDialogFinance1LawtechIncomeTexts,
  },
  saas: {
    expense: recordDialogFinance1SaasExpenseTexts,
    income: recordDialogFinance1SaasIncomeTexts,
  },
} satisfies TextTree

export const recordDialogFinance4Texts = {
  received: recordDialogFinance4ReceivedTexts,
  transfer: recordDialogFinance4TransferTexts,
} satisfies TextTree

export const recordDialogFinance5Texts = {
  fintech: recordDialogFinance5FintechTexts,
  saas: recordDialogFinance5SaasTexts,
} satisfies TextTree

/** For every finance dialog; each one reads the texts it shows. */
export const recordDialogFinanceLabels: FinanceRecordDialogLabels = {
  accountTypes: vocabulary.accountType,
  anchor: 'Vincule um contrato ou um caso ou processo.',
  division: {
    dueOn: 'Vencimento do repasse',
    heading: 'Divisão do alvará',
    loading: 'Calculando a divisão…',
    noReimbursement: 'Sem reembolso',
    reimbursement: 'Reembolso de despesa',
    remainder: 'Repasse ao cliente',
    successFee: 'Honorário de êxito',
    sucumbencia: 'Sucumbência',
  },
  edit: {
    adjustment: {
      submit: 'Salvar',
      submitting: 'Salvando…',
      title: 'Editar ajuste',
    },
    caseExpense: {
      submit: 'Salvar',
      submitting: 'Salvando…',
      title: 'Editar despesa',
    },
    clientReceived: {
      submit: 'Salvar',
      submitting: 'Salvando…',
      title: 'Editar valor recebido do cliente',
    },
    clientTransfer: {
      submit: 'Salvar',
      submitting: 'Salvando…',
      title: 'Editar repasse ao cliente',
    },
    entry: {
      submit: 'Salvar',
      submitting: 'Salvando…',
      title: 'Editar lançamento',
    },
    payment: {
      submit: 'Salvar',
      submitting: 'Salvando…',
      title: 'Editar pagamento',
    },
    transfer: {
      submit: 'Salvar',
      submitting: 'Salvando…',
      title: 'Editar transferência',
    },
  },
  feeTypes: {
    contractual: 'Contratual',
    success: 'Honorário de êxito',
    sucumbencia: 'Sucumbência',
  },
  reimbursableLocked: 'Vincule um contrato ao caso para reembolsar.',
  sameAccount: 'Escolha contas diferentes.',
}
