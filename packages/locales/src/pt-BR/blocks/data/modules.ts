import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const modules1Texts = {
  labels: {
    columns: {
      module: 'Módulo',
      progress: 'Progresso',
      window: 'Janela',
      status: vocabulary.property.status,
    },
    sorts: {
      module: 'Módulo',
      progress: 'Progresso',
      window: 'Janela',
      status: vocabulary.property.status,
    },
    filters: {
      status: vocabulary.property.status,
    },
    options: {
      status: {
        'in-progress': vocabulary.status['in-progress'],
        planned: 'Planejado',
        backlog: vocabulary.status.backlog,
        done: vocabulary.status.done,
      },
    },
    anyValue: {
      status: 'Todos',
    },
    actions: {
      open: 'Abrir módulo',
      duplicate: 'Duplicar',
      archive: 'Arquivar',
    },
  },
  texts: {
    create: 'Adicionar módulo',
    empty: 'Nenhum módulo para mostrar.',
    emptyFiltered: 'Nenhum módulo corresponde aos filtros.',
    errorTitle: 'Não foi possível carregar os módulos',
    loading: 'Carregando módulos',
    owner: 'Responsável: {name}',
    pagination: 'Paginação da tabela',
    ready: '{percent} pronto',
    search: 'Buscar módulos',
    selectAll: 'Selecionar todos os módulos',
    selectedCount: {
      one: '{count} módulo selecionado',
      other: '{count} módulos selecionados',
    },
    selectionActions: 'Ações dos módulos selecionados',
    tasks: '{done}/{total} tarefas',
    title: 'Módulos',
    toolbar: 'Controles dos módulos',
    windowDays: 'Janela de {days} dias',
  },
} satisfies TextTree
