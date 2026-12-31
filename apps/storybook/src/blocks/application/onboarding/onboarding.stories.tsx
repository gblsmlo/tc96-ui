import type { Meta, StoryObj } from '@storybook/react-vite'
import { Onboarding1 as Onboarding1Block } from '@tc96/blocks/application/onboarding/onboarding-1'
import { fn } from 'storybook/test'
import { simpleSteps } from './fixtures/onboarding-demo.tsx'
import { onboarding1Labels } from '@tc96/locales/pt-BR/blocks/application/onboarding'

const meta = {
  component: Onboarding1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Onboarding',
} satisfies Meta<typeof Onboarding1Block>

export default meta

export const Onboarding1: StoryObj<typeof Onboarding1Block> = {
  args: {
    labels: onboarding1Labels,
    onComplete: fn(),
    onContinue: fn(),
    onFinish: fn(),
    onSkip: fn(),
    onStepChange: fn(),
    step: 'profile',
    steps: simpleSteps,
  },
  name: 'Onboarding1',
}
