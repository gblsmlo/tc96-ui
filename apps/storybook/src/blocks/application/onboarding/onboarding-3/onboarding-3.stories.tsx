import type { Meta, StoryObj } from '@storybook/react-vite'
import { Onboarding3 } from '@tc96/ui/blocks/application/onboarding/onboarding-3'
import { fn } from 'storybook/test'
import { simpleSteps } from '../fixtures/onboarding-demo.tsx'

const meta = {
  args: {
    onComplete: fn(),
    onContinue: fn(),
    onFinish: fn(),
    onSkip: fn(),
    onStepChange: fn(),
    onOpenChange: fn(),
    open: true,
    step: 'profile',
    steps: simpleSteps,
  },
  component: Onboarding3,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Onboarding/Onboarding3',
} satisfies Meta<typeof Onboarding3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Onboarding3' }
