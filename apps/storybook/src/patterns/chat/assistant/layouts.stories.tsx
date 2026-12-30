import { AssistantPanel } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  AssistantCanvas,
  assistantControls,
  assistantSuggestions,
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
  title: 'Patterns/Chat/Assistant/Layouts',
})

/** For an assistant over the corner of the page, which keeps its content in view. */
export const Floating = meta.story({ args: { placement: 'floating' } })

/** For a floating assistant with a long conversation to read. */
export const FloatingExpanded = meta.story({
  args: { expanded: true, placement: 'floating' },
})
