import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const timesheetWidget1Labels = {
  duration: 'Duração',
  durationError: 'Escreva a duração como 1:30, 1h30, 90min ou 1,5.',
  elapsed: 'Tempo correndo',
  log: 'Registrar',
  start: 'Iniciar',
  stop: 'Parar',
  nextWeek: 'Próxima semana',
  previousWeek: 'Semana anterior',
  reopen: 'Reabrir',
  submit: 'Enviar semana',
  submitted: 'Enviada',
  days: 'Dias da semana',
  description: 'No que você está trabalhando?',
  emptyDay: 'Nenhuma hora neste dia',
  entryDuration: 'Duração de {entry}',
  errorTitle: 'Não foi possível carregar as horas',
  loading: 'Carregando as horas',
  ofTarget: 'de {target}',
  project: vocabulary.property.project,
  removed: 'Registro removido',
  resume: 'Continuar {entry}',
  undo: 'Desfazer',
  untitled: 'Sem descrição',
} satisfies TextTree

export const timesheetWidget2Labels = {
  nextWeek: 'Próxima semana',
  previousWeek: 'Semana anterior',
  reopen: 'Reabrir',
  submit: 'Enviar semana',
  submitted: 'Enviada',
  activity: 'Atividade',
  addActivity: 'Adicionar atividade',
  cell: '{activity}, {day}',
  dayTotal: 'Total do dia',
  emptyWeek: 'Nenhuma atividade nesta semana',
  errorTitle: 'Não foi possível carregar a semana',
  fill: 'Completar com a semana anterior',
  loading: 'Carregando a semana',
  total: 'Total',
} satisfies TextTree

export const timesheetWidget3Labels = {
  duration: 'Duração',
  durationError: 'Escreva a duração como 1:30, 1h30, 90min ou 1,5.',
  elapsed: 'Tempo correndo',
  log: 'Registrar',
  start: 'Iniciar',
  stop: 'Parar',
  errorTitle: 'Não foi possível carregar o tempo',
  loading: 'Carregando o tempo',
  ofEstimate: 'de {estimate} estimadas',
  progress: 'Tempo em relação à estimativa',
} satisfies TextTree

export const timesheetWidget4Labels = {
  elapsed: 'Tempo correndo',
  errorTitle: 'Cronômetro indisponível',
  loading: 'Carregando o cronômetro',
  noTask: 'Sem tarefa',
  retry: 'Tentar novamente',
  start: 'Iniciar {task}',
  stop: 'Parar {task}',
  title: 'Cronômetro',
} satisfies TextTree
