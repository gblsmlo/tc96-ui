import { defineRecordGroup } from '@tc96/patterns/record-group/core'

export const recordGroup2AutomationSchema = defineRecordGroup({
  display: 'list',
  icon: 'link',
  labels: { empty: 'Nenhuma ação ainda', loading: 'Carregando ações' },
  title: 'Ações',
})

export type RecordGroup2AutomationSchema = typeof recordGroup2AutomationSchema
