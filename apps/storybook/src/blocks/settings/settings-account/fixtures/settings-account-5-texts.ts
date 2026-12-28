import { stateLabels } from '../../../../config/vocabulary.ts'
import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAccount5Labels } from '@tc96/blocks/settings/settings-account/settings-account-5/types'

const labels: SettingsAccount5Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os créditos',
  loading: 'Carregando créditos',
  autoReloadOff: 'Compra créditos por você quando o saldo fica baixo.',
  autoReloadRule: (threshold, target) =>
    `Quando o saldo chega a ${threshold}, volta para ${target}.`,
  autoReloadTitle: 'Recarga automática',
  balance: 'Saldo',
  buyCredits: 'Comprar créditos',
  columnAmount: 'Valor',
  columnDate: 'Concedido em',
  columnExpires: 'Expira em',
  columnRemaining: 'Restante',
  description: 'Crédito pré-pago que paga o uso.',
  edit: 'Editar',
  editAutoReload: 'Editar recarga automática',
  emptyDescription: 'As concessões aparecem aqui depois da primeira compra.',
  emptyTitle: 'Nenhuma concessão de crédito ainda',
  expired: stateLabels.expired,
  grantsTitle: 'Concessões de crédito',
  monthlyLimitDescription:
    'O máximo que a recarga automática pode comprar em um mês.',
  monthlyLimitTitle: 'Limite mensal',
  noExpiry: 'Nunca',
  title: 'Créditos',
}

export const settingsAccount5PtBr = { labels }
