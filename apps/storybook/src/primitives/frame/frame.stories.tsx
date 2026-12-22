import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@tc96/primitives/frame'
import preview from '../../../.storybook/preview'
import { FrameCanvas, frameArgs } from './frame-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Frame',
  component: Frame,
  subcomponents: {
    FrameDescription,
    FrameFooter,
    FrameHeader,
    FramePanel,
    FrameTitle,
  },
  tags: ['autodocs'],
  decorators: [FrameCanvas],
  args: frameArgs,
  argTypes: { children: { control: false } },
})

export const Default = meta.story()
