import type {
  RecordGroupActivity2Labels,
  RecordGroupActivity2Note,
} from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-2'
import { richTextToPlainText } from '@tc96/ui/helpers/rich-text'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import type { RichTextValue } from '@tc96/ui/patterns/rich-text-editor/rich-text-editor'
import { recordDialog5People } from '../../record-dialog/fixtures/record-dialog-5.ts'
import { shellLabels } from './shell.tsx'

export interface NoteValues {
  body: RichTextValue
  priority: string
  responsible: string | null
  status: string
  title: string
}

export interface Note extends NoteValues {
  author: string
  id: string
  updatedAt: string
}

export const noteRecordName = 'Helena Duarte'

export const noteAuthor = 'gabriel'

export const notesNow = '2026-10-18T14:00:00.000Z'

export const notesLabels: Partial<RecordGroupActivity2Labels> = {
  ...shellLabels,
  add: 'Nova nota',
  empty: 'Nenhuma nota ainda',
  emptyPreview: 'Esta nota não tem conteúdo',
  justNow: 'agora',
  loading: 'Carregando notas',
  title: 'Notas',
  untitled: 'Nota sem título',
}

export const initialNotes: readonly Note[] = [
  {
    author: 'gabriel',
    body: [
      {
        children: [{ text: 'Prefere contato por WhatsApp depois das 18h.' }],
        type: 'p',
      },
    ],
    id: 'note-contact',
    priority: 'high',
    responsible: 'gabriel',
    status: 'in-progress',
    title: 'Preferências de contato',
    updatedAt: '2026-10-18T13:58:00.000Z',
  },
  {
    author: 'ana',
    body: [],
    id: 'note-empty',
    priority: 'none',
    responsible: null,
    status: 'planned',
    title: '',
    updatedAt: '2026-10-15T14:00:00.000Z',
  },
]

export const toGroupNote = (note: Note): RecordGroupActivity2Note => ({
  author: recordDialog5People.find(({ value }) => value === note.author) ?? {
    label: '',
    value: note.author,
  },
  id: note.id,
  preview: richTextToPlainText(note.body).replaceAll('\n', ' ').trim(),
  title: note.title,
  updatedAt: note.updatedAt,
})

export const noteAuthorOf = (note: RecordGroupActivity2Note) =>
  note.author.value

export const noteFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos os autores',
    id: 'author',
    label: 'Autor',
    options: recordDialog5People.map(({ label, value }) => ({ label, value })),
  },
]

export const noteSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Mais recentes', value: 'newest' },
  { label: 'Mais antigas', value: 'oldest' },
]

export const compareNotes = (
  a: RecordGroupActivity2Note,
  b: RecordGroupActivity2Note,
  sort: string,
) =>
  sort === 'oldest'
    ? a.updatedAt.localeCompare(b.updatedAt)
    : b.updatedAt.localeCompare(a.updatedAt)
