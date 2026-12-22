import { Separator } from '@tc96/primitives/separator'
import preview from '../../../.storybook/preview'
import { SeparatorBetween } from './separator-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Separator',
  component: Separator,
  tags: ['autodocs'],
  render: (args) => <SeparatorBetween {...args} />,
})

export const Default = meta.story()
