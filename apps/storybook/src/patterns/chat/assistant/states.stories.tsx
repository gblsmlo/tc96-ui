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
  title: 'Patterns/Chat/Assistant/States',
})

/** No conversation yet; it greets and suggests what to ask. */
export const Empty = meta.story({ args: { messages: 'empty' } })

/** The last question got no answer and can be asked again. */
export const Failed = meta.story({ args: { messages: 'failed' } })
