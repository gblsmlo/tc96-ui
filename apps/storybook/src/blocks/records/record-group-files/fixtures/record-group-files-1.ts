import { FileTextIcon } from '@phosphor-icons/react'
import { recordGroupFiles1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-files'
import { defineRecordGroup, type RecordGroupListItem } from '@tc96/patterns'

export const documentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: recordGroupFiles1Texts.labels,
  title: recordGroupFiles1Texts.title,
})

export const documentsIcons = { document: FileTextIcon }

export const personDocuments: readonly RecordGroupListItem[] = [
  { id: 'id', text: '08/09/2026', title: 'RG e CPF.pdf', tone: 'info' },
  { id: 'proxy', text: '08/09/2026', title: 'Procuração.pdf', tone: 'info' },
]
