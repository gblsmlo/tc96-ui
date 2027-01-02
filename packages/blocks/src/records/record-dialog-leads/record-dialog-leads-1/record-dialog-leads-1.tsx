'use client'

import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import {
  type RecordDialogLeads1Schema,
  recordDialogLeads1Schema,
} from './record-dialog-leads-1-schema-ui'
import type { RecordDialogLeads1Props } from './types'

/** The create dialog of a lead: a title and description headline, then the stage, source, owner and next action rows, drawn from `recordDialogLeads1Schema`. It starts on the `new` stage unless `defaultValues` says another. The people come in `options.ownerId`. It never saves and never fetches: `onCreate` receives the values. */
export function RecordDialogLeads1<
  S extends RecordDialogDefinition = RecordDialogLeads1Schema,
>({
  defaultValues,
  schema,
  titleAncestor,
  ...props
}: Readonly<RecordDialogLeads1Props<S>>) {
  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      defaultValues={
        { stage: 'new', ...defaultValues } as unknown as Partial<
          RecordDialogValue<S>
        >
      }
      layout="row"
      schema={(schema ?? recordDialogLeads1Schema) as unknown as S}
      titleAncestor={titleAncestor}
    />
  )
}
