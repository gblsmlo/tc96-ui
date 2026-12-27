import type { Meta, StoryObj } from '@storybook/react-native'
import { Alert } from './alert'
import { AlertVariantColumn, SampleAlert } from './alert-fixtures'

const meta = {
  title: 'Primitives/Alert/Variants',
  component: Alert,
  render: (args) => <SampleAlert {...args} />,
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = { render: () => <AlertVariantColumn /> }

/** Something failed and the person has to act. */
export const Error: Story = { args: { variant: 'error' } }

/** Context that helps, with nothing to fix. */
export const Info: Story = { args: { variant: 'info' } }

/** The work the person asked for is done. */
export const Success: Story = { args: { variant: 'success' } }

/** Something will fail if the person does not act. */
export const Warning: Story = { args: { variant: 'warning' } }
