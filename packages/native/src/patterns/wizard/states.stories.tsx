import type { Meta, StoryObj } from '@storybook/react-native'
import { Wizard } from './wizard'
import { SongWizard, wizardArgs } from './wizard-fixtures'

const meta = {
  title: 'Patterns/Wizard/States',
  component: Wizard,
  args: wizardArgs,
  render: (args) => <SongWizard {...args} />,
} satisfies Meta<typeof Wizard>

export default meta

type Story = StoryObj<typeof meta>

/** The person is in the middle and can go both ways. */
export const MiddleStep: Story = { args: { value: 'lyrics' } }

/** The last step; its own button takes the place of the next one. */
export const LastStep: Story = { args: { value: 'review' } }
