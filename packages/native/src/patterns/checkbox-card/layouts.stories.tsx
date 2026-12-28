import type { Meta, StoryObj } from '@storybook/react-native'
import { CheckboxCard } from './checkbox-card'
import { checkboxCardArgs } from './checkbox-card-fixtures'

const meta = {
  title: 'Patterns/CheckboxCard/Layouts',
  component: CheckboxCard,
  args: checkboxCardArgs,
} satisfies Meta<typeof CheckboxCard>

export default meta

type Story = StoryObj<typeof meta>

/** When the title says everything. */
export const WithoutDescription: Story = { args: { description: undefined } }
