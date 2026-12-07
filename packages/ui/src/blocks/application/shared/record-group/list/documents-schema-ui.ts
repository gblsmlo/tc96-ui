import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { defineRecordGroup } from '@tc96/ui/patterns/record-group/core'

export const documentsRecordGroupSchema = defineRecordGroup({
  actions: [{ icon: 'download', id: 'download', label: 'Baixar' }],
  add: {
    items: [
      { icon: 'contract', id: 'document', label: 'Documento' },
      { icon: 'link', id: 'link', label: 'Link' },
    ],
  },
  display: 'list',
  filters: [
    {
      allLabel: 'Todos os tipos',
      id: 'type',
      label: propertyLabels.type,
      options: [
        { label: 'PDF', value: 'pdf' },
        { label: 'Imagem', value: 'image' },
        { label: 'Texto', value: 'doc' },
      ],
    },
  ],
  icon: 'contract',
  labels: {
    add: 'Novo documento',
    empty: 'Nenhum documento ainda',
    loading: 'Carregando documentos',
  },
  title: 'Documentos',
})

export type DocumentsRecordGroupSchema = typeof documentsRecordGroupSchema
