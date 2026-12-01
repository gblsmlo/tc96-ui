import type { ArgTypes } from '@storybook/react-vite'
import type {
  LegalRecordDialogKind,
  LegalRecordDialogSource,
} from '@tc96/ui/blocks/application/record-dialog/legal'

export const legalRecordDialogOabStates = [
  'idle',
  'loading',
  'error',
  'ready',
  'empty',
  'no-lawyers',
] as const

export type LegalRecordDialogOabStateControl =
  (typeof legalRecordDialogOabStates)[number]

export interface LegalRecordDialogControls {
  continueLabel: string
  editing: boolean
  kind: LegalRecordDialogKind
  partial: boolean
  source: LegalRecordDialogSource
  state: LegalRecordDialogOabStateControl
  submitLabel: string
  title: string
}

export const legalRecordDialogControlArgs: LegalRecordDialogControls = {
  continueLabel: '',
  editing: false,
  kind: 'lawsuit',
  partial: false,
  source: 'origin',
  state: 'ready',
  submitLabel: '',
  title: '',
}

export const legalRecordDialogControlArgTypes: Partial<
  ArgTypes<LegalRecordDialogControls>
> = {
  continueLabel: {
    control: 'text',
    description:
      'Label of the origin step action, through `labels`; empty keeps the default.',
  },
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
  partial: {
    control: 'boolean',
    description:
      'The `partial` flag of the OAB result, which shows the partial notice.',
  },
  source: {
    control: 'inline-radio',
    description:
      'Sets the first screen of a lawsuit: the origin step, filled in by hand, found by OAB or found by number.',
    options: ['origin', 'manual', 'oab', 'number'],
  },
  state: {
    control: 'select',
    description:
      'State of the OAB step: the `oab` result status, an empty result or no `lawyers`.',
    options: legalRecordDialogOabStates,
  },
  submitLabel: {
    control: 'text',
    description:
      'Label of the form primary action, through `labels`; empty keeps the default.',
  },
  title: {
    control: 'text',
    description:
      'Text of the dialog title, through `labels`; empty keeps the default.',
  },
}
