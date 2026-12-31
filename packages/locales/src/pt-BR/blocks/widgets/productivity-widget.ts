import type { ProductivityWidget1Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-1'
import type { ProductivityWidget2Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-2'
import type { ProductivityWidget3Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-3'
import type { ProductivityWidget4Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-4'
import type { ProductivityWidget5Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-5'
import type { ProductivityWidget6Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-6/types'
import type { ProductivityWidget7Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-7/types'

export const productivityWidget1Labels: ProductivityWidget1Labels = {
  empty: 'Sem eventos',
  list: 'Eventos do dia',
  errorTitle: 'Não foi possível carregar a agenda',
  loading: 'Carregando a agenda',
}

export const productivityWidget2Labels: ProductivityWidget2Labels = {
  progress: 'Progresso',
  subtasks: 'Subtarefas',
  errorTitle: 'Não foi possível carregar o projeto',
  loading: 'Carregando o projeto',
}

export const productivityWidget3Labels: ProductivityWidget3Labels = {
  empty: 'Sem tarefas',
  errorTitle: 'Não foi possível carregar o progresso das tarefas',
  loading: 'Carregando o progresso das tarefas',
}

export const productivityWidget4Labels: ProductivityWidget4Labels = {
  copy: 'Copiar link',
  join: 'Entrar na reunião',
  errorTitle: 'Não foi possível carregar o evento',
  loading: 'Carregando o evento',
}

export const productivityWidget5Labels: ProductivityWidget5Labels = {
  empty: 'Sem relógios',
  title: 'Relógios',
  errorTitle: 'Não foi possível carregar os relógios',
  loading: 'Carregando os relógios',
}

export const productivityWidget6Labels: ProductivityWidget6Labels = {
  emptyDescription: 'As próximas reuniões aparecem aqui.',
  emptyTitle: 'Nenhuma reunião agendada',
  errorTitle: 'Não foi possível carregar as reuniões',
  heading: 'Reunião',
  join: 'Entrar na reunião',
  joinTo: (title) => `Entrar na reunião ${title}`,
  loading: 'Carregando reuniões',
  more: (title) => `Mais ações de ${title}`,
  people: 'Participantes',
  title: 'Próximas reuniões',
}

export const productivityWidget7Labels: ProductivityWidget7Labels = {
  emptyDescription: 'As próximas reuniões aparecem aqui.',
  emptyTitle: 'Nenhuma reunião agendada',
  errorTitle: 'Não foi possível carregar as reuniões',
  heading: 'Reunião',
  join: 'Entrar na reunião',
  joinTo: (title) => `Entrar na reunião ${title}`,
  loading: 'Carregando reuniões',
  more: (title) => `Mais ações de ${title}`,
  people: 'Participantes',
  title: 'Próximas reuniões',
}
