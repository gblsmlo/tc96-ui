import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsSecurity2Labels } from '@tc96/blocks/settings/settings-security/settings-security-2/types'

const labels: SettingsSecurity2Labels = {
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

export const settingsSecurity2PtBr = { labels }
