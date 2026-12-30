import { AssistantPanel } from '@tc96/patterns'
import { expect, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { AssistantCanvas } from './assistant-fixtures'
import {
  assistantArgs,
  type AssistantStoryArgs,
  ComposedAssistant,
} from './assistant-harness'

const meta = preview.type<{ args: AssistantStoryArgs }>().meta({
  args: assistantArgs,
  component: metaComponent<AssistantStoryArgs>(AssistantPanel),
  decorators: [AssistantCanvas],
  parameters: { layout: 'padded' },
  render: (args) => <ComposedAssistant {...args} />,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Chat/Assistant/Measures',
})

export const FloatsSixteenPixelsFromTheCorner = meta.story({
  args: { expanded: true, placement: 'floating' },
  play: async ({ canvasElement }) => {
    const panel = within(canvasElement).getByRole('region', {
      name: 'Assistente',
    })
    const frame = (panel.parentElement as HTMLElement).getBoundingClientRect()
    const box = panel.getBoundingClientRect()

    await expect(frame.right - box.right).toBe(16)
    await expect(frame.bottom - box.bottom).toBe(16)
  },
})
