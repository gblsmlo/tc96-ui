import { IconFrame } from '@tc96/primitives/icon-frame'
import preview from '../../../.storybook/preview'
import { IconFrameVariantRow, iconFrameArgs } from './icon-frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/IconFrame/Variants',
  component: IconFrame,
  tags: ['!autodocs'],
  args: iconFrameArgs,
  argTypes: { children: { control: false } },
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <IconFrameVariantRow {...args} />,
})

/** When the icon sits on a surface that already frames it. */
export const Plain = meta.story({ args: { variant: 'plain' } })

/** For a square thing, such as an app or a file. */
export const Rounded = meta.story({ args: { shape: 'rounded' } })

/** When the thing has no brand or status color of its own. */
export const WithoutColor = meta.story({ args: { color: undefined } })
