import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount3Labels } from './types'

export const defaultSettingsAccount3Labels: SettingsAccount3Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Não foi possível carregar as faturas',
  loading: 'Carregando faturas',
  columnActions: 'Ações',
  columnAmount: 'Valor',
  columnDate: 'Data',
  columnStatus: propertyLabels.status,
  description: 'Histórico de cobranças da assinatura.',
  download: (date) => `Baixar fatura de ${date}`,
  emptyDescription: 'As faturas aparecem aqui depois da primeira cobrança.',
  emptyTitle: 'Nenhuma fatura ainda',
  statuses: { failed: 'Falhou', paid: 'Paga', pending: 'Pendente' },
  title: 'Faturas',
}
