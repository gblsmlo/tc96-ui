import type { Meta, StoryObj } from '@storybook/react-native'
import { Steps } from './checklist-fixtures'

const meta = {
  title: 'Patterns/Checklist/Variants',
  component: Steps,
} satisfies Meta<typeof Steps>

export default meta

type Story = StoryObj<typeof meta>

/** When the parent already draws a frame, such as a `Card`. */
export const Plain: Story = { args: { variant: 'plain' } }
