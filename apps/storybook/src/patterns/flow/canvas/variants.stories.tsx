import { FlowCanvas } from '@tc96/patterns'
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
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Canvas/Variants',
})

/** For the step the user is working on, with its actions beside it. */
export const StepSelected = meta.story({ args: { stepSelected: true } })
