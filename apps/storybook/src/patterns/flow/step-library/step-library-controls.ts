import { defaultFlowStepLibraryLabels } from '@tc96/ui/patterns'
import type { StepLibraryRunName } from './step-library-variants.ts'

export interface StepLibraryControls {
  collapsed: boolean
  disabled: boolean
  empty: boolean
  hint: string
  loading: boolean
  run: StepLibraryRunName
  runCard: boolean
  title: string
}

export const stepLibraryControlArgs: StepLibraryControls = {
  collapsed: false,
  disabled: false,
  empty: false,
  hint: defaultFlowStepLibraryLabels.hint,
  loading: false,
  run: 'failed',
  runCard: true,
  title: defaultFlowStepLibraryLabels.title,
}
