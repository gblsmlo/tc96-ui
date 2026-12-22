import { Separator } from '@tc96/primitives/separator'
import preview from '../../../.storybook/preview'
import { SeparatorBetween } from './separator-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Separator/Sizes',
  component: Separator,
  tags: ['!autodocs'],
  args: { orientation: 'vertical' },
  render: (args) => <SeparatorBetween {...args} />,
})

export const Size16 = meta.story({ args: { className: 'h-4' } })
