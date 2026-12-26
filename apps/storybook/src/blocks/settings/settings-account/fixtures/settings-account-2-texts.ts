import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAccount2Labels } from '@tc96/blocks/settings/settings-account/settings-account-2/types'

const labels: SettingsAccount2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a cobrança',
  loading: 'Carregando cobrança',
  changePlan: 'Alterar plano',
  perMonth: 'por mês',
  planTitle: 'Plano atual',
  renewsOn: (date) => `Renova em ${date}`,
  title: 'Cobrança',
  usage: (used, limit, unit) => `${used} de ${limit}${unit ? ` ${unit}` : ''}`,
  usageTitle: 'Uso do plano',
}

export const settingsAccount2PtBr = { labels }
