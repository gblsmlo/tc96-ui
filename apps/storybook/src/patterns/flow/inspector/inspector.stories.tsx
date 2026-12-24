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
  flowInspectorArgs,
  flowInspectorArgTypes,
  type FlowInspectorStoryArgs,
} from './inspector-fixtures'

const meta = preview.type<{ args: FlowInspectorStoryArgs }>().meta({
  args: flowInspectorArgs,
  argTypes: flowInspectorArgTypes,
  component: metaComponent<FlowInspectorStoryArgs>(FlowInspector),
  parameters: { docs: { story: { height: '640px', inline: false } } },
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
