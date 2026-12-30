import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import { legalAssociationsRecordGroupSchema } from '../../shared/record-group/list/legal-associations-schema-ui'
import { feesRecordGroupSchema } from '../../shared/record-group/metrics/fees-schema-ui'
import { caseRecordPropertiesSchema } from '../../shared/record-properties/case-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'

export const recordSingleLegal2Schemas = {
  activity: emailActivitySchema,
  groups: {
    associations: legalAssociationsRecordGroupSchema,
    documents: documentsRecordGroupSchema,
    fees: feesRecordGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: caseRecordPropertiesSchema,
}

export type RecordSingleLegal2Schemas = typeof recordSingleLegal2Schemas
