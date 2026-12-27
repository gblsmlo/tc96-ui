import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import type { RecordPropertiesLabels } from '@tc96/patterns/record-properties/core'

export const recordPropertiesLabels: RecordPropertiesLabels = {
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
  select: {
    ...ptBRPropertyLabels.select,
    emptyOption: 'Nenhum',
    fallback: '—',
  },
  tags: {
    add: 'Adicionar tag',
    count: (count: number) => `${count} ${count === 1 ? 'tag' : 'tags'}`,
    empty: 'Nenhuma tag encontrada.',
    loading: 'Carregando tags…',
    remove: 'Remover tag',
  },
  text: { copy: 'Copiar', fallback: 'Não informado' },
} satisfies Required<
  Omit<RecordPropertyDisplayLabels, 'email' | 'phone' | 'schedule'>
>
