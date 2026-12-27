import type { Decorator, StoryContext } from '@storybook/react-vite'
import { ToastProvider } from '@tc96/primitives/toast'
import { waitFor } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  SingleShellCanvas,
  singleShellParameters,
} from '../../page/single-shell/single-shell-fixtures.tsx'
import { recordActivityHandlers } from './activity-api.ts'
import { ConversationPage } from './conversation.tsx'

const WithToasts: Decorator = (Story) => (
  <ToastProvider>
    <Story />
  </ToastProvider>
)

const meta = preview.type<{ args: { failWrites: boolean } }>().meta({
  // axe runs after this hook: without the wait it reads the skeleton, not the activity.
  afterEach: ({ canvasElement }: Pick<StoryContext, 'canvasElement'>) =>
    waitFor(
      () => {
        if (canvasElement.querySelector('[aria-busy="true"]'))
          throw new Error('The activity is still loading')
      },
      { timeout: 5000 },
    ),
  argTypes: {
    failWrites: {
      control: 'boolean',
      description: 'Every write fails, to see the screen go back.',
    },
  },
  args: { failWrites: false },
  beforeEach: ({ msw }: Pick<StoryContext, 'msw'>) => {
    msw.use(...recordActivityHandlers('conversation'))
  },
  decorators: [WithToasts, SingleShellCanvas],
  parameters: {
    ...singleShellParameters,
    controls: { include: ['failWrites'] },
  },
  tags: ['!autodocs', 'msw'],
  title: 'Patterns/Activity/Conversation',
})

/** For records where people talk: comments lead in the order they were written, updates of the system fold, and the field sits where the new comment lands. */
export const Default = meta.story({
  render: (args) => <ConversationPage {...args} record="conversation" />,
})
