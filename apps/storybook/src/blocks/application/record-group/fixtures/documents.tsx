import {
  DownloadSimpleIcon,
  FileDocIcon,
  FileImageIcon,
  FilePdfIcon,
  FileXlsIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type {
  RecordGroupDocuments1Document,
  RecordGroupDocuments1Labels,
} from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-1'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { shellLabels } from './shell.tsx'

export const documentsLabels: Partial<RecordGroupDocuments1Labels> = {
  ...shellLabels,
  access: 'Acesso',
  add: 'Novo documento',
  rowActions: (name) => `Ações de ${name}`,
  empty: 'Nenhum documento ainda',
  loading: 'Carregando documentos',
  open: 'Abrir',
  sharedWith: (names) => `Compartilhado com ${names.join(', ')}`,
  title: 'Documentos',
}

export const documentsMembers = [
  { label: 'Ana Souza', value: 'ana' },
  { label: 'Bruno Lima', value: 'bruno' },
  { label: 'Carla Dias', value: 'carla' },
  { label: 'Diego Rocha', value: 'diego' },
  { label: 'Elisa Prado', value: 'elisa' },
  { label: 'Fábio Nunes', value: 'fabio' },
] as const satisfies readonly PersonPropertyOption[]

const [ana, bruno, carla, diego, elisa] = documentsMembers

const documentActions: NonNullable<RecordGroupDocuments1Document['actions']> = [
  { icon: <DownloadSimpleIcon aria-hidden />, id: 'download', label: 'Baixar' },
  { icon: <PencilSimpleIcon aria-hidden />, id: 'rename', label: 'Renomear' },
  {
    destructive: true,
    icon: <TrashIcon aria-hidden />,
    id: 'delete',
    label: 'Excluir',
  },
]

export const initialDocuments: readonly RecordGroupDocuments1Document[] = [
  {
    actions: documentActions,
    color: 'var(--color-red-500)',
    icon: <FilePdfIcon aria-hidden />,
    id: 'contrato',
    meta: '12 ago',
    name: 'Contrato assinado',
    sharedWith: [ana, bruno, carla, diego, elisa],
  },
  {
    actions: documentActions,
    color: 'var(--color-sky-500)',
    icon: <FileDocIcon aria-hidden />,
    id: 'procuracao',
    meta: '03 set',
    name: 'Procuração',
  },
  {
    actions: documentActions,
    color: 'var(--color-violet-500)',
    icon: <FileImageIcon aria-hidden />,
    id: 'comprovante',
    meta: '21 set',
    name: 'Comprovante de residência',
    sharedWith: [ana, bruno],
  },
]

export const createdDocument: RecordGroupDocuments1Document = {
  actions: documentActions,
  color: 'var(--color-emerald-500)',
  icon: <FileXlsIcon aria-hidden />,
  id: 'planilha',
  meta: '09 out',
  name: 'Planilha de honorários',
}

export const documentSharingOf = (document: RecordGroupDocuments1Document) =>
  document.sharedWith?.length ? 'shared' : 'private'

export const documentFilters: readonly RecordGroupFilterField[] = [
  {
    allLabel: 'Todos',
    id: 'sharing',
    label: 'Compartilhamento',
    options: [
      { label: 'Compartilhados', value: 'shared' },
      { label: 'Privados', value: 'private' },
    ],
  },
]

export const documentSortOptions: readonly RecordGroupFilterOption[] = [
  { label: 'Mais recentes', value: 'recent' },
  { label: 'Nome', value: 'name' },
]

export const compareDocuments = (
  a: RecordGroupDocuments1Document,
  b: RecordGroupDocuments1Document,
  sort: string,
) => (sort === 'name' ? a.name.localeCompare(b.name) : 0)
