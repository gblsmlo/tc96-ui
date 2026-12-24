import {
  AssistantComposer,
  AssistantPanel,
  AssistantSuggestions,
} from '@tc96/patterns'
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
  parameters: {
    docs: { story: { height: '720px', inline: false } },
    layout: 'padded',
  },
  render: (args) => <ComposedAssistant {...args} />,
  subcomponents: {
    AssistantComposer,
    AssistantSuggestions,
  },
  tags: ['autodocs'],
  title: 'Patterns/Chat/Assistant',
})

export const Default = meta.story()
