import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount2Labels } from './types'

export const defaultSettingsAccount2Labels: SettingsAccount2Labels = {
  ...defaultSettingsLoadLabels,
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
