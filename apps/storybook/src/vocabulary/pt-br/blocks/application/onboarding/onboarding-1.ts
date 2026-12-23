import { onboardingLabels } from './shared.ts'
import type { Onboarding1Labels } from '@tc96/blocks/application/onboarding/onboarding-1/types'

const labels: Onboarding1Labels = {
  ...onboardingLabels,
  label: 'Configuração inicial',
  steps: 'Etapas da configuração',
}

export const onboarding1PtBr = { labels }
