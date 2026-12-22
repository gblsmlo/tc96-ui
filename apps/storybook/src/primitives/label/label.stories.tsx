import { Label } from '@tc96/primitives/label'
import preview from '../../../.storybook/preview'
import { LabelCanvas, LabeledInput, labelArgs } from './label-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Label',
  component: Label,
  tags: ['autodocs'],
  decorators: [LabelCanvas],
  args: labelArgs,
  render: (args) => <LabeledInput {...args} />,
})

export const Default = meta.story()
