import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'
import { taskRecordPropertiesSchema } from '../../shared/record-properties/task-schema-ui'

export const recordSingleTask1Schemas = {
  activity: emailActivitySchema,
  groups: {
    documents: documentsRecordGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: taskRecordPropertiesSchema,
}

export type RecordSingleTask1Schemas = typeof recordSingleTask1Schemas
