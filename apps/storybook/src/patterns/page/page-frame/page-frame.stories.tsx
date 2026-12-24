import { PageFrame } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import {
  PageFrameCanvas,
  pageFrameArgs,
  pageFrameArgTypes,
  pageFrameParameters,
} from './page-frame-fixtures.tsx'

const meta = preview.meta({
  args: pageFrameArgs,
  argTypes: pageFrameArgTypes,
  component: PageFrame,
  decorators: [PageFrameCanvas],
  parameters: pageFrameParameters,
  tags: ['autodocs'],
  title: 'Patterns/Page/PageFrame',
})

export const Default = meta.story()
