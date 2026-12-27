import type { Meta, StoryObj } from '@storybook/react-native'
import { AlertDialog } from './alert-dialog'
import { RemoveSongDialog } from './alert-dialog-fixtures'

const meta = {
  title: 'Primitives/AlertDialog/Layouts',
  component: AlertDialog,
} satisfies Meta<typeof AlertDialog>

export default meta

type Story = StoryObj<typeof meta>

/** When the title alone says what happens. */
export const WithoutDescription: Story = {
  render: (args) => <RemoveSongDialog {...args} description={false} />,
}

/** When the only answer is to acknowledge, with no way back. */
export const WithoutCancel: Story = {
  render: (args) => <RemoveSongDialog {...args} cancel={false} />,
}
