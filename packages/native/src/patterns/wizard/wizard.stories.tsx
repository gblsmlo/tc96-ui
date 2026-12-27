import type { Meta, StoryObj } from '@storybook/react-native'
import { Wizard } from './wizard'
import { SongWizard, wizardArgs } from './wizard-fixtures'

const meta = {
  title: 'Patterns/Wizard',
  component: Wizard,
  args: wizardArgs,
  render: (args) => <SongWizard {...args} />,
} satisfies Meta<typeof Wizard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
