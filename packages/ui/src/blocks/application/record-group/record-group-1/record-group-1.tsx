'use client'

import { ptBR } from '@daypicker/react/locale'
import { RecordGroupView } from '@tc96/ui/patterns/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupFieldsDefinition,
  RecordGroupViewProps,
} from '@tc96/ui/patterns/record-group/core'
import { recordGroupLabelsPtBr } from '../../shared/record-group/labels'

export type RecordGroup1Props<
  S extends RecordGroupFieldsDefinition = RecordGroupFieldsDefinition,
> = RecordGroupViewProps<S>

/** A record group built from a `display: 'fields'` schema made with `defineRecordGroup`, rendered as rows of label and value: one `RecordGroupRow` per field of the schema, with the property display of its kind or a toned badge. The schemas of each category sit in the category's `shared/record-group/fields/` folder (`<category>-schema-ui.ts`, the files to edit), shared with the record preview blocks. Texts and calendars are pt-BR by default; `labels`, `locale` and `calendarLocale` override them. It holds no state: values arrive through `value` and leave through the handlers. */
export function RecordGroup1<S extends RecordGroupFieldsDefinition>({
  calendarLocale = ptBR,
  labels,
  locale = 'pt-BR',
  ...props
}: Readonly<RecordGroup1Props<S>>) {
  return (
    <RecordGroupView
      {...props}
      calendarLocale={calendarLocale}
      labels={{ ...recordGroupLabelsPtBr, ...labels }}
      locale={locale}
    />
  )
}
