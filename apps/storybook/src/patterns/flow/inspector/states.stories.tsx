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
  title: 'Patterns/Flow/Inspector/States',
})

/** For a step that never ran, with nothing to show in the other tabs. */
export const DisabledTabs = meta.story({ args: { tabsDisabled: true } })

/** The panel is out of the way; the canvas takes its width. */
export const Closed = meta.story({ args: { open: false } })
