'use client'

import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupListDefinition,
  RecordGroupViewProps,
} from '@tc96/patterns/record-group/core'
import { recordGroupIcons } from '../../shared/record-group/icons'
import { recordGroupLabels } from '../../shared/record-group/labels'
import {
  type RecordGroupAssociations1Schema,
  recordGroupAssociations1Schema,
} from './schema-ui'

/** Props of `RecordGroupAssociations1`. */
export type RecordGroupAssociations1Props<
  S extends RecordGroupListDefinition = RecordGroupAssociations1Schema,
> = Omit<RecordGroupViewProps<S>, 'schema'> & {
  /** The associations of the record, made with `defineRecordGroup`. */
  schema?: S
}

/** What a record relates to as a group: its contacts, its tasks and its appointments, a subgroup per kind, on `RecordGroupView`. An item joins its subgroup by `section`, and a kind with no items does not show; the add button asks which kind. The kinds, the add button and the texts come from `recordGroupAssociations1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts are English by default; `labels` overrides them. It never fetches: the items arrive through `value`, and `onAdd` and `onItemOpen` report what the person asked for. */
export function RecordGroupAssociations1<
  S extends RecordGroupListDefinition = RecordGroupAssociations1Schema,
>({
  icons,
  labels,
  locale = 'en-US',
  schema,
  variant = 'card',
  ...props
}: Readonly<RecordGroupAssociations1Props<S>>) {
  return (
    <RecordGroupView
      {...(props as unknown as RecordGroupViewProps<S>)}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={{ ...recordGroupLabels, ...labels }}
      locale={locale}
      schema={schema ?? (recordGroupAssociations1Schema as unknown as S)}
      variant={variant}
    />
  )
}
