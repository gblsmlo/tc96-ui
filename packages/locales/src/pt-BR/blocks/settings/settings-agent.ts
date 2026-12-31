import { settingsLoadLabels } from './shared/settings'
import type { SettingsAgent1Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-1/types'
import type { SettingsAgent2Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-2/types'
import type { SettingsAgent3Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-3/types'
import type { SettingsAgent4Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-4/types'
import type { SettingsAgent5Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-5/types'
import type { SettingsAgent6Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-6/types'
import type { SettingsAgent7Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-7/types'
import { vocabulary } from '../../vocabulary'
import type { SettingsAgent8Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-8/types'
import type { SettingsAgent9Labels } from '@tc96/blocks/settings/settings-agent/settings-agent-9/types'

export const settingsAgent1Labels: SettingsAgent1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o agente',
  loading: 'Carregando agente',
  addStarter: 'Adicionar sugestão',
  avatarDescription: 'PNG ou JPG, com pelo menos 256 × 256 px',
  avatarTitle: 'Avatar',
  description: 'Como o agente aparece para as pessoas que o usam.',
  descriptionDescription: 'O que o agente faz, exibido abaixo do nome',
  descriptionTitle: 'Descrição',
  editStarter: 'Editar',
  moveStarterDown: 'Mover para baixo',
  moveStarterUp: 'Mover para cima',
  nameDescription: 'Aparece nas conversas e nas listas',
  nameTitle: 'Nome',
  removeStarter: 'Remover',
  starterActions: (text) => `Ações de ${text}`,
  startersDescription: 'Frases que o agente oferece para começar a conversa.',
  startersEmptyDescription: 'Adicione uma frase para começar a conversa.',
  startersEmptyTitle: 'Nenhuma sugestão de conversa',
  startersTitle: 'Sugestões de conversa',
  title: 'Identidade',
  uploadAvatar: 'Enviar avatar',
}

export const settingsAgent2Labels: SettingsAgent2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar a execução',
  loading: 'Carregando execução',
  concurrency: 'Concorrência',
  concurrencyDescription: 'Quantas tarefas o agente executa ao mesmo tempo',
  concurrencyInvalid: (max) =>
    max === undefined
      ? 'Digite um número inteiro a partir de 1'
      : `Digite um número inteiro de 1 a ${max}`,
  concurrencyUnit: 'tarefas',
  description: 'Onde o agente executa e o modelo que ele chama.',
  model: 'Modelo',
  modelDescription: 'As opções dependem do runtime',
  modelPlaceholder: 'Escolha um modelo',
  runtime: 'Runtime',
  runtimeDescription: 'A máquina ou o sandbox que executa as tarefas',
  runtimePlaceholder: 'Escolha um runtime',
  title: 'Execução',
}

export const settingsAgent3Labels: SettingsAgent3Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar o acesso',
  loading: 'Carregando acesso',
  actions: (name) => `Ações de ${name}`,
  add: 'Adicionar acesso',
  description: 'Quem encontra o agente e conversa com ele.',
  grantRole: (name) => `Papel de ${name}`,
  grantsDescription: 'Quem usa ou edita o agente, em qualquer visibilidade.',
  grantsEmptyDescription: 'Adicione as pessoas e equipes que usam o agente.',
  grantsEmptyTitle: 'Ainda não compartilhado',
  grantsTitle: 'Pessoas e equipes',
  owner: 'Proprietário',
  private: 'Privado',
  privateDescription: 'Só as pessoas e equipes abaixo encontram o agente',
  remove: 'Remover acesso',
  title: 'Acesso',
  visibility: 'Visibilidade',
  workspace: 'Workspace',
  workspaceDescription: 'Todos do workspace encontram o agente',
}

export const settingsAgent4Labels: SettingsAgent4Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as variáveis',
  loading: 'Carregando variáveis',
  actions: (key) => `Ações de ${key}`,
  add: 'Adicionar variável',
  columnActions: 'Ações',
  columnKey: 'Chave',
  columnValue: 'Valor',
  copy: (key) => `Copiar valor de ${key}`,
  description: 'Variáveis que o runtime define ao iniciar o agente.',
  edit: 'Editar',
  emptyDescription: 'Adicione uma variável para configurar o agente.',
  emptyTitle: 'Nenhuma variável',
  hiddenValue: 'Valor oculto',
  hide: (key) => `Ocultar valor de ${key}`,
  remove: 'Remover',
  reveal: (key) => `Revelar valor de ${key}`,
  title: 'Ambiente',
}

export const settingsAgent5Labels: SettingsAgent5Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os argumentos',
  loading: 'Carregando argumentos',
  actions: (argument) => `Ações de ${argument}`,
  add: 'Adicionar argumento',
  commandLine: 'Comando resultante',
  copyCommandLine: 'Copiar comando',
  description: 'Passados ao runtime, nesta ordem, ao iniciar o agente.',
  edit: 'Editar',
  emptyDescription: 'O runtime inicia o agente com os próprios padrões.',
  emptyTitle: 'Nenhum argumento personalizado',
  moveDown: 'Mover para baixo',
  moveUp: 'Mover para cima',
  remove: 'Remover',
  title: 'Argumentos personalizados',
}

export const settingsAgent6Labels: SettingsAgent6Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as capacidades',
  loading: 'Carregando capacidades',
  approval: (title) => `Aprovação de ${title}`,
  description: 'O que o agente pode fazer e quando ele pede aprovação antes.',
  emptyDescription: 'O runtime deste agente não oferece capacidades.',
  emptyTitle: 'Nenhuma capacidade',
  title: 'Capacidades',
}

export const settingsAgent7Labels: SettingsAgent7Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as skills',
  loading: 'Carregando skills',
  actions: (name) => `Ações de ${name}`,
  add: 'Adicionar skill',
  description: 'Instruções que o agente carrega quando a tarefa precisa.',
  emptyDescription: 'Adicione uma skill para ensinar uma tarefa ao agente.',
  emptyTitle: 'Nenhuma skill ainda',
  remove: 'Remover',
  sources: {
    marketplace: 'Marketplace',
    repository: 'Repositório',
    workspace: 'Workspace',
  },
  title: 'Skills',
  update: (version) => `Atualizar para v${version}`,
  updateAvailable: (version) => `v${version} disponível`,
  version: (version) => `v${version}`,
}

export const settingsAgent8Labels: SettingsAgent8Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os servidores MCP',
  loading: 'Carregando servidores MCP',
  actions: (name) => `Ações de ${name}`,
  add: 'Adicionar servidor',
  description: 'Servidores que dão ferramentas e dados ao agente.',
  edit: 'Editar',
  emptyDescription: 'Adicione um servidor para dar mais ferramentas ao agente.',
  emptyTitle: 'Nenhum servidor MCP ainda',
  reconnect: 'Reconectar',
  remove: 'Remover',
  status: {
    failed: vocabulary.state.failed,
    offline: vocabulary.state.offline,
    online: vocabulary.state.online,
  },
  title: 'Servidores MCP',
  toolCount: (count) => (count === 1 ? '1 ferramenta' : `${count} ferramentas`),
  transports: { http: 'http', stdio: 'stdio' },
}

export const settingsAgent9Labels: SettingsAgent9Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os apps',
  loading: 'Carregando apps',
  description:
    'Apps do workspace que o agente pode usar e o que ele pode fazer.',
  emptyDescription: 'Os apps conectados ao workspace aparecem aqui.',
  emptyTitle: 'Nenhum app conectado',
  permission: (name) => `Permissão em ${name}`,
  title: 'Apps',
}
