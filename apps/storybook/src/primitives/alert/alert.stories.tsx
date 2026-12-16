import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from '@tc96/primitives/alert'
import { AlertCanvas, alertArgs } from './alert-fixtures.tsx'

const meta = {
  title: 'Primitives/Alert',
  component: Alert,
  subcomponents: { AlertAction, AlertDescription, AlertTitle },
  tags: ['autodocs'],
  args: { ...alertArgs },
  argTypes: { children: { control: false } },
  decorators: [AlertCanvas],
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
