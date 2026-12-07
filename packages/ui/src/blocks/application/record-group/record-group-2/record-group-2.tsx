'use client'

import { RecordGroupView } from '@tc96/ui/patterns/record-group/composition/record-group-view/record-group-view'
import type {
  RecordGroupListDefinition,
  RecordGroupViewProps,
} from '@tc96/ui/patterns/record-group/core'
import { recordGroupActionIcons } from '../../shared/record-group/icons'
import { recordGroupLabelsPtBr } from '../../shared/record-group/labels'

export type RecordGroup2Props<
  S extends RecordGroupListDefinition = RecordGroupListDefinition,
> = RecordGroupViewProps<S>

/** A record group built from a `display: 'list'` schema made with `defineRecordGroup`, rendered as list: one row per item with an icon, a title, a muted text and a toned badge, a link with `href` or a button with `onItemOpen`, and the schema's item actions at the end of the row with `onItemAction` (one action with an icon is a button, more are a menu). The schemas of each category sit in the category's `shared/record-group/list/` folder (`<category>-schema-ui.ts`, the files to edit), shared with the record preview blocks. Texts are pt-BR by default; `labels` and `locale` override them. It holds no state: values arrive through `value` and leave through the handlers. */
export function RecordGroup2<S extends RecordGroupListDefinition>({
  icons,
  labels,
  locale = 'pt-BR',
  ...props
}: Readonly<RecordGroup2Props<S>>) {
  return (
    <RecordGroupView
      {...props}
      icons={{ ...recordGroupActionIcons, ...icons }}
      labels={{ ...recordGroupLabelsPtBr, ...labels }}
      locale={locale}
    />
  )
}
