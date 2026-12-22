import { Combobox } from '@tc96/primitives/combobox'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComboboxCanvas,
  type ComboboxStoryArgs,
  ComposedCombobox,
  comboboxArgs,
} from './combobox-fixtures.tsx'

const meta = preview.type<{ args: ComboboxStoryArgs }>().meta({
  title: 'Primitives/Combobox/Sizes',
  component: Combobox,
  tags: ['!autodocs'],
  decorators: [ComboboxCanvas],
  args: { ...comboboxArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedCombobox {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
