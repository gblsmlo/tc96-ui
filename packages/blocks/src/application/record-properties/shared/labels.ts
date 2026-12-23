import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import type { RecordPropertiesLabels } from '@tc96/patterns/record-properties/core'

export const defaultRecordPropertiesLocale = 'en-US'

export const recordPropertiesLabelsPtBr: RecordPropertiesLabels = {
  loadingValue: (label) => `Carregando ${label}`,
}

export const recordPropertiesDisplayLabelsPtBr = {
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

export function resolveRecordPropertiesDisplayLabelsPtBr(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordPropertiesDisplayLabelsPtBr
  return {
    date: { ...base.date, ...labels?.date },
    files: { ...base.files, ...labels?.files },
    people: { ...base.people, ...labels?.people },
    select: { ...base.select, ...labels?.select },
    tags: { ...base.tags, ...labels?.tags },
    text: { ...base.text, ...labels?.text },
  }
}
