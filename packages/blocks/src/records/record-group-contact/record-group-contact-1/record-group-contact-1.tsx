'use client'

import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupListDefinition,
  RecordGroupViewProps,
} from '@tc96/patterns/record-group/core'
import { recordGroupIcons } from '../../shared/record-group/icons'
import { recordGroupLabels } from '../../shared/record-group/labels'
import {
  type RecordGroupContact1Schema,
  recordGroupContact1Schema,
} from './schema-ui'

/** Props of `RecordGroupContact1`. */
export type RecordGroupContact1Props<
  S extends RecordGroupListDefinition = RecordGroupContact1Schema,
> = Omit<RecordGroupViewProps<S>, 'schema'> & {
  /** The contact of the record, made with `defineRecordGroup`. */
  schema?: S
}

/** The contact of a record as a group: the person with the role, then each way to reach them, an email or a phone that opens by its `href`, on `RecordGroupView`. Each row has only its icon. The title, the add button and the texts come from `recordGroupContact1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts are English by default; `labels` overrides them. The rows are not all people, so there is no count unless `count` asks for it. It never fetches: the rows arrive through `value`, and `onAdd` and `onItemOpen` report what the person asked for. */
export function RecordGroupContact1<
  S extends RecordGroupListDefinition = RecordGroupContact1Schema,
>({
  count = false,
  icons,
  labels,
  locale = 'en-US',
  schema,
  variant = 'card',
  ...props
}: Readonly<RecordGroupContact1Props<S>>) {
  return (
    <RecordGroupView
      {...(props as unknown as RecordGroupViewProps<S>)}
      count={count}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={{ ...recordGroupLabels, ...labels }}
      locale={locale}
      schema={schema ?? (recordGroupContact1Schema as unknown as S)}
      variant={variant}
    />
  )
}
