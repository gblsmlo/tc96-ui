'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupFieldsDefinition,
  RecordGroupViewProps,
} from '@tc96/patterns/records/record-group/core'
import { recordGroupIcons } from '../../shared/record-group/icons'
import {
  type RecordGroupSchedule1Schema,
  recordGroupSchedule1Schema,
} from './schema-ui'

/** Props of `RecordGroupSchedule1`. */
export type RecordGroupSchedule1Props<
  S extends RecordGroupFieldsDefinition = RecordGroupSchedule1Schema,
> = Omit<RecordGroupViewProps<S>, 'schema'> & {
  /** The schedule of the record, made with `defineRecordGroup`. */
  schema?: S
}

/** The schedule of a record as a group of rows: when it starts, when it is due, how it repeats and its reminders, on `RecordGroupView`. The rows come from `recordGroupSchedule1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts are English by default and dates `en-US`; `labels`, `displayLabels` and `locale` override them. It holds no state and never fetches or saves: values arrive through `value` and leave through `onValueChange`, and without it the rows are read-only. */
export function RecordGroupSchedule1<
  S extends RecordGroupFieldsDefinition = RecordGroupSchedule1Schema,
>({
  icons,
  labels,
  locale: localeProp,
  schema,
  variant = 'card',
  ...props
}: Readonly<RecordGroupSchedule1Props<S>>) {
  const locale = useLocaleTag(localeProp)
  return (
    <RecordGroupView
      {...(props as RecordGroupViewProps<S>)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={labels}
      locale={locale}
      schema={schema ?? (recordGroupSchedule1Schema as unknown as S)}
      variant={variant}
    />
  )
}
