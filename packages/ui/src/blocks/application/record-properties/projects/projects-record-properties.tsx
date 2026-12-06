'use client'

import { RecordProperties } from '@tc96/ui/patterns/record-properties/composition/record-properties/record-properties'
import {
  recordPropertiesLabelsPtBr,
  recordPropertiesLocalePtBr,
  resolveRecordPropertiesDisplayLabelsPtBr,
} from '../shared/labels'
import type { DomainRecordPropertiesProps } from '../shared/types'
import {
  type ProjectsRecordPropertiesSchema,
  projectsRecordPropertiesSchema,
} from './schema-ui'

export type ProjectsRecordPropertiesProps =
  DomainRecordPropertiesProps<ProjectsRecordPropertiesSchema>

/** The properties of a project record, from `projectsRecordPropertiesSchema` (`schema-ui.ts`, the file to edit), as `plain` values on `RecordProperties`. Texts and dates are pt-BR by default; `labels`, `displayLabels` and `locale` override them; status and priority options, where the schema has them, take their labels and appearance from the vocabulary. */
export function ProjectsRecordProperties({
  displayLabels,
  labels,
  locale = recordPropertiesLocalePtBr,
  ...props
}: Readonly<ProjectsRecordPropertiesProps>) {
  return (
    <RecordProperties
      {...props}
      displayLabels={resolveRecordPropertiesDisplayLabelsPtBr(displayLabels)}
      labels={{ ...recordPropertiesLabelsPtBr, ...labels }}
      locale={locale}
      schema={projectsRecordPropertiesSchema}
      variant="plain"
    />
  )
}
