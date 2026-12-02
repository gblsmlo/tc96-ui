import type { Meta, StoryObj } from '@storybook/react-vite'
import { Onboarding2 } from '@tc96/ui/blocks/application/onboarding/onboarding-2'
import { fn } from 'storybook/test'
import { simpleSteps } from '../fixtures/onboarding-demo.tsx'

const meta = {
  args: {
    onComplete: fn(),
    onContinue: fn(),
    onFinish: fn(),
    onSkip: fn(),
    onStepChange: fn(),
    step: 'profile',
    steps: simpleSteps,
  },
  component: Onboarding2,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Onboarding/Onboarding2',
} satisfies Meta<typeof Onboarding2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Onboarding2' }
