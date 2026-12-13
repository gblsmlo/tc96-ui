import { useMemo, useState } from 'react'
import { accountOptions, accountsForRole, defaultAccountId } from './accounts'
import { financeAlvaraRecordDialog } from './contexts/alvaras'
import {
  alvaraPreviewKey,
  FinanceRecordAlvaraDivision,
} from './finance-record-alvara-division'
import { FinanceRecordForm } from './finance-record-form'
import { resolveFinanceRecordDialogLabels } from './labels'
import { type FinanceRecordDraft, toPropertyOptions } from './options'
import type {
  FinanceRecordDialogAlvaraPreviewInput,
  FinanceRecordDialogAlvarasProps,
} from './types'
import { toAlvaraValues } from './values'

const previewInputOf = (
  draft: FinanceRecordDraft,
): FinanceRecordDialogAlvaraPreviewInput | null => {
  const {
    accountId,
    amountCents,
    receivedOn,
    sucumbenciaCents,
    sucumbenciaPayerId,
  } = toAlvaraValues(draft, '')
  if (amountCents <= 0 || receivedOn === '') return null
  return {
    accountId,
    amountCents,
    receivedOn,
    sucumbenciaCents,
    sucumbenciaPayerId,
  }
}

/** The `alvaras` context of `FinanceRecordDialog`: records an alvará received on a lawsuit with its division preview. Internal to `FinanceRecordDialog`. */
export function FinanceRecordAlvaras({
  accounts,
  className,
  currency = 'BRL',
  division,
  divisionError,
  divisionLoading = false,
  labels: labelsProp,
  lawsuit,
  locale = 'pt-BR',
  onOpenChange,
  onPreview,
  onSave,
  open,
  previewDelayMs = 250,
  sucumbenciaPayers,
  timeZone,
  today,
}: Readonly<FinanceRecordDialogAlvarasProps>) {
  const labels = useMemo(
    () => resolveFinanceRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const [edited, setEdited] = useState(division)
  const [shown, setShown] = useState(division)
  const [requestedKey, setRequestedKey] = useState<string | null>(null)
  const [divisionKey, setDivisionKey] = useState<string | null>(null)
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    setRequestedKey(null)
    setDivisionKey(null)
    setShown(division)
    setEdited(division)
  }
  if (division !== shown) {
    setShown(division)
    setEdited(division)
    setDivisionKey(
      division?.forInput ? alvaraPreviewKey(division.forInput) : requestedKey,
    )
  }
  const catalogs = useMemo(
    () => ({
      accounts: accountOptions(accountsForRole(accounts, 'income'), labels),
      sucumbenciaPayers: toPropertyOptions(sucumbenciaPayers),
    }),
    [accounts, labels, sucumbenciaPayers],
  )
  const initial = useMemo<FinanceRecordDraft>(
    () => ({
      accountId: defaultAccountId(accountsForRole(accounts, 'income')),
      alvaraNumber: null,
      amountCents: null,
      receivedOn: today,
      sucumbenciaCents: null,
      sucumbenciaPayerId: null,
    }),
    [accounts, today],
  )
  const format = { currency, locale, timeZone, today }
  const divisionIsCurrent = (draft: FinanceRecordDraft) =>
    divisionKey !== null &&
    divisionKey === alvaraPreviewKey(previewInputOf(draft))

  return (
    <FinanceRecordForm
      catalogs={catalogs}
      className={className}
      definition={financeAlvaraRecordDialog}
      error={divisionError}
      format={format}
      formId="alvara"
      initial={initial}
      labels={labels}
      mode="create"
      onOpenChange={onOpenChange}
      onSubmit={(draft) => {
        if (!edited || !divisionIsCurrent(draft)) throw new Error(labels.failed)
        return onSave(toAlvaraValues(draft, lawsuit.id), edited)
      }}
      open={open}
      submitLocked={(draft) =>
        !edited ||
        divisionLoading ||
        Boolean(divisionError) ||
        edited.remainder.dueOn.trim() === '' ||
        !divisionIsCurrent(draft)
      }
      titleAncestor={lawsuit.title}
    >
      {(draft) => (
        <FinanceRecordAlvaraDivision
          delayMs={previewDelayMs}
          division={divisionIsCurrent(draft) ? edited : undefined}
          format={format}
          input={previewInputOf(draft)}
          labels={labels}
          loading={divisionLoading && previewInputOf(draft) !== null}
          onChange={setEdited}
          onPreview={(input) => {
            setRequestedKey(alvaraPreviewKey(input))
            onPreview(input)
          }}
          requestedKey={requestedKey}
        />
      )}
    </FinanceRecordForm>
  )
}
