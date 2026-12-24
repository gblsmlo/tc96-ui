import { AssistantPanel } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  AssistantCanvas,
  assistantArgs,
  assistantArgTypes,
  type AssistantStoryArgs,
  ComposedAssistant,
} from './assistant-fixtures'

const meta = preview.type<{ args: AssistantStoryArgs }>().meta({
  args: assistantArgs,
  argTypes: assistantArgTypes,
  component: metaComponent<AssistantStoryArgs>(AssistantPanel),
  decorators: [AssistantCanvas],
  parameters: { layout: 'padded' },
  render: (args) => <ComposedAssistant {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Assistant/Layouts',
})

/** For an assistant over the corner of the page, which keeps its content in view. */
export const Floating = meta.story({ args: { placement: 'floating' } })

/** For a floating assistant with a long conversation to read. */
export const FloatingExpanded = meta.story({
  args: { expanded: true, placement: 'floating' },
})
