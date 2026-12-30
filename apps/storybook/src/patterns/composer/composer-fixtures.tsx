import type { Decorator } from '@storybook/react-vite'
import type {
  ComposerProps,
  ComposerTrigger,
  ComposerValue,
} from '@tc96/patterns'

const people: ComposerTrigger = {
  character: '@',
  items: [
    { id: 'sam', kind: 'person', label: 'Sam Rivera' },
    { id: 'jordan', kind: 'person', label: 'Jordan Lee' },
    { id: 'design', kind: 'team', label: 'Design team' },
  ],
}

const actions: ComposerTrigger = {
  character: '/',
  items: [
    { id: 'summarize', label: 'Summarize', type: 'action' },
    { id: 'translate', label: 'Translate', type: 'action' },
  ],
}

export const loadingPeople: ComposerTrigger = {
  character: '@',
  filter: null,
  items: [],
  status: 'loading',
}

export const sampleTriggers: readonly ComposerTrigger[] = [people, actions]

export const textDraft = (text: string): ComposerValue => [
  { text, type: 'text' },
]

export const mentionDraft: ComposerValue = [
  { text: 'Ping ', type: 'text' },
  {
    id: 'sam',
    kind: 'person',
    label: 'Sam Rivera',
    trigger: '@',
    type: 'mention',
  },
]

export const longDraft = Array.from(
  { length: 12 },
  (_, index) => `Line ${index + 1} of a draft that outgrows the input.`,
).join('\n')

export const composerControls = {
  include: [
    'layout',
    'disabled',
    'readOnly',
    'submitDisabled',
    'allowEmpty',
  ] satisfies (keyof ComposerProps)[],
}

export const ComposerCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

export const SuggestionsCanvas: Decorator = (Story) => (
  <div className="pt-48">
    <Story />
  </div>
)
