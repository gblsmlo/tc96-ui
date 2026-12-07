'use client'

import { ptBR } from '@daypicker/react/locale'
import { FileTextIcon } from '@phosphor-icons/react'
import { RecordPreviewCover } from '@tc96/ui/patterns/record-preview/composition/record-preview-cover/record-preview-cover'
import { RecordPreviewView } from '@tc96/ui/patterns/record-preview/composition/record-preview-view/record-preview-view'
import type {
  RecordPreviewCoverProps,
  RecordPreviewGroupsDefinition,
  RecordPreviewViewProps,
} from '@tc96/ui/patterns/record-preview/core'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import { recordGroupActionIcons } from '../../shared/record-group/icons'
import { recordGroupLabelsPtBr } from '../../shared/record-group/labels'
import { recordPreviewLabelsPtBr } from '../shared/labels'

export type RecordPreview3Cover = Omit<RecordPreviewCoverProps, 'fallback'> & {
  /** Defaults to a document icon. */
  fallback?: ReactNode
}

export type RecordPreview3Props<
  S extends RecordPreviewGroupsDefinition = RecordPreviewGroupsDefinition,
> = RecordPreviewViewProps<S> & {
  /** Fills the schema's `cover` slot; without it the slot stays empty. */
  cover?: RecordPreview3Cover
}

/** The quick view of a document in a right-side sheet: a `display: 'groups'` schema made with `defineRecordPreview` whose first section is the `cover` slot, where `RecordPreviewCover` shows the file's thumbnail (or a document icon without `src`), followed by `card` `RecordGroupView`s with their slice of `value`. The schemas sit next to it (`<variation>-schema-ui.ts`, the files to edit) and assemble the group schemas of the category's `shared/record-group/`. Texts and calendars are pt-BR by default; `labels`, `groupLabels`, `locale` and `calendarLocale` override them. It holds no state and never fetches or saves: values arrive through `value` and leave through `onValueChange` and the handlers in `groups`. */
export function RecordPreview3<S extends RecordPreviewGroupsDefinition>({
  calendarLocale = ptBR,
  cover,
  groupLabels,
  icons,
  labels,
  locale = 'pt-BR',
  slots,
  ...props
}: Readonly<RecordPreview3Props<S>>) {
  return (
    <RecordPreviewView
      {...props}
      calendarLocale={calendarLocale}
      groupLabels={{ ...recordGroupLabelsPtBr, ...groupLabels }}
      icons={{ ...recordGroupActionIcons, ...icons }}
      labels={{ ...recordPreviewLabelsPtBr, ...labels }}
      locale={locale}
      slots={
        {
          ...slots,
          ...(cover && {
            cover: (
              <RecordPreviewCover
                {...cover}
                className={cn('aspect-[160/63] h-auto', cover.className)}
                fallback={
                  cover.fallback ?? (
                    <FileTextIcon
                      aria-hidden
                      className="size-10 text-muted-foreground"
                    />
                  )
                }
              />
            ),
          }),
        } as RecordPreviewViewProps<S>['slots']
      }
    />
  )
}
