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
  RecordGroup4Document,
  RecordGroup4DocumentAction,
  RecordGroup4LabelsOverride,
} from '@tc96/ui/blocks/application/record-group/record-group-4'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'

export const documentsLabels: RecordGroup4LabelsOverride = {
  access: 'Acesso',
  create: 'Novo documento',
  documentActions: (name) => `Ações de ${name}`,
  empty: 'Nenhum documento ainda',
  loading: 'Carregando documentos',
  open: 'Abrir',
  sharedWith: (names) => `Compartilhado com ${names.join(', ')}`,
  title: 'Documentos',
  viewAll: 'Ver tudo',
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

export const documentsErrorMessage = 'Não foi possível carregar os documentos.'

const documentActions: readonly RecordGroup4DocumentAction[] = [
  { icon: <DownloadSimpleIcon aria-hidden />, id: 'download', label: 'Baixar' },
  { icon: <PencilSimpleIcon aria-hidden />, id: 'rename', label: 'Renomear' },
  {
    destructive: true,
    icon: <TrashIcon aria-hidden />,
    id: 'delete',
    label: 'Excluir',
  },
]

export const initialDocuments: readonly RecordGroup4Document[] = [
  {
    actions: documentActions,
    color: 'var(--color-red-500)',
    icon: <FilePdfIcon aria-hidden />,
    id: 'contrato',
    meta: '12/08/2026',
    name: 'Contrato assinado',
    sharedWith: [ana, bruno, carla, diego, elisa],
  },
  {
    actions: documentActions,
    color: 'var(--color-sky-500)',
    icon: <FileDocIcon aria-hidden />,
    id: 'procuracao',
    meta: '03/09/2026',
    name: 'Procuração',
  },
  {
    actions: documentActions,
    color: 'var(--color-violet-500)',
    icon: <FileImageIcon aria-hidden />,
    id: 'comprovante',
    meta: '21/09/2026',
    name: 'Comprovante de residência',
    sharedWith: [ana, bruno],
  },
]

export const createdDocument: RecordGroup4Document = {
  actions: documentActions,
  color: 'var(--color-emerald-500)',
  icon: <FileXlsIcon aria-hidden />,
  id: 'planilha',
  meta: '09/10/2026',
  name: 'Planilha de honorários',
}
