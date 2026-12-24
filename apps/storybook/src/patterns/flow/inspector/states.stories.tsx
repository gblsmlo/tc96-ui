import { FlowInspector } from '@tc96/patterns'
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
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Inspector/States',
})

/** For a step that never ran, with nothing to show in the other tabs. */
export const DisabledTabs = meta.story({ args: { tabsDisabled: true } })

/** The sheet is closed and a button opens it again. */
export const Closed = meta.story({ args: { open: false } })
