'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import { useState } from 'react'
import {
  accountOptions,
  defaultAccountId,
} from '../../shared/record-dialog/finance-accounts'
import {
  type FinanceAlvaraRecordDialogSchema,
  financeAlvaraRecordDialogSchema,
} from '../../shared/record-dialog/finance-alvaras-schema-ui'
import {
  resolveFinanceRecordDialogDisplayLabels,
  resolveFinanceRecordDialogLabels,
} from '../../shared/record-dialog/finance-labels'
import {
  financeRecordDayOf,
  financeRecordDialogSeed,
} from '../../shared/record-dialog/finance-values'
import { alvaraPreviewInputOf, alvaraPreviewKey } from './alvara-preview'
import { FinanceAlvaraDivision } from './finance-alvara-division'
import type { RecordDialogFinance3Props } from './types'

const currencyOf = (schema: RecordDialogDefinition) => {
  const amount = schema.properties.find(({ id }) => id === 'amountCents')
  return (amount?.kind === 'money' ? amount.currency : undefined) ?? 'BRL'
}

/** The dialog that registers a court payout received on a lawsuit and confirms its division, with one labeled row per property: `RecordDialogForm` in its row layout, drawn from `financeAlvaraRecordDialogSchema` (`shared/finance-alvaras-schema-ui.ts`, the file to edit) in two steps, Court payout (Amount, Received on, Conta, Court payout number) and Award of legal fees (Award of legal fees, Payer of the award). Under the last step it shows the division the app computes (Success fee, Expense reimbursement as a choice among the reimbursements the app offers, No reimbursement by default, which asks the app for a new division, Award of legal fees, Payout to client and its due date), which the user may adjust: once Amount and Received on are filled it calls `onPreview` after `previewDelayMs`, and Confirm split stays locked while the division is loading, failed, has no due date or belongs to other values. It never computes the division, saves or fetches: `onCreate` receives the values of the schema and the division. An app adds, changes or removes properties with `extendRecordDialog` on the schema and passes the result to `schema`. */
export function RecordDialogFinance3<
  S extends RecordDialogDefinition = FinanceAlvaraRecordDialogSchema,
>({
  accounts,
  defaultValues,
  displayLabels,
  division,
  divisionError,
  divisionLoading = false,
  lawsuit,
  labels,
  locale: localeProp,
  onCreate,
  onOpenChange,
  onPreview,
  open,
  options,
  previewDelayMs = 250,
  schema,
  timeZone,
  titleAncestor = lawsuit.title,
  today,
  ...props
}: Readonly<RecordDialogFinance3Props<S>>) {
  const locale = useLocaleTag(localeProp)
  const resolved = resolveFinanceRecordDialogLabels(labels)
  const shown: RecordDialogDefinition =
    schema ?? financeAlvaraRecordDialogSchema
  const [edited, setEdited] = useState(division)
  const [reimbursementEntryId, setReimbursementEntryId] = useState<
    string | null
  >(null)
  const [received, setReceived] = useState(division)
  const [requestedKey, setRequestedKey] = useState<string | null>(null)
  const answeredKey = division?.forInput
    ? alvaraPreviewKey(division.forInput)
    : null
  const [divisionKey, setDivisionKey] = useState(answeredKey)
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    setRequestedKey(null)
    setDivisionKey(answeredKey)
    setReceived(division)
    setEdited(division)
    setReimbursementEntryId(null)
  }
  if (division !== received) {
    setReceived(division)
    setEdited(division)
    setDivisionKey(answeredKey ?? requestedKey)
  }
  const day = financeRecordDayOf(today, timeZone) ?? today
  const resolvedLabels = resolveFinanceRecordDialogDisplayLabels(displayLabels)
  const currentOf = (values: RecordDialogValue<S>) =>
    divisionKey !== null &&
    divisionKey ===
      alvaraPreviewKey(
        alvaraPreviewInputOf(
          values as Readonly<Record<string, unknown>>,
          reimbursementEntryId,
        ),
      )
  const seed = financeRecordDialogSeed(
    shown,
    {
      accountId: defaultAccountId(accounts, 'income'),
      receivedOn: day,
      ...defaultValues,
    },
    timeZone,
  )

  return (
    <RecordDialogForm
      variant="plain"
      {...props}
      defaultValues={seed as Partial<RecordDialogValue<S>>}
      displayLabels={resolvedLabels}
      key={shown.key}
      layout="row"
      locale={locale}
      onCreate={async (values) => {
        if (!edited || !currentOf(values))
          throw new Error(props.texts?.saveFailed ?? shown.texts.saveFailed)
        await onCreate(values, {
          ...edited,
          reimbursements: edited.reimbursements.filter(
            ({ entryId }) => entryId === reimbursementEntryId,
          ),
        })
      }}
      onOpenChange={onOpenChange}
      open={open}
      options={
        {
          ...options,
          accountId: accountOptions(accounts, 'income', resolved.accountTypes),
        } as RecordDialogFormProps<S>['options']
      }
      schema={shown as unknown as S}
      submitDisabled={(values) =>
        !edited ||
        divisionLoading ||
        Boolean(divisionError) ||
        edited.remainder.dueOn.trim() === '' ||
        !currentOf(values)
      }
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      today={day}
    >
      {(values) => {
        const input = alvaraPreviewInputOf(
          values as Readonly<Record<string, unknown>>,
          reimbursementEntryId,
        )
        return (
          <FinanceAlvaraDivision
            currency={currencyOf(shown)}
            delayMs={previewDelayMs}
            displayLabels={resolvedLabels}
            division={currentOf(values) ? edited : undefined}
            error={divisionError}
            input={input}
            labels={resolved.division}
            loading={divisionLoading && input !== null}
            locale={locale}
            onChange={setEdited}
            onReimbursementChange={setReimbursementEntryId}
            reimbursementEntryId={reimbursementEntryId}
            reimbursements={received?.reimbursements ?? []}
            onPreview={(next) => {
              setRequestedKey(alvaraPreviewKey(next))
              onPreview(next)
            }}
            requestedKey={currentOf(values) ? divisionKey : requestedKey}
            timeZone={timeZone}
          />
        )
      }}
    </RecordDialogForm>
  )
}
