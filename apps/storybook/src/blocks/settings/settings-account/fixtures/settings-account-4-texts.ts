import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsAccount4Labels } from '@tc96/blocks/settings/settings-account/settings-account-4/types'

const labels: SettingsAccount4Labels = {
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
  emailSave: 'Salvar',
  emailTitle: 'E-mail',
  sessionsDescription: (count) =>
    `Conectado em ${count} ${count === 1 ? 'dispositivo' : 'dispositivos'}`,
  sessionsTitle: 'Sessões',
  signOutEverywhere: 'Sair de todos os dispositivos',
}

export const settingsAccount4PtBr = { labels }
