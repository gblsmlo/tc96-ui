import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { associationsRecordGroupSchema } from './associations-schema-ui'

/** `associationsRecordGroupSchema` with what a record of a law firm relates to, one subgroup per kind. */
export const legalAssociationsRecordGroupSchema = defineRecordGroup({
  ...associationsRecordGroupSchema,
  add: {
    items: [
      { icon: 'case', id: 'case', label: propertyLabels.case },
      { icon: 'contract', id: 'contract', label: propertyLabels.contract },
    ],
  },
  sections: [
    { collapsible: false, count: false, id: 'leads', label: 'Lead' },
    {
      collapsible: false,
      count: false,
      id: 'cases',
      label: propertyLabels.case,
    },
    {
      collapsible: false,
      count: false,
      id: 'contracts',
      label: propertyLabels.contract,
    },
  ],
})
