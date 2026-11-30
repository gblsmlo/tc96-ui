import type { ArgTypes } from '@storybook/react-vite'
import type {
  LegalRecordDialogKind,
  LegalRecordDialogSource,
} from '@tc96/ui/blocks/application/record-dialog/legal'

export interface LegalRecordDialogControls {
  editing: boolean
  kind: LegalRecordDialogKind
  source: LegalRecordDialogSource
}

export const legalRecordDialogControlArgs: LegalRecordDialogControls = {
  editing: false,
  kind: 'lawsuit',
  source: 'origin',
}

export const legalRecordDialogControlArgTypes: Partial<
  ArgTypes<LegalRecordDialogControls>
> = {
  editing: {
    control: 'boolean',
    description:
      'Passes `values`, which turns the create dialog into the edit dialog.',
  },
  kind: {
    control: 'inline-radio',
    description: 'Sets `kind`: a lawsuit (Processo) or a matter (Caso).',
    options: ['lawsuit', 'matter'],
  },
  source: {
    control: 'inline-radio',
    description:
      'Sets the first screen of a lawsuit: the origin step, filled in by hand, found by OAB or found by number.',
    options: ['origin', 'manual', 'oab', 'number'],
  },
}
