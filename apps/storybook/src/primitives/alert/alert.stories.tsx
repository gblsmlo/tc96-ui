import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from '@tc96/primitives/alert'
import preview from '../../../.storybook/preview'
import { AlertCanvas, alertArgs } from './alert-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Alert',
  component: Alert,
  subcomponents: { AlertAction, AlertDescription, AlertTitle },
  tags: ['autodocs'],
  decorators: [AlertCanvas],
  args: { ...alertArgs },
  argTypes: { children: { control: false } },
})

export const Default = meta.story()
