import { settingsLoadLabels } from './shared/settings'
import type { SettingsIntegration1Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-1/types'
import type { SettingsIntegration2Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-2/types'
import type { SettingsIntegration3Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-3/types'
import type { SettingsIntegration4Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-4/types'
import type { SettingsIntegration5Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-5/types'
import type { SettingsIntegration6Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-6/types'
import type { SettingsIntegration7Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-7/types'
import type { SettingsIntegration8Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-8/types'
import type { SettingsIntegration9Labels } from '@tc96/blocks/settings/settings-integration/settings-integration-9/types'

export const settingsIntegration1Labels: SettingsIntegration1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os webhooks',
  loading: 'Carregando webhooks',
  actions: (url) => `Ações de ${url}`,
  delete: 'Excluir',
  description: 'Receba eventos do workspace em URLs que você controla.',
  edit: 'Editar',
  emptyDescription: 'Crie um endpoint para receber eventos por HTTP.',
  emptyTitle: 'Nenhum endpoint ainda',
  enable: (url) => `Ativar ${url}`,
  eventCount: (count) => `${count} ${count === 1 ? 'evento' : 'eventos'}`,
  failing: 'Falhando',
  lastDelivery: (value) => `Última entrega ${value}`,
  newEndpoint: 'Novo endpoint',
  sendTest: 'Enviar teste',
  title: 'Webhooks',
}

export const settingsIntegration2Labels: SettingsIntegration2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os aplicativos',
  loading: 'Carregando aplicativos',
  connect: 'Conectar',
  connectAction: (name) => `Conectar ${name}`,
  connected: 'Conectado',
  description: 'Gerencie os aplicativos conectados ao seu espaço de trabalho.',
  disconnect: 'Desconectar',
  disconnectAction: (name) => `Desconectar ${name}`,
  disconnected: 'Desconectado',
  emptyDescription: 'Os aplicativos disponíveis para conexão aparecem aqui.',
  emptyTitle: 'Nenhum aplicativo disponível',
  error: 'Erro',
  reconnect: 'Reconectar',
  reconnectAction: (name) => `Reconectar ${name}`,
  title: 'Aplicativos conectados',
}

export const settingsIntegration3Labels: SettingsIntegration3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as chaves',
  loading: 'Carregando chaves',
  actions: (name) => `Ações de ${name}`,
  columnActions: 'Ações',
  columnCreated: 'Criada em',
  columnLastUsed: 'Último uso',
  columnName: 'Nome',
  columnStatus: 'Ativa',
  columnToken: 'Token',
  copy: (name) => `Copiar token de ${name}`,
  description: 'Chaves para acessar a API da sua conta.',
  emptyDescription: 'Crie uma chave para acessar a API.',
  emptyTitle: 'Nenhuma chave ainda',
  neverUsed: 'Nunca usada',
  newKey: 'Nova chave',
  revoke: 'Revogar',
  rotate: 'Rotacionar',
  status: (name) => `Ativar ${name}`,
  title: 'Chaves de API',
}

export const settingsIntegration4Labels: SettingsIntegration4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as conexões',
  loading: 'Carregando conexões',
  actions: (name) => `Ações de ${name}`,
  connected: 'Conectado',
  description: 'Aplicativos conectados ao seu espaço, agrupados por tipo.',
  disconnect: 'Desconectar',
  emptyDescription: 'As conexões criadas aparecem aqui.',
  emptyTitle: 'Nenhuma conexão',
  manage: 'Gerenciar',
  newConnection: 'Nova conexão',
  review: 'Requer revisão',
  sync: 'Sincronizar',
  title: 'Conexões',
}

export const settingsIntegration5Labels: SettingsIntegration5Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as integrações',
  loading: 'Carregando integrações',
  channelAction: (appName, channelLabel) => `${channelLabel} em ${appName}`,
  connect: 'Conectar',
  connectAction: (name) => `Conectar ${name}`,
  description: 'Conecte aplicativos e escolha quais eventos eles recebem.',
  disconnect: 'Desconectar',
  disconnectAction: (name) => `Desconectar ${name}`,
  emptyDescription: 'Os aplicativos disponíveis para conexão aparecem aqui.',
  emptyTitle: 'Nenhuma integração disponível',
  title: 'Eventos por integração',
}

export const settingsIntegration6Labels: SettingsIntegration6Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as integrações',
  loading: 'Carregando integrações',
  connect: 'Conectar',
  connectAction: (name) => `Conectar ${name}`,
  description: 'Conecte ferramentas e pause cada integração quando precisar.',
  disconnect: 'Desconectar',
  disconnectAction: (name) => `Desconectar ${name}`,
  emptyDescription: 'As integrações disponíveis aparecem aqui.',
  emptyTitle: 'Nenhuma integração disponível',
  enableAction: (name) => `Ativar ${name}`,
  title: 'Galeria de integrações',
}

export const settingsIntegration7Labels: SettingsIntegration7Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os conectores',
  loading: 'Carregando conectores',
  action: (name, actionLabel) => `${actionLabel} ${name}`,
  available: 'Disponível',
  build: 'Criar conector',
  connected: 'Conectado',
  description: 'Configure os conectores ou instale novos para o seu espaço.',
  emptyDescription: 'Os conectores disponíveis aparecem aqui.',
  emptyTitle: 'Nenhum conector disponível',
  preview: 'Prévia',
  title: 'Conectores',
}

export const settingsIntegration8Labels: SettingsIntegration8Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as integrações de API',
  loading: 'Carregando integrações de API',
  callsColumn: 'Chamadas por dia',
  copyAction: (name) => `Copiar chave de ${name}`,
  description: 'Acompanhe as chaves e o uso de cada integração de API.',
  emptyDescription: 'As integrações de API aparecem aqui.',
  emptyTitle: 'Nenhuma integração de API',
  enableAction: (name) => `Ativar ${name}`,
  enabledColumn: 'Ativa',
  integrationColumn: 'Integração',
  keyColumn: 'Chave de API',
  pauseAll: 'Pausar tudo',
  title: 'Integrações de API',
}

export const settingsIntegration9Labels: SettingsIntegration9Labels = {
  ...settingsLoadLabels,
  error: 'Erro',
  errorTitle: 'Não foi possível carregar as conexões',
  loading: 'Carregando conexões',
  actions: (name) => `Ações de ${name}`,
  connection: (name) => `Conexão com ${name}`,
  description: 'Ative os aplicativos que seu espaço usa, agrupados por tipo.',
  emptyDescription: 'As conexões criadas aparecem aqui.',
  emptyTitle: 'Nenhuma conexão',
  manage: 'Gerenciar',
  newConnection: 'Nova conexão',
  review: 'Requer revisão',
  sync: 'Sincronizar',
  title: 'Conexões',
}
