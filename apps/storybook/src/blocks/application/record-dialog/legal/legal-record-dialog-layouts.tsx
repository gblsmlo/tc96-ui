import {
  defaultLegalRecordDialogLabels,
  LegalRecordDialog,
  type LegalRecordDialogFormId,
  type LegalRecordDialogLabels,
  type LegalRecordDialogLookup,
  type LegalRecordDialogOabLawyer,
  type LegalRecordDialogOabResult,
  type LegalRecordDialogProps,
} from '@tc96/ui/blocks/application/record-dialog/legal'
import { Button } from '@tc96/ui/button'
import { useMemo, useState } from 'react'
import {
  legalRecordDialogActions,
  legalRecordDialogClients,
  legalRecordDialogContracts,
  legalRecordDialogDivisions,
  legalRecordDialogEditValues,
  legalRecordDialogHeldNumber,
  legalRecordDialogLawyers,
  legalRecordDialogMatterPhases,
  legalRecordDialogOabEmpty,
  legalRecordDialogOabError,
  legalRecordDialogOabLoading,
  legalRecordDialogOabReady,
  legalRecordDialogOwners,
  legalRecordDialogPhases,
  legalRecordDialogSubjects,
  legalRecordDialogVenues,
} from '../fixtures/legal-record-dialog.ts'
import type {
  LegalRecordDialogControls,
  LegalRecordDialogOabStateControl,
} from './legal-record-dialog-controls.ts'

interface ComposedLegalRecordDialogProps
  extends Partial<LegalRecordDialogControls>,
    Partial<
      Pick<
        LegalRecordDialogProps,
        | 'initialValues'
        | 'onBack'
        | 'onImport'
        | 'onOpenHeld'
        | 'onSave'
        | 'onSearch'
      >
    > {
  lookup?: LegalRecordDialogLookup
  open?: boolean
}

interface OabStep {
  lawyers: readonly LegalRecordDialogOabLawyer[]
  oab?: LegalRecordDialogOabResult
}

const oabStepOf = (state: LegalRecordDialogOabStateControl): OabStep => {
  switch (state) {
    case 'idle':
      return {
        lawyers: legalRecordDialogLawyers,
        oab: { ...legalRecordDialogOabEmpty, status: 'idle' },
      }
    case 'loading':
      return {
        lawyers: legalRecordDialogLawyers,
        oab: legalRecordDialogOabLoading,
      }
    case 'error':
      return {
        lawyers: legalRecordDialogLawyers,
        oab: legalRecordDialogOabError,
      }
    case 'empty':
      return {
        lawyers: legalRecordDialogLawyers,
        oab: legalRecordDialogOabEmpty,
      }
    case 'no-lawyers':
      return { lawyers: [] }
    case 'ready':
      return {
        lawyers: legalRecordDialogLawyers,
        oab: legalRecordDialogOabReady,
      }
  }
}

const labelsOf = ({
  continueLabel,
  editing,
  kind,
  submitLabel,
  title,
}: Partial<
  Pick<
    LegalRecordDialogControls,
    'continueLabel' | 'editing' | 'kind' | 'submitLabel' | 'title'
  >
>): Partial<LegalRecordDialogLabels> | undefined => {
  if (!(continueLabel || submitLabel || title)) return undefined
  const base = defaultLegalRecordDialogLabels
  const formIds: readonly LegalRecordDialogFormId[] =
    kind === 'matter' ? ['matter'] : ['origin', 'lawsuit', 'number']
  const titleKey = editing ? 'editTitle' : 'createTitle'
  const submitKey = editing ? 'submitEdit' : 'submit'
  const forms = { ...base.forms }
  for (const id of formIds) {
    forms[id] = {
      ...base.forms[id],
      ...(title ? { [titleKey]: title } : {}),
      ...(submitLabel && id !== 'origin' ? { [submitKey]: submitLabel } : {}),
    }
  }
  return {
    forms,
    origin: { ...base.origin, continue: continueLabel || base.origin.continue },
  }
}

export const ComposedLegalRecordDialog = ({
  continueLabel,
  editing = false,
  initialValues,
  kind = 'lawsuit',
  lookup,
  onBack,
  onImport,
  onOpenHeld,
  onSave,
  onSearch,
  open: openProp = true,
  partial,
  source = 'origin',
  state,
  submitLabel,
  title,
}: Readonly<ComposedLegalRecordDialogProps>) => {
  const [open, setOpen] = useState(openProp)
  const labels = useMemo(
    () => labelsOf({ continueLabel, editing, kind, submitLabel, title }),
    [continueLabel, editing, kind, submitLabel, title],
  )
  const step = state ? oabStepOf(state) : { lawyers: legalRecordDialogLawyers }
  const oab =
    step.oab && partial !== undefined ? { ...step.oab, partial } : step.oab

  return (
    <div className="flex min-h-80 items-center justify-center">
      <Button onClick={() => setOpen(true)} variant="outline">
        Abrir
      </Button>
      <LegalRecordDialog
        actions={legalRecordDialogActions}
        subjects={legalRecordDialogSubjects}
        clients={legalRecordDialogClients}
        contracts={legalRecordDialogContracts}
        context="matters"
        currentUserId="admin"
        divisions={legalRecordDialogDivisions}
        heldNumbers={[legalRecordDialogHeldNumber]}
        initialValues={initialValues}
        kind={kind}
        labels={labels}
        lawyers={step.lawyers}
        lookup={lookup}
        matterPhases={legalRecordDialogMatterPhases}
        oab={oab}
        onBack={onBack}
        onImport={onImport}
        onOpenChange={setOpen}
        onOpenHeld={onOpenHeld}
        onSave={onSave ?? (() => undefined)}
        onSearch={onSearch}
        open={open}
        owners={legalRecordDialogOwners}
        phases={legalRecordDialogPhases}
        source={source}
        values={editing ? legalRecordDialogEditValues : undefined}
        venues={legalRecordDialogVenues}
      />
    </div>
  )
}
