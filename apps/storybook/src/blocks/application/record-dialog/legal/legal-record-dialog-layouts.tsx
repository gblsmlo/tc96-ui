import {
  LegalRecordDialog,
  type LegalRecordDialogLookup,
  type LegalRecordDialogOabLawyer,
  type LegalRecordDialogOabResult,
  type LegalRecordDialogProps,
} from '@tc96/ui/blocks/application/record-dialog/legal'
import { Button } from '@tc96/ui/button'
import { useState } from 'react'
import {
  legalRecordDialogActions,
  legalRecordDialogClients,
  legalRecordDialogContracts,
  legalRecordDialogDivisions,
  legalRecordDialogEditValues,
  legalRecordDialogHeldNumber,
  legalRecordDialogLawyers,
  legalRecordDialogMatterPhases,
  legalRecordDialogOwners,
  legalRecordDialogPhases,
  legalRecordDialogSubjects,
  legalRecordDialogVenues,
} from '../fixtures/legal-record-dialog.ts'
import type { LegalRecordDialogControls } from './legal-record-dialog-controls.ts'

interface ComposedLegalRecordDialogProps
  extends Partial<LegalRecordDialogControls>,
    Partial<
      Pick<
        LegalRecordDialogProps,
        'onImport' | 'onOpenHeld' | 'onSave' | 'onSearch'
      >
    > {
  lawyers?: readonly LegalRecordDialogOabLawyer[]
  lookup?: LegalRecordDialogLookup
  oab?: LegalRecordDialogOabResult
  open?: boolean
}

export const ComposedLegalRecordDialog = ({
  editing = false,
  kind = 'lawsuit',
  lawyers = legalRecordDialogLawyers,
  lookup,
  oab,
  onImport,
  onOpenHeld,
  onSave,
  onSearch,
  open: openProp = true,
  source = 'origin',
}: Readonly<ComposedLegalRecordDialogProps>) => {
  const [open, setOpen] = useState(openProp)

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
        kind={kind}
        lawyers={lawyers}
        lookup={lookup}
        matterPhases={legalRecordDialogMatterPhases}
        oab={oab}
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
