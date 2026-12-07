import { defineRecordGroup } from '@tc96/ui/patterns/record-group/core'

export const automationRecordGroupSchema = defineRecordGroup({
  display: 'list',
  icon: 'link',
  labels: { empty: 'Nenhuma ação ainda', loading: 'Carregando ações' },
  title: 'Ações',
})

export type AutomationRecordGroupSchema = typeof automationRecordGroupSchema
