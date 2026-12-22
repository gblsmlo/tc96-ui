import { useMemo, useState } from 'react'
import { legalMatterRecordDialog } from './legal-record-forms'
import { resolveRecordDialogLegal1Labels } from './labels'
import { LegalRecordForm } from './legal-record-form'
import { LegalRecordOab } from './legal-record-oab'
import { LegalRecordOrigin } from './legal-record-origin'
import { isValidLegalRecordNumber } from './number'
import {
  createRecordDialogLegal1Catalogs,
  resolveRecordDialogLegal1Form,
} from './options'
import type {
  RecordDialogLegal1FormId,
  RecordDialogLegal1Props,
  RecordDialogLegal1Values,
} from './types'

const choiceForms = {
  manual: 'lawsuit',
  matter: 'matter',
  oab: 'oab',
} as const

/** The create and edit dialog of a lawsuit or a matter, built on `RecordDialog`. `source` picks the step: the origin choice, the manual form, the lookup by number or the import by OAB; `kind` picks a lawsuit or a matter. It never fetches or saves: `onSearch`, `onImport` and `onSave` hand the work to the app, which feeds `lookup` and `oab` back. */
export function RecordDialogLegal1({
  actions,
  clients,
  contracts,
  currentUserId,
  divisions,
  heldNumbers,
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
}: Readonly<RecordDialogLegal1Props>) {
  const labels = useMemo(
    () => resolveRecordDialogLegal1Labels(labelsProp),
    [labelsProp],
  )
  const catalogs = useMemo(
    () =>
      createRecordDialogLegal1Catalogs(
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
  const [chosen, setChosen] = useState<RecordDialogLegal1FormId | null>(null)
  const [seed, setSeed] = useState<Partial<RecordDialogLegal1Values>>()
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

  const initialForm = resolveRecordDialogLegal1Form(
    kind,
    props.values ? 'manual' : source,
  )
  const formId = chosen ?? initialForm
  const onBack =
    initialForm === 'origin' && formId !== 'origin'
      ? () => setChosen('origin')
      : undefined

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
        onBack={onBack}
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
      seed={seed}
      validateNumber={validateNumber}
      values={props.values}
    />
  )
}
