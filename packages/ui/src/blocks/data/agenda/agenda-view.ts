import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import type { AgendaRecord, AgendaReschedule, AgendaSlot } from './types'

export const agendaView = defineCollectionView({
  key: 'agenda',
  record: {
    type: collectionViewType<AgendaRecord>(),
    key: 'id',
    label: 'title',
  },
  layouts: { calendar: true, list: true, datatable: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'kind', size: 160, loading: 'badge' },
    { id: 'when', size: 260, loading: 'text' },
    { id: 'modality', size: 170, loading: 'badge' },
    { id: 'location', size: 220, loading: 'text' },
    { id: 'owner', size: 190, loading: 'avatar' },
    { id: 'actions', size: 120, align: 'end', loading: 'none' },
  ],
  groupings: {
    day: { field: 'day', options: 'days' },
    kind: { field: 'kind', options: 'kinds' },
  },
  events: {
    cancel: collectionViewType<string>(),
    createAt: collectionViewType<AgendaSlot>(),
    reschedule: collectionViewType<AgendaReschedule>(),
  },
  create: {},
  defaults: { groupBy: 'day' },
  labels: {
    columns: {
      title: 'Título',
      kind: 'Tipo',
      when: 'Quando',
      modality: 'Modalidade',
      location: 'Local',
      owner: 'Responsável',
      actions: 'Ações',
    },
    groupings: { day: 'Dia', kind: 'Tipo' },
  },
  texts: {
    allDay: 'Dia inteiro',
    cancel: 'Cancelar',
    cancelEntry: 'Cancelar {label}',
    create: 'Novo compromisso',
    empty: 'Nada na agenda neste período.',
    emptyFiltered: 'Nada na agenda com esses filtros.',
    emptyGroup: 'Nada neste grupo.',
    entryName: '{kind}: {label}',
    errorTitle: 'Não foi possível carregar a agenda',
    kinds: {
      appointment: 'Compromisso',
      deadline: 'Prazo',
      due: 'Vencimento',
      task: 'Tarefa',
    },
    loading: 'Carregando compromissos',
    modalities: {
      'in-person': 'Presencial',
      phone: 'Telefone',
      video: 'Videochamada',
    },
    next: 'Próximo período',
    openRecord: 'Abrir detalhes: {label}',
    period: 'Período',
    periods: { day: 'Dia', month: 'Mês', week: 'Semana' },
    previous: 'Período anterior',
    title: 'Agenda',
    today: 'Hoje',
    toolbar: 'Controles da agenda',
    unassigned: 'Sem responsável',
  },
})
