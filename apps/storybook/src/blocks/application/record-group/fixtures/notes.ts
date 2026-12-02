import type {
  RecordGroupActivity2Labels,
  RecordGroupActivity2Note,
} from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-2'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

const people = [
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'GM', label: 'Gabriel Melo', value: 'gabriel' },
] as const

export const notesNow = '2026-10-18T14:00:00.000Z'

export const notesLabels: Partial<RecordGroupActivity2Labels> = {
  ...shellLabels,
  add: 'Nova nota',
  empty: 'Nenhuma nota ainda',
  emptyPreview: 'Esta nota não tem conteúdo',
  loading: 'Carregando notas',
  title: 'Notas',
  untitled: 'Nota sem título',
}

export const notes: readonly RecordGroupActivity2Note[] = [
  {
    author: people[1],
    id: 'note-contact',
    preview: 'Prefere contato por WhatsApp depois das 18h.',
    title: 'Preferências de contato',
    updatedAt: '2026-10-18T13:58:00.000Z',
  },
  {
    author: people[0],
    id: 'note-empty',
    preview: '',
    title: '',
    updatedAt: '2026-10-15T14:00:00.000Z',
  },
]

export const noteFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os autores',
    id: 'author',
    label: 'Autor',
    options: people.map(({ label, value }) => ({ label, value })),
  },
]

export const noteSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Mais recentes', value: 'newest' },
  { label: 'Mais antigas', value: 'oldest' },
]
