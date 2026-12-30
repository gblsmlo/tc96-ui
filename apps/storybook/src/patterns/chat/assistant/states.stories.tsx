import { AssistantPanel } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  AssistantCanvas,
  assistantControls,
  assistantSuggestions,
  failedMessages,
  messages,
} from './assistant-fixtures'
import { assistantLabels } from './fixtures/assistant-texts.ts'

const meta = preview.meta({
  args: {
    description: 'Li o fluxo, a última execução e o que você anexar.',
    disclaimer: 'As respostas podem estar erradas. Confira antes de publicar.',
    expanded: false,
    greeting: 'Oi, Gabriel',
    labels: assistantLabels,
    messages,
    onAttach: fn(),
    onEnd: fn(),
    onExpandedChange: fn(),
    onHistory: fn(),
    onNewChat: fn(),
    onRetry: fn(),
    onSend: fn(),
    onSuggestion: fn(),
    placeholder: 'Pergunte sobre este fluxo…',
    suggestions: assistantSuggestions,
  },
  component: AssistantPanel,
  decorators: [AssistantCanvas],
  parameters: { controls: assistantControls, layout: 'padded' },
  render: function Render({ onExpandedChange, ...args }) {
    const [expanded, setExpanded] = useState(args.expanded)
    return (
      <AssistantPanel
        {...args}
        expanded={expanded}
        onExpandedChange={(next) => {
          setExpanded(next)
          onExpandedChange?.(next)
        }}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Assistant/States',
})

/** No conversation yet; it greets and suggests what to ask. */
export const Empty = meta.story({ args: { messages: [] } })

/** The last question got no answer and can be asked again. */
export const Failed = meta.story({ args: { messages: failedMessages } })
