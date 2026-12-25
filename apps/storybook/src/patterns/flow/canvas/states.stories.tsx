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
  title: 'Patterns/Flow/Canvas/States',
})

/** The flow is on its way; no step can be moved yet. */
export const Loading = meta.story({ args: { loading: true } })

/** The flow has no step; the message says how to add the first. */
export const Empty = meta.story({ args: { empty: true } })
