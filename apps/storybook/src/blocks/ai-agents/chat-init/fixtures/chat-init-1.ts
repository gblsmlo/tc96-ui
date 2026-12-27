import type { ChatInit1Suggestion } from '@tc96/blocks/ai-agents/chat-init/chat-init-1'

export const homeSuggestions: ChatInit1Suggestion[] = [
  {
    id: 'week',
    label: 'Resumir a minha semana',
    prompt: 'Resuma o que mudou nos meus projetos desde segunda-feira.',
  },
  {
    id: 'usage',
    label: 'Encontrar clientes em risco',
    prompt: 'Quais clientes usaram menos o produto neste mês, e por quê?',
  },
  {
    id: 'email',
    label: 'Escrever um e-mail',
    prompt: 'Escreva um e-mail curto para ',
  },
]
