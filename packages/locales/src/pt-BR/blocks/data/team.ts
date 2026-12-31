import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const team1Texts = {
  labels: {
    columns: {
      member: 'Membro',
      role: 'Papel',
      team: 'Time',
      rating: 'Avaliação',
      lastSeen: 'Visto por último',
      activity: 'Atividade',
      priority: vocabulary.property.priority,
      location: vocabulary.property.location,
      joined: 'Entrada',
    },
    sorts: {
      member: 'Membro',
      role: 'Papel',
      rating: 'Avaliação',
      lastSeen: 'Visto por último',
      joined: 'Entrada',
    },
    filters: {
      role: 'Papel',
      team: 'Time',
    },
    anyValue: {
      role: 'Todos',
      team: 'Todos',
    },
  },
  texts: {
    activity: 'Atividade de {percent}',
    display: 'Configurações',
    empty: 'Nenhum membro para exibir.',
    emptyFiltered: 'Nenhum membro com esses filtros.',
    errorTitle: 'Não foi possível carregar os membros',
    loading: 'Carregando membros',
    organizeBy: 'Exibição',
    pagination: 'Paginação da tabela',
    pausedMembers: 'Mostrar membros pausados',
    presence: {
      away: 'Ausente',
      offline: vocabulary.state.offline,
      online: vocabulary.state.online,
    },
    priorities: {
      high: vocabulary.priority.high,
      low: vocabulary.priority.low,
      medium: vocabulary.priority.medium,
      urgent: vocabulary.priority.urgent,
    },
    rating: 'Avaliação {rating} de 5',
    teamMembers: 'Pessoas do time {team}',
    title: 'Membros',
    toolbar: 'Controles dos membros',
    visibleColumns: 'Propriedades exibidas',
    you: '(Você)',
  },
} satisfies TextTree

export const team2Texts = {
  labels: {
    columns: {
      member: 'Pessoa',
      load: 'Esta semana',
      weeks: 'Próximas semanas',
      unestimated: 'Sem estimativa',
    },
    sorts: {
      load: 'Esta semana',
      member: 'Pessoa',
    },
    filters: {
      load: 'Carga',
    },
    options: {
      load: {
        balanced: 'Equilibrada',
        free: 'Com folga',
        over: 'Acima da capacidade',
      },
    },
    anyValue: {
      load: 'Todas',
    },
    actions: {
      moveWork: 'Passar trabalho para alguém',
      estimate: 'Estimar tarefas',
      editCapacity: 'Mudar capacidade',
    },
  },
  texts: {
    empty: 'Ninguém neste time ainda.',
    emptyFiltered: 'Ninguém com estes filtros.',
    errorTitle: 'Não foi possível carregar a carga',
    hours: '{planned} de {capacity}h',
    loading: 'Carregando a carga',
    over: '{hours}h a mais',
    pagination: 'Paginação das pessoas',
    room: '{hours}h livres',
    title: 'Carga do time',
    toolbar: 'Controles da carga',
    week: '{week}: {planned} de {capacity} horas',
  },
} satisfies TextTree
