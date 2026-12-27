import type { ChatInit7Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-7'
import { chatInit6PtBr } from './chat-init-6-texts.ts'

const labels: ChatInit7Labels = {
  ...chatInit6PtBr.labels,
  addDeadlines: 'Adicionar ao chat',
  deadlinesAdded: 'Adicionados',
  deadlinesErrorTitle: 'Não foi possível carregar os prazos de hoje',
  deadlinesTitle: (count) =>
    count === 1 ? '1 prazo vence hoje' : `${count} prazos vencem hoje`,
  title: 'Oi, Beatriz. O que vamos resolver hoje?',
  viewDeadlines: 'Ver prazos',
}

export const chatInit7PtBr = { labels }
