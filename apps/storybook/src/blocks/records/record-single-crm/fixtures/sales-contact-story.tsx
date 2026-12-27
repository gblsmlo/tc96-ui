import {
  RecordSingleCrm3,
  type RecordSingleCrm3Props,
} from '@tc96/blocks/records/record-single-crm/record-single-crm-3'
import { useState } from 'react'
import { StatefulCrmWidget8 } from '../../../widgets/crm-widget/fixtures/crm-widget-8-story.tsx'
import { StatefulRecordSingle } from '../../shared/record-single/record-single-story.tsx'
import { contactSummary } from './crm-summary.tsx'

/** Adds the company the user creates to the list and links it to the person. */
export function StatefulSalesContact(args: Readonly<RecordSingleCrm3Props>) {
  const [properties, setProperties] = useState(args.properties)
  const [text, setText] = useState(args.notes?.defaultValue)
  const [companies, setCompanies] = useState(
    args.propertyOptions?.company ?? [],
  )

  return (
    <StatefulRecordSingle
      args={{
        ...args,
        onCompanyCreate: (name) => {
          const value = `company-${companies.length + 1}`
          setCompanies([...companies, { label: name || 'Nova empresa', value }])
          setProperties((current) => current && { ...current, company: value })
          args.onCompanyCreate?.(name)
        },
        notes: {
          ...args.notes,
          defaultValue: text,
          onValueChange: (next) => {
            setText(next)
            args.notes?.onValueChange?.(next)
          },
        },
        onPropertiesChange: (next, details) => {
          setProperties(next)
          args.onPropertiesChange?.(next, details)
        },
        properties,
        propertyOptions: { ...args.propertyOptions, company: companies },
        summary: (
          <StatefulCrmWidget8 {...contactSummary} pending={args.pending} />
        ),
      }}
      block={RecordSingleCrm3}
      key={companies.length}
      record="sales-contact"
    />
  )
}
