import type { ChatInit6Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-6'
import { chatInit5PtBr } from './chat-init-5-texts.ts'

const labels: ChatInit6Labels = {
  ...chatInit5PtBr.labels,
  addDeadlines: 'Adicionar ao chat',
  deadlinesAdded: 'Adicionados',
  deadlinesErrorTitle: 'Não foi possível carregar os prazos de hoje',
  deadlinesTitle: (count) =>
    count === 1 ? '1 prazo vence hoje' : `${count} prazos vencem hoje`,
  title: 'Oi, Beatriz. O que vamos resolver hoje?',
  viewDeadlines: 'Ver prazos',
}

export const chatInit6PtBr = { labels }
