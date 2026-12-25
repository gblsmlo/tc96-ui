import type { Meta, StoryObj } from '@storybook/react-vite'
import { Onboarding1 as Onboarding1Block } from '@tc96/blocks/application/onboarding/onboarding-1'
import { fn } from 'storybook/test'
import { onboarding1PtBr } from '../../../vocabulary/pt-br/blocks/application/onboarding/onboarding-1.ts'
import { simpleSteps } from './fixtures/onboarding-demo.tsx'

const meta = {
  component: Onboarding1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Onboarding',
} satisfies Meta<typeof Onboarding1Block>

export default meta

export const Onboarding1: StoryObj<typeof Onboarding1Block> = {
  args: {
    ...onboarding1PtBr,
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
