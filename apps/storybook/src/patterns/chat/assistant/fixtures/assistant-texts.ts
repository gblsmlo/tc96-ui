import type { AssistantLabels } from '@tc96/patterns/chat/assistant/core'

export const assistantLabels: AssistantLabels = {
  attach: 'Anexar contexto',
  beta: 'Beta',
  composer: 'Mensagem para o assistente',
  conversation: 'Mensagens do assistente',
  end: 'Encerrar',
  expand: 'Expandir',
  history: 'Histórico',
  jump: 'Ir para a mais recente',
  minimize: 'Minimizar',
  newChat: 'Nova conversa',
  retry: 'Tentar de novo',
  send: 'Enviar',
  suggestions: 'Experimente perguntar',
  title: 'Assistente',
  typing: 'O assistente está digitando',
}

export const assistantPanelPtBr = {
  disclaimer: 'As respostas podem estar erradas. Confira antes de publicar.',
  labels: assistantLabels,
  placeholder: 'Pergunte sobre este fluxo…',
}

export const assistantComposerPtBr = {
  labels: assistantLabels,
  placeholder: 'Pergunte sobre este fluxo…',
}

export const assistantSuggestionsPtBr = { labels: assistantLabels }
