import { settingsLoadLabels } from './shared/settings'

export const settingsSecurity1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a privacidade',
  loading: 'Carregando privacidade',
  beta: 'Beta',
  description: 'Decida o que é coletado e compartilhado sobre sua conta.',
  pro: 'Pro',
  title: 'Privacidade',
}

export const settingsSecurity2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a segurança de acesso',
  loading: 'Carregando segurança de acesso',
  actions: (name: string) => `Ações de ${name}`,
  addPasskey: 'Adicionar chave',
  changePassword: 'Alterar senha',
  description: 'Como você prova que é você ao entrar.',
  emptyDescription: 'Adicione uma para entrar sem digitar a senha.',
  emptyTitle: 'Nenhuma chave de acesso ainda',
  generateCodes: 'Gerar novos códigos',
  makePreferred: 'Tornar preferido',
  passkeyAdded: (date: string) => `Adicionada em ${date}`,
  passkeyLastUsed: (date: string) => `Último uso ${date}`,
  passkeyNeverUsed: 'Nunca usada',
  passkeysDescription:
    'Entre com sua digital, seu rosto ou o bloqueio de tela.',
  passkeysTitle: 'Chaves de acesso',
  passwordChanged: (date: string) => `Alterada pela última vez em ${date}`,
  passwordTitle: 'Senha',
  preferred: 'Preferido',
  recoveryCodesLeft: (count: number) =>
    `${count} ${count === 1 ? 'código restante' : 'códigos restantes'}`,
  recoveryCodesTitle: 'Códigos de recuperação',
  removeMethod: 'Remover',
  removePasskey: 'Remover',
  renamePasskey: 'Renomear',
  setUp: 'Configurar',
  setUpMethod: (name: string) => `Configurar ${name}`,
  title: 'Segurança de acesso',
  twoFactorDescription: 'Uma segunda etapa depois da senha, ao entrar.',
  twoFactorTitle: 'Autenticação em dois fatores',
  viewCodes: 'Ver códigos',
}

export const settingsSecurity3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as sessões',
  loading: 'Carregando sessões',
  current: 'Este dispositivo',
  description: 'Os dispositivos conectados à sua conta agora.',
  emptyDescription: 'As sessões aparecem aqui depois de um acesso.',
  emptyTitle: 'Nenhuma sessão ativa',
  lastActive: (when: string) => `Ativa pela última vez ${when}`,
  revoke: 'Revogar',
  revokeSession: (name: string) => `Revogar ${name}`,
  sessionTitle: (browser: string, system: string) => `${browser} no ${system}`,
  signOutOthers: 'Sair das outras sessões',
  title: 'Sessões ativas',
}
