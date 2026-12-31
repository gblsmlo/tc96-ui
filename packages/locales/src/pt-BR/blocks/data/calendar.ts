import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const calendar1Texts = {
  labels: {
    columns: {
      title: 'Título',
      modality: 'Modalidade',
      when: 'Quando',
      location: vocabulary.property.location,
      kind: vocabulary.property.type,
      owner: vocabulary.property.owner,
    },
    sorts: {
      when: 'Quando',
      title: 'Título',
      modality: 'Modalidade',
      kind: vocabulary.property.type,
    },
    filters: {
      kind: vocabulary.property.type,
      modality: 'Modalidade',
      owner: vocabulary.property.owner,
      calendar: vocabulary.property.calendar,
    },
    options: {
      kind: {
        appointment: 'Compromisso',
        deadline: vocabulary.property.dueDate,
        due: vocabulary.property.due,
        task: 'Tarefa',
      },
      modality: {
        'in-person': 'Presencial',
        phone: vocabulary.property.phone,
        video: 'Videochamada',
      },
      calendar: {
        appointments: 'Atendimentos',
        personal: 'Pessoal',
        sales: 'Comercial',
      },
    },
    anyValue: {
      kind: 'Todos',
      modality: 'Todas',
      owner: 'Todos',
      calendar: 'Todas',
    },
    actions: {
      open: 'Abrir',
      cancel: 'Cancelar',
    },
    groupings: {
      day: 'Dia',
      kind: vocabulary.property.type,
      modality: 'Modalidade',
      owner: vocabulary.property.owner,
      calendar: vocabulary.property.calendar,
    },
  },
  texts: {
    allDay: 'Dia inteiro',
    calendars: {
      appointments: 'Atendimentos',
      personal: 'Pessoal',
      sales: 'Comercial',
    },
    completedCaption: vocabulary.status.done,
    create: 'Novo compromisso',
    display: 'Visualização',
    empty: 'Nada na agenda neste período.',
    emptyFiltered: 'Nada na agenda com esses filtros.',
    emptyGroup: 'Nada neste grupo.',
    entryName: '{kind}: {label}',
    errorTitle: 'Não foi possível carregar a agenda',
    kinds: {
      appointment: 'Compromisso',
      deadline: vocabulary.property.dueDate,
      due: vocabulary.property.due,
      task: 'Tarefa',
    },
    loading: 'Carregando compromissos',
    modalities: {
      'in-person': 'Presencial',
      phone: vocabulary.property.phone,
      video: 'Videochamada',
    },
    next: 'Próximo período',
    noLocation: 'Sem local',
    openRecord: 'Abrir detalhes: {label}',
    period: 'Período',
    periods: {
      day: 'Dia',
      month: 'Mês',
      week: 'Semana',
    },
    previous: 'Período anterior',
    selectAll: 'Selecionar todos os compromissos',
    selectedCount: {
      one: '{count} compromisso selecionado',
      other: '{count} compromissos selecionados',
    },
    selectionActions: 'Ações dos compromissos selecionados',
    showAllColumns: 'Mostrar todas as colunas',
    today: 'Hoje',
    toolbar: 'Controles da agenda',
    unassigned: 'Sem responsável',
    visibleColumns: 'Colunas exibidas',
  },
} satisfies TextTree
