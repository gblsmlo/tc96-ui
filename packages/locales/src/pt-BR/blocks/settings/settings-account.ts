import { settingsLoadLabels } from './shared/settings'
import { vocabulary } from '../../vocabulary'

export const settingsAccount1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o perfil',
  loading: 'Carregando perfil',
  avatarDescription: 'PNG ou JPG, com pelo menos 256 × 256 px',
  avatarTitle: 'Avatar',
  profileDescription:
    'Como você aparece para sua equipe em todos os espaços de trabalho.',
  profileTitle: 'Perfil',
  uploadAvatar: 'Enviar avatar',
}

export const settingsAccount2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a cobrança',
  loading: 'Carregando cobrança',
  changePlan: 'Alterar plano',
  perMonth: 'por mês',
  planTitle: 'Plano atual',
  renewsOn: (date: string) => `Renova em ${date}`,
  title: 'Cobrança',
  usage: (used: number, limit: number, unit: string | undefined) =>
    `${used} de ${limit}${unit ? ` ${unit}` : ''}`,
  usageTitle: 'Uso do plano',
}

export const settingsAccount3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as faturas',
  loading: 'Carregando faturas',
  columnActions: 'Ações',
  columnAmount: 'Valor',
  columnDate: 'Data',
  columnStatus: vocabulary.property.status,
  description: 'Histórico de cobranças da assinatura.',
  download: (date: string) => `Baixar fatura de ${date}`,
  emptyDescription: 'As faturas aparecem aqui depois da primeira cobrança.',
  emptyTitle: 'Nenhuma fatura ainda',
  statuses: { failed: 'Falhou', paid: 'Paga', pending: 'Pendente' },
  title: 'Faturas',
}

export const settingsAccount4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a conta',
  loading: 'Carregando conta',
  accountDescription: 'Dados de acesso e sessões da sua conta.',
  accountTitle: 'Conta',
  deleteAccount: 'Excluir conta',
  deleteAccountDescription:
    'Remove sua conta e seu acesso a todos os espaços de trabalho',
  deleteAccountTitle: 'Excluir conta',
  emailDescription: 'Usado para entrar e para receber notificações',
  emailInvalid: 'Informe um e-mail válido.',
  emailLabel: 'E-mail',
  emailTitle: 'E-mail',
  sessionsDescription: (count: number) =>
    `Conectado em ${count} ${count === 1 ? 'dispositivo' : 'dispositivos'}`,
  sessionsTitle: 'Sessões',
  signOutEverywhere: 'Sair de todos os dispositivos',
}

export const settingsAccount5Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os créditos',
  loading: 'Carregando créditos',
  autoReloadOff: 'Compra créditos por você quando o saldo fica baixo.',
  autoReloadRule: (threshold: string, target: string) =>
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
  expired: vocabulary.state.expired,
  grantsTitle: 'Concessões de crédito',
  monthlyLimitDescription:
    'O máximo que a recarga automática pode comprar em um mês.',
  monthlyLimitTitle: 'Limite mensal',
  noExpiry: 'Nunca',
  title: 'Créditos',
}

export const settingsAccount6Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o uso',
  loading: 'Carregando uso',
  chartLabel: 'Custo por dia',
  columnIncluded: 'Incluído',
  columnName: 'Produto',
  columnOnDemand: 'Custo sob demanda',
  columnQuantity: 'Quantidade',
  currentPeriod: (period: string) => `${period} (atual)`,
  description: 'Quanto cada produto custou em um período de cobrança.',
  downloadCsv: 'Baixar CSV',
  emptyDescription: 'O uso aparece aqui assim que um produto é usado.',
  emptyTitle: 'Nenhum uso neste período',
  groupBy: 'Agrupar por',
  period: 'Período de cobrança',
  quantity: (value: string, unit: string | undefined) =>
    unit ? `${value} ${unit}` : value,
  resetsOn: (date: string) => `Reinicia em ${date}`,
  title: 'Uso',
  total: 'Custo total',
}
