import { useMemo, useState } from 'react'
import { legalMatterRecordDialog } from './contexts/matters'
import { resolveLegalRecordDialogLabels } from './labels'
import { LegalRecordForm } from './legal-record-form'
import { LegalRecordOab } from './legal-record-oab'
import { LegalRecordOrigin } from './legal-record-origin'
import { isValidLegalRecordNumber } from './number'
import {
  createLegalRecordDialogCatalogs,
  resolveLegalRecordDialogForm,
} from './options'
import type {
  LegalRecordDialogFormId,
  LegalRecordDialogProps,
  LegalRecordDialogValues,
} from './types'

const choiceForms = {
  manual: 'lawsuit',
  matter: 'matter',
  oab: 'oab',
} as const

export function LegalRecordDialog({
  actions,
  clients,
  contracts,
  currentUserId,
  divisions,
  heldNumbers,
  initialValues,
  kind,
  labels: labelsProp,
  matterPhases,
  owners,
  phases,
  source = 'origin',
  subjects,
  validateNumber = isValidLegalRecordNumber,
  venues,
  ...props
}: Readonly<LegalRecordDialogProps>) {
  const labels = useMemo(
    () => resolveLegalRecordDialogLabels(labelsProp),
    [labelsProp],
  )
  const catalogs = useMemo(
    () =>
      createLegalRecordDialogCatalogs(
        {
          actions,
          clients,
          contracts,
          divisions,
          matterPhases,
          owners,
          phases,
          subjects,
          venues,
        },
        labels,
      ),
    [
      actions,
      clients,
      contracts,
      divisions,
      labels,
      matterPhases,
      owners,
      phases,
      subjects,
      venues,
    ],
  )
  const [chosen, setChosen] = useState<LegalRecordDialogFormId | null>(null)
  const [seed, setSeed] = useState<Partial<LegalRecordDialogValues>>()
  const [wasOpen, setWasOpen] = useState(props.open)
  const [shownValues, setShownValues] = useState(props.values)
  const [generation, setGeneration] = useState(0)
  if (props.open !== wasOpen) {
    setWasOpen(props.open)
    if (props.open) {
      setChosen(null)
      setSeed(undefined)
    }
  }
  if (props.values !== shownValues) {
    setShownValues(props.values)
    setGeneration((current) => current + 1)
  }

  const initialForm = resolveLegalRecordDialogForm(
    kind,
    props.values ? 'manual' : source,
  )
  const formId = chosen ?? initialForm
  const formSeed = useMemo(
    () => (initialValues || seed ? { ...initialValues, ...seed } : undefined),
    [initialValues, seed],
  )
  const toOrigin =
    initialForm === 'origin' && formId !== 'origin'
      ? () => setChosen('origin')
      : undefined
  const onBack = toOrigin ?? props.onBack

  if (formId === 'origin')
    return (
      <LegalRecordOrigin
        className={props.className}
        heldNumbers={heldNumbers}
        labels={labels}
        onChoose={(choice) => setChosen(choiceForms[choice])}
        onContinue={(number) => {
          setSeed({ number })
          setChosen('number')
        }}
        onOpenChange={props.onOpenChange}
        onOpenHeld={props.onOpenHeld}
        onSearch={props.onSearch}
        open={props.open}
        validateNumber={validateNumber}
      />
    )

  if (formId === 'oab')
    return (
      <LegalRecordOab
        className={props.className}
        labels={labels}
        lawyers={props.lawyers}
        locale={props.locale}
        oab={props.oab}
        oabLimit={props.oabLimit}
        onBack={toOrigin}
        onImport={props.onImport}
        onOpenChange={props.onOpenChange}
        onSearch={props.onSearch}
        open={props.open}
        timeZone={props.timeZone}
      />
    )

  return (
    <LegalRecordForm
      catalogs={catalogs}
      className={props.className}
      currentUserId={currentUserId}
      definition={legalMatterRecordDialog[formId]}
      formId={formId}
      key={`${formId}-${generation}`}
      labels={labels}
      lookup={props.lookup}
      onBack={onBack}
      onOpenChange={props.onOpenChange}
      onSave={props.onSave}
      open={props.open}
      seed={formSeed}
      validateNumber={validateNumber}
      values={props.values}
    />
  )
}
