'use client'

import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import {
  type RecordDialogContacts1Schema,
  recordDialogContacts1Schema,
} from './record-dialog-contacts-1-schema-ui'
import type { RecordDialogContacts1Props } from './types'

/** The create dialog of a contact: a name and description headline, then the phones, emails and document side by side, with the stage, tags, company and job title in the more-properties menu, drawn from `recordDialogContacts1Schema`. The companies and job titles come in `options`; with `onCreateOption` their lists also take a new one. It never saves and never fetches: `onCreate` receives the values. */
export function RecordDialogContacts1<
  S extends RecordDialogDefinition = RecordDialogContacts1Schema,
>({
  defaultValues,
  schema,
  titleAncestor,
  ...props
}: Readonly<RecordDialogContacts1Props<S>>) {
  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      defaultValues={
        { stage: 'none', ...defaultValues } as unknown as Partial<
          RecordDialogValue<S>
        >
      }
      layout="inline"
      schema={(schema ?? recordDialogContacts1Schema) as unknown as S}
      titleAncestor={titleAncestor}
    />
  )
}
