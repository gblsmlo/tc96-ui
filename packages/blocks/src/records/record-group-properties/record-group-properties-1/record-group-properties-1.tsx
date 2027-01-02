'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupFieldsDefinition,
  RecordGroupViewProps,
} from '@tc96/patterns/records/record-group/core'
import { recordGroupIcons } from '../../shared/record-group/icons'
import {
  type RecordGroupProperties1Schema,
  recordGroupProperties1Schema,
} from './schema-ui'

/** Props of `RecordGroupProperties1`. */
export type RecordGroupProperties1Props<
  S extends RecordGroupFieldsDefinition = RecordGroupProperties1Schema,
> = Omit<RecordGroupViewProps<S>, 'schema'> & {
  /** The properties of the record, made with `defineRecordGroup`; the ones of a task by default. */
  schema?: S
}

/** The properties of a record as a group of rows, a label and a value each, on `RecordGroupView`. The rows come from `recordGroupProperties1Schema` (`schema-ui.ts`, the file to edit) or from `schema`: the ones of an event, a contact, a note, a lead, a lawsuit and a project sit next to it, in `<subject>-schema-ui.ts`. Texts are English by default and dates `en-US`; `labels`, `displayLabels` and `locale` override them. It holds no state and never fetches or saves: values arrive through `value` and leave through `onValueChange`, and without it the rows are read-only. */
export function RecordGroupProperties1<
  S extends RecordGroupFieldsDefinition = RecordGroupProperties1Schema,
>({
  icons,
  labels,
  locale: localeProp,
  schema,
  variant = 'card',
  ...props
}: Readonly<RecordGroupProperties1Props<S>>) {
  const locale = useLocaleTag(localeProp)
  return (
    <RecordGroupView
      {...(props as RecordGroupViewProps<S>)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={labels}
      locale={locale}
      schema={schema ?? (recordGroupProperties1Schema as unknown as S)}
      variant={variant}
    />
  )
}
