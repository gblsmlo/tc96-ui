import type { TextTree } from '@tc96/core/texts'

export const recordGroupAssociations1Texts = {
  add: {
    items: {
      contact: {
        label: 'Contato',
      },
      task: {
        label: 'Tarefa',
      },
      appointment: {
        label: 'Compromisso',
      },
    },
  },
  labels: {
    add: 'Novo vínculo',
    empty: 'Nenhum vínculo',
    loading: 'Carregando vínculos',
  },
  sections: {
    contacts: {
      label: 'Contatos',
    },
    tasks: {
      label: 'Tarefas',
    },
    appointments: {
      label: 'Compromissos',
    },
  },
  title: 'Vínculos',
} satisfies TextTree
