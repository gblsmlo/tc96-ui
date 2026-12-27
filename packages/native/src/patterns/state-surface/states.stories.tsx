import type { Meta, StoryObj } from '@storybook/react-native'
import { Button } from '../../components/button'
import { StateSurface } from './state-surface'
import { stateSurfaceArgs } from './state-surface-fixtures'

const meta = {
  title: 'Patterns/StateSurface/States',
  component: StateSurface,
  args: stateSurfaceArgs,
} satisfies Meta<typeof StateSurface>

export default meta

type Story = StoryObj<typeof meta>

/** A search or a filter left nothing; the person clears it. */
export const NoResult: Story = {
  args: {
    actions: null,
    description: 'Try another word.',
    kind: 'no-result',
    title: 'No task found',
  },
}

/** The data did not load; the person tries again. */
export const ErrorKind: Story = {
  args: {
    actions: <Button variant="outline">Try again</Button>,
    description: 'Check your connection.',
    kind: 'error',
    title: 'The tasks did not load',
  },
}

/** The person may not see this data. */
export const Permission: Story = {
  args: {
    actions: null,
    description: 'Ask an owner for access.',
    kind: 'permission',
    title: 'You cannot see these tasks',
  },
}

/** The record is gone or never existed. */
export const NotFound: Story = {
  args: {
    actions: null,
    description: 'It may have been deleted.',
    kind: 'not-found',
    title: 'Task not found',
  },
}
