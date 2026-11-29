import type {
  RecordGroupFinance3Labels,
  RecordGroupFinance3Row,
} from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-3'
import { shellLabels } from './shell.tsx'

export const financeTotalsLabels: Partial<RecordGroupFinance3Labels> = {
  ...shellLabels,
  empty: 'Nenhum valor ainda',
  loading: 'Carregando valores',
  title: 'Honorários',
}

export const financeTotals: readonly RecordGroupFinance3Row[] = [
  { id: 'received', label: 'Recebido', tone: 'success', value: 'R$ 18.500,00' },
  { id: 'open', label: 'Em aberto', value: 'R$ 7.200,00' },
  { id: 'overdue', label: 'Vencido', tone: 'danger', value: 'R$ 1.200,00' },
  { id: 'to-invoice', label: 'A faturar', value: 'R$ 3.500,00' },
  {
    hint: '20% sobre o ganho',
    id: 'success-fee',
    label: 'Êxito previsto',
    value: 'R$ 25.000,00',
  },
]
