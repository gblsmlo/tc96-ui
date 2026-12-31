import { settingsLoadLabels } from './shared/settings'
import type { SettingsSecurity1Labels } from '@tc96/blocks/settings/settings-security/settings-security-1/types'
import type { SettingsSecurity2Labels } from '@tc96/blocks/settings/settings-security/settings-security-2/types'
import type { SettingsSecurity3Labels } from '@tc96/blocks/settings/settings-security/settings-security-3/types'

export const settingsSecurity1Labels: SettingsSecurity1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a privacidade',
  loading: 'Carregando privacidade',
  beta: 'Beta',
  description: 'Decida o que é coletado e compartilhado sobre sua conta.',
  pro: 'Pro',
  title: 'Privacidade',
}

export const settingsSecurity2Labels: SettingsSecurity2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a segurança de acesso',
  loading: 'Carregando segurança de acesso',
  actions: (name) => `Ações de ${name}`,
  addPasskey: 'Adicionar chave',
  changePassword: 'Alterar senha',
  description: 'Como você prova que é você ao entrar.',
  emptyDescription: 'Adicione uma para entrar sem digitar a senha.',
  emptyTitle: 'Nenhuma chave de acesso ainda',
  generateCodes: 'Gerar novos códigos',
  makePreferred: 'Tornar preferido',
  passkeyAdded: (date) => `Adicionada em ${date}`,
  passkeyLastUsed: (date) => `Último uso ${date}`,
  passkeyNeverUsed: 'Nunca usada',
  passkeysDescription:
    'Entre com sua digital, seu rosto ou o bloqueio de tela.',
  passkeysTitle: 'Chaves de acesso',
  passwordChanged: (date) => `Alterada pela última vez em ${date}`,
  passwordTitle: 'Senha',
  preferred: 'Preferido',
  recoveryCodesLeft: (count) =>
    `${count} ${count === 1 ? 'código restante' : 'códigos restantes'}`,
  recoveryCodesTitle: 'Códigos de recuperação',
  removeMethod: 'Remover',
  removePasskey: 'Remover',
  renamePasskey: 'Renomear',
  setUp: 'Configurar',
  setUpMethod: (name) => `Configurar ${name}`,
  title: 'Segurança de acesso',
  twoFactorDescription: 'Uma segunda etapa depois da senha, ao entrar.',
  twoFactorTitle: 'Autenticação em dois fatores',
  viewCodes: 'Ver códigos',
}

export const settingsSecurity3Labels: SettingsSecurity3Labels = {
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
