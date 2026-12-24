import { FlowInspector } from '@tc96/patterns'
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
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Inspector/Compositions',
})

/** For how the last run of the step went, in numbers. */
export const RunStatus = meta.story({ args: { tab: 'status' } })

/** For what each step wrote during a run, in order. */
export const RunLogs = meta.story({ args: { tab: 'logs' } })
