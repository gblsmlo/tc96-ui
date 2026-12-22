import { IconFrame } from '@tc96/primitives/icon-frame'
import preview from '../../../.storybook/preview'
import { iconFrameArgs } from './icon-frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/IconFrame',
  component: IconFrame,
  tags: ['autodocs'],
  args: iconFrameArgs,
  argTypes: { children: { control: false } },
})

export const Default = meta.story()
