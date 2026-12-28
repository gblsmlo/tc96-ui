import type { Meta, StoryObj } from '@storybook/react-native'
import { AlertDialog } from './alert-dialog'
import { RemoveSongDialog } from './alert-dialog-fixtures'

const meta = {
  title: 'Primitives/AlertDialog',
  component: AlertDialog,
  render: (args) => <RemoveSongDialog {...args} />,
} satisfies Meta<typeof AlertDialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
