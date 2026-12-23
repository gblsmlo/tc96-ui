import { onboardingLabels } from './shared.ts'
import type { Onboarding3Labels } from '@tc96/blocks/application/onboarding/onboarding-3/types'

const labels: Onboarding3Labels = {
  ...onboardingLabels,
  close: 'Fechar',
  steps: 'Etapas da configuração',
}

export const onboarding3PtBr = { labels }
