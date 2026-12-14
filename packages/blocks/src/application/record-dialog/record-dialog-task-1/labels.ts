import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'

export const recordDialogTask1DisplayLabels = {
  date: { clear: 'Limpar data' },
  people: {
    add: 'Adicionar responsável',
    count: (count: number) =>
      `${count} ${count === 1 ? 'responsável' : 'responsáveis'}`,
    empty: 'Nenhuma pessoa encontrada.',
    loading: 'Carregando pessoas…',
    remove: 'Remover',
  },
  select: { emptyOption: 'Nenhum' },
  tags: {
    add: 'Adicionar tag',
    count: (count: number) => `${count} ${count === 1 ? 'tag' : 'tags'}`,
    empty: 'Nenhuma tag encontrada.',
    loading: 'Carregando tags…',
    remove: 'Remover tag',
  },
} satisfies RecordPropertyDisplayLabels

export function resolveRecordDialogTask1DisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordDialogTask1DisplayLabels
  return {
    date: { ...base.date, ...labels?.date },
    people: { ...base.people, ...labels?.people },
    select: { ...base.select, ...labels?.select },
    tags: { ...base.tags, ...labels?.tags },
    text: labels?.text,
  }
}
