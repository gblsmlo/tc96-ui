import { Separator } from '@tc96/primitives/separator'
import preview from '../../../.storybook/preview'
import { SeparatorBetween } from './separator-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Separator/Variants',
  component: Separator,
  tags: ['!autodocs'],
  render: (args) => <SeparatorBetween {...args} />,
})

/** When the line has to match the border of the form controls around it. */
export const InputColor = meta.story({ args: { className: 'bg-input' } })
