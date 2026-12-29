import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsSecurity3Labels } from '@tc96/blocks/settings/settings-security/settings-security-3/types'

const labels: SettingsSecurity3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as sessões',
  loading: 'Carregando sessões',
  current: 'Este dispositivo',
  description: 'Os dispositivos conectados à sua conta agora.',
  emptyDescription: 'As sessões aparecem aqui depois de um acesso.',
  emptyTitle: 'Nenhuma sessão ativa',
  lastActive: (when) => `Ativa pela última vez ${when}`,
  revoke: 'Revogar',
  revokeSession: (name) => `Revogar ${name}`,
  sessionTitle: (browser, system) => `${browser} no ${system}`,
  signOutOthers: 'Sair das outras sessões',
  title: 'Sessões ativas',
}

export const settingsSecurity3PtBr = { labels }
