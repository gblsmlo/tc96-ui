import { Toggle } from '@tc96/primitives/toggle'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { toggleArgs } from './toggle-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  args: { ...toggleArgs, onPressedChange: fn() },
})

export const Default = meta.story()
