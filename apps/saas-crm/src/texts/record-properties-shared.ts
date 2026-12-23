import type { RecordPropertyDisplayLabels } from '@tc96/ui/web'
import type { RecordPropertiesContacts1 } from '@tc96/blocks/application/record-properties/contacts/record-properties-contacts-1'
import type { ComponentProps } from 'react'

export const recordPropertiesLabels: ComponentProps<
  typeof RecordPropertiesContacts1
>['labels'] = {
  loadingValue: (label) => `Carregando ${label}`,
}

export const recordPropertiesDisplayLabels = {
  date: { clear: 'Limpar data', fallback: 'Sem data' },
  files: {
    add: 'Anexar arquivo',
    remove: (name: string) => `Remover ${name}`,
  },
  people: {
    add: 'Adicionar pessoa',
    count: (count: number) => `${count} ${count === 1 ? 'pessoa' : 'pessoas'}`,
    empty: 'Nenhuma pessoa encontrada.',
    loading: 'Carregando pessoas…',
    remove: 'Remover',
  },
  select: { emptyOption: 'Nenhum', fallback: '—' },
  tags: {
    add: 'Adicionar tag',
    count: (count: number) => `${count} ${count === 1 ? 'tag' : 'tags'}`,
    empty: 'Nenhuma tag encontrada.',
    loading: 'Carregando tags…',
    remove: 'Remover tag',
  },
  text: { copy: 'Copiar', fallback: 'Não informado' },
} satisfies Required<Omit<RecordPropertyDisplayLabels, 'schedule'>>
