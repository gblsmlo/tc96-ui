import { Toggle } from '@tc96/primitives/toggle'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { toggleArgs } from './toggle-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toggle/Variants',
  component: Toggle,
  tags: ['!autodocs'],
  args: { ...toggleArgs, onPressedChange: fn() },
})

/** For a toggle that stands alone and needs an edge to read as a control. */
export const Outline = meta.story({ args: { variant: 'outline' } })
