import { propertyLabels } from '../../../../vocabulary.ts'
import { settingsLoadLabels } from '../shared.ts'
import type { SettingsAccount3Labels } from '@tc96/blocks/application/settings/account/settings-account-3/types'

const labels: SettingsAccount3Labels = {
  ...settingsLoadLabels,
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

export const settingsAccount3PtBr = { labels }
