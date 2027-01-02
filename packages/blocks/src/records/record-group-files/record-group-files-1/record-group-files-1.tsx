'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import type { RecordGroupListDefinition } from '@tc96/patterns/records/record-group/core'
import { recordGroupIcons } from '../../shared/record-group/icons'
import {
  RecordGroupFiles,
  type RecordGroupFilesProps,
} from '../../shared/record-group/record-group-files'
import {
  type RecordGroupFiles1Schema,
  recordGroupFiles1Schema,
} from './schema-ui'

/** Props of `RecordGroupFiles1`. */
export type RecordGroupFiles1Props<
  S extends RecordGroupListDefinition = RecordGroupFiles1Schema,
> = Omit<RecordGroupFilesProps<S>, 'schema' | 'viewAllLabel'> & {
  /** The documents of the record, made with `defineRecordGroup`. */
  schema?: S
}

/** The documents of a record as a group: a row per file with the icon of its type, its name and its date, on `RecordGroupView`. Above three, a button shows the others in place. The add button and the texts come from `recordGroupFiles1Schema` (`schema-ui.ts`, the file to edit) or from `schema`. Texts are English by default; `labels` overrides them. It never fetches or uploads: the files arrive through `value`, and `onAdd` and `onItemOpen` report what the person asked for. */
export function RecordGroupFiles1<
  S extends RecordGroupListDefinition = RecordGroupFiles1Schema,
>({
  defaultOpen = true,
  icons,
  labels,
  locale: localeProp,
  schema,
  variant = 'card',
  ...props
}: Readonly<RecordGroupFiles1Props<S>>) {
  const locale = useLocaleTag(localeProp)

  return (
    <RecordGroupFiles
      {...(props as unknown as RecordGroupFilesProps<S>)}
      defaultOpen={defaultOpen}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={labels}
      locale={locale}
      schema={schema ?? (recordGroupFiles1Schema as unknown as S)}
      variant={variant}
      viewAllLabel={labels?.viewAll}
    />
  )
}
