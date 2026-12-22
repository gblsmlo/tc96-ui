import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import preview from '../../../.storybook/preview'
import { kbdArgs } from './kbd-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Kbd',
  component: Kbd,
  subcomponents: { KbdGroup },
  tags: ['autodocs'],
  args: kbdArgs,
})

export const Default = meta.story()
