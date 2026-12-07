import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { defineRecordGroup } from '@tc96/ui/patterns/record-group/core'

export const infoRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { copyable: true, id: 'id', kind: 'text', label: 'ID', readOnly: true },
    { id: 'createdAt', kind: 'dateTime', label: propertyLabels.createdAt },
    { id: 'updatedAt', kind: 'dateTime', label: 'Atualizado em' },
    { id: 'createdBy', kind: 'person', label: 'Criado por', readOnly: true },
  ],
  labels: { loading: 'Carregando registro' },
  title: 'Registro',
})

export type InfoRecordGroupSchema = typeof infoRecordGroupSchema
