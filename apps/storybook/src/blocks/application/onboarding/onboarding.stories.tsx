import type { Meta, StoryObj } from '@storybook/react-vite'
import { Onboarding1 as Onboarding1Block } from '@tc96/blocks/application/onboarding/onboarding-1'
import { fn } from 'storybook/test'
import { simpleSteps } from './fixtures/onboarding-demo.tsx'
import { Onboarding2 as Onboarding2Block } from '@tc96/blocks/application/onboarding/onboarding-2'
import { Onboarding3 as Onboarding3Block } from '@tc96/blocks/application/onboarding/onboarding-3'

const meta = {
  component: Onboarding1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    Onboarding2: Onboarding2Block,
    Onboarding3: Onboarding3Block,
  },
  title: 'Blocks/Application/Onboarding',
} satisfies Meta<typeof Onboarding1Block>

export default meta

export const Onboarding1: StoryObj<typeof Onboarding1Block> = {
  args: {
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

export const Onboarding2: StoryObj<typeof Onboarding2Block> = {
  args: {
    onComplete: fn(),
    onContinue: fn(),
    onFinish: fn(),
    onSkip: fn(),
    onStepChange: fn(),
    step: 'profile',
    steps: simpleSteps,
  },
  name: 'Onboarding2',
  render: (args) => <Onboarding2Block {...args} />,
}

export const Onboarding3: StoryObj<typeof Onboarding3Block> = {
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
  name: 'Onboarding3',
  render: (args) => <Onboarding3Block {...args} />,
}
