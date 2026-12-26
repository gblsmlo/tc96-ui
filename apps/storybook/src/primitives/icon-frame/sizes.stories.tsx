import { IconFrame } from '@tc96/primitives/icon-frame'
import preview from '../../../.storybook/preview'
import { IconFrameSizeRow, iconFrameArgs } from './icon-frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/IconFrame/Sizes',
  component: IconFrame,
  tags: ['!autodocs'],
  args: iconFrameArgs,
  argTypes: { children: { control: false } },
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <IconFrameSizeRow {...args} />,
})

export const ExtraSmall = meta.story({ args: { size: 'xs' } })

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })

export const ExtraLarge = meta.story({ args: { size: 'xl' } })
