import {
  FlowInspector,
  FlowInspectorDetails,
  FlowInspectorLogs,
  FlowInspectorStatus,
} from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ComposedInspector,
  desktop,
  flowInspectorArgs,
  flowInspectorArgTypes,
  type FlowInspectorStoryArgs,
  InspectorFrame,
} from './inspector-fixtures'

const meta = preview.type<{ args: FlowInspectorStoryArgs }>().meta({
  args: flowInspectorArgs,
  argTypes: flowInspectorArgTypes,
  component: metaComponent<FlowInspectorStoryArgs>(FlowInspector),
  decorators: [InspectorFrame],
  globals: desktop,
  parameters: { layout: 'padded' },
  render: (args) => <ComposedInspector {...args} />,
  subcomponents: {
    FlowInspectorDetails,
    FlowInspectorLogs,
    FlowInspectorStatus,
  },
  tags: ['autodocs'],
  title: 'Patterns/Flow/Inspector',
})

export const Default = meta.story()
