'use client'

import { ptBR } from '@daypicker/react/locale'
import { RecordPreviewView } from '@tc96/ui/patterns/record-preview/composition/record-preview-view/record-preview-view'
import type {
  RecordPreviewGroupsDefinition,
  RecordPreviewViewProps,
} from '@tc96/ui/patterns/record-preview/core'
import { recordGroupActionIcons } from '../../shared/record-group/icons'
import { recordGroupLabelsPtBr } from '../../shared/record-group/labels'
import { recordPreviewLabelsPtBr } from '../shared/labels'

export type RecordPreview1Props<
  S extends RecordPreviewGroupsDefinition = RecordPreviewGroupsDefinition,
> = RecordPreviewViewProps<S>

/** The quick view of a row (a task, a finance entry, a matter) in a right-side sheet, built from a `display: 'groups'` schema made with `defineRecordPreview`: it stacks its groups in one column, each a `card` `RecordGroupView` with its slice of `value`. The schemas sit next to it (`<variation>-schema-ui.ts`, the files to edit) and assemble the group schemas of the category's `shared/record-group/`, the same catalog as `RecordGroup1` to `RecordGroup3`. Texts and calendars are pt-BR by default; `labels`, `groupLabels`, `locale` and `calendarLocale` override them. It holds no state and never fetches or saves: values arrive through `value` and leave through `onValueChange` and the handlers in `groups`. */
export function RecordPreview1<S extends RecordPreviewGroupsDefinition>({
  calendarLocale = ptBR,
  groupLabels,
  icons,
  labels,
  locale = 'pt-BR',
  ...props
}: Readonly<RecordPreview1Props<S>>) {
  return (
    <RecordPreviewView
      {...props}
      calendarLocale={calendarLocale}
      groupLabels={{ ...recordGroupLabelsPtBr, ...groupLabels }}
      icons={{ ...recordGroupActionIcons, ...icons }}
      labels={{ ...recordPreviewLabelsPtBr, ...labels }}
      locale={locale}
    />
  )
}
