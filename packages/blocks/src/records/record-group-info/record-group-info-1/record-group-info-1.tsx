'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupFieldsDefinition,
  RecordGroupViewProps,
} from '@tc96/patterns/records/record-group/core'
import { recordGroupIcons } from '../../shared/record-group/icons'
import {
  type RecordGroupInfo1Schema,
  recordGroupInfo1Schema,
} from './schema-ui'

/** Props of `RecordGroupInfo1`. */
export type RecordGroupInfo1Props<
  S extends RecordGroupFieldsDefinition = RecordGroupInfo1Schema,
> = Omit<RecordGroupViewProps<S>, 'schema'> & {
  /** The data of the record, made with `defineRecordGroup`. */
  schema?: S
}

/** Who created a record and when, when it changed and its ID, as a group of rows on `RecordGroupView`. The rows come from `recordGroupInfo1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts are English by default and dates `en-US`; `labels`, `displayLabels` and `locale` override them. Every row is read-only and the ID is copied with a click. The people come in `options.createdBy`. It never fetches. */
export function RecordGroupInfo1<
  S extends RecordGroupFieldsDefinition = RecordGroupInfo1Schema,
>({
  icons,
  labels,
  locale: localeProp,
  schema,
  variant = 'card',
  ...props
}: Readonly<RecordGroupInfo1Props<S>>) {
  const locale = useLocaleTag(localeProp)
  return (
    <RecordGroupView
      {...(props as RecordGroupViewProps<S>)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={labels}
      locale={locale}
      schema={schema ?? (recordGroupInfo1Schema as unknown as S)}
      variant={variant}
    />
  )
}
