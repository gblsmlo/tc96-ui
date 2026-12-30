import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { taskRecordPropertiesSchema } from '../../shared/record-properties/task-schema-ui'

export const recordSingleTasks1Schemas = {
  activity: emailActivitySchema,
  groups: {
    documents: documentsRecordGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: taskRecordPropertiesSchema,
}

export type RecordSingleTasks1Schemas = typeof recordSingleTasks1Schemas
