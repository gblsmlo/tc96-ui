import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup2FinanceSchema = defineRecordGroup({
  actions: [
    { icon: 'pay', id: 'pay', label: 'Registrar pagamento' },
    { icon: 'edit', id: 'edit', label: 'Editar' },
    { destructive: true, icon: 'remove', id: 'remove', label: 'Excluir' },
  ],
  display: 'list',
  filters: [
    {
      allLabel: 'Todos os status',
      id: 'status',
      label: propertyLabels.status,
      options: [
        { label: 'A vencer', value: 'pending' },
        { label: stateLabels.overdue, value: 'overdue' },
        { label: stateLabels.paid, value: 'paid' },
      ],
    },
  ],
  icon: 'amount',
  labels: {
    add: 'Novo lançamento',
    empty: 'Nenhum lançamento ainda',
    loading: 'Carregando lançamentos',
  },
  title: 'Lançamentos',
})

export type RecordGroup2FinanceSchema = typeof recordGroup2FinanceSchema
