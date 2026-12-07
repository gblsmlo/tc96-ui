'use client'

import { ptBR } from '@daypicker/react/locale'
import { RecordPreviewView } from '@tc96/ui/patterns/record-preview/composition/record-preview-view/record-preview-view'
import type {
  RecordPreviewTabsDefinition,
  RecordPreviewViewProps,
} from '@tc96/ui/patterns/record-preview/core'
import { recordGroupActionIcons } from '../../shared/record-group/icons'
import { recordGroupLabelsPtBr } from '../../shared/record-group/labels'
import { recordPreviewLabelsPtBr } from '../shared/labels'
import { recordPreviewTabIcons } from './tab-icons'

export type RecordPreview2Props<
  S extends RecordPreviewTabsDefinition = RecordPreviewTabsDefinition,
> = RecordPreviewViewProps<S>

/** The quick view of a row (a task, a finance entry, a matter) in a right-side sheet, built from a `display: 'tabs'` schema made with `defineRecordPreview`: it splits its groups into tabs, one per category, each a `card` `RecordGroupView` with its slice of `value`. The schemas sit next to it (`<variation>-schema-ui.ts`, the files to edit) and assemble the group schemas of the category's `shared/record-group/`, the same catalog as `RecordGroup1` to `RecordGroup3`. Texts and calendars are pt-BR by default; `labels`, `groupLabels`, `locale` and `calendarLocale` override them. It holds no state and never fetches or saves: values arrive through `value` and leave through `onValueChange` and the handlers in `groups`. */
export function RecordPreview2<S extends RecordPreviewTabsDefinition>({
  calendarLocale = ptBR,
  groupLabels,
  icons,
  labels,
  locale = 'pt-BR',
  ...props
}: Readonly<RecordPreview2Props<S>>) {
  return (
    <RecordPreviewView
      {...props}
      calendarLocale={calendarLocale}
      groupLabels={{ ...recordGroupLabelsPtBr, ...groupLabels }}
      icons={{ ...recordGroupActionIcons, ...recordPreviewTabIcons, ...icons }}
      labels={{ ...recordPreviewLabelsPtBr, ...labels }}
      locale={locale}
    />
  )
}
