'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordPreviewView } from '@tc96/patterns/records/record-preview/composition/record-preview-view/record-preview-view'
import type {
  RecordPreviewGroupsDefinition,
  RecordPreviewViewProps,
} from '@tc96/patterns/records/record-preview/core'
import { recordGroupIcons } from '../../shared/record-group/icons'

export type RecordPreview1Props<
  S extends RecordPreviewGroupsDefinition = RecordPreviewGroupsDefinition,
> = RecordPreviewViewProps<S>

/** The quick view of a row (a task, a finance entry, a matter) in a right-side sheet, built from a `display: 'groups'` schema made with `defineRecordPreview`: it stacks its groups in one column, each a `card` `RecordGroupView` with its slice of `value`. The schemas sit next to it (`<variation>-schema-ui.ts`, the files to edit) and assemble the group schemas of `shared/record-group/`. Texts are English by default and dates `en-US`; `labels`, `groupLabels`, `locale` and `calendarLocale` override them. It holds no state and never fetches or saves: values arrive through `value` and leave through `onValueChange` and the handlers in `groups`. */
export function RecordPreview1<S extends RecordPreviewGroupsDefinition>({
  groupLabels,
  icons,
  labels,
  locale: localeProp,
  ...props
}: Readonly<RecordPreview1Props<S>>) {
  const locale = useLocaleTag(localeProp)
  return (
    <RecordPreviewView
      {...props}
      groupLabels={groupLabels}
      icons={{ ...recordGroupIcons, ...icons }}
      labels={labels}
      locale={locale}
    />
  )
}
