import {
  FlowCanvas,
  FlowCanvasControls,
  FlowCanvasMinimap,
  FlowShortcutsPopover,
} from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  CanvasFrame,
  ComposedFlowCanvas,
  flowCanvasArgs,
  flowCanvasArgTypes,
  type FlowCanvasStoryArgs,
  fullScreen,
} from './canvas-fixtures'

const meta = preview.type<{ args: FlowCanvasStoryArgs }>().meta({
  args: flowCanvasArgs,
  argTypes: flowCanvasArgTypes,
  component: metaComponent<FlowCanvasStoryArgs>(FlowCanvas),
  decorators: [CanvasFrame],
  parameters: fullScreen,
  render: (args) => <ComposedFlowCanvas {...args} />,
  subcomponents: {
    FlowCanvasControls,
    FlowCanvasMinimap,
    FlowShortcutsPopover,
  },
  tags: ['autodocs'],
  title: 'Patterns/Flow/Canvas',
})

export const Default = meta.story()
