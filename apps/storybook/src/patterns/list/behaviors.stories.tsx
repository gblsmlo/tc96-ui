import { List } from '@tc96/patterns'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { ListCanvas } from './list-fixtures.tsx'
import { ChannelRows } from './list-harness.tsx'

interface BehaviorsArgs {
  onValueChange: (value: string[]) => void
}

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: { onValueChange: fn() },
  component: metaComponent<BehaviorsArgs>(List),
  decorators: [ListCanvas],
  render: ({ onValueChange }) => <ChannelRows onValueChange={onValueChange} />,
  tags: ['!autodocs'],
  title: 'Patterns/List/Behaviors',
})

export const ClickOnTheTextTogglesTheRow = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const push = canvas.getByRole('checkbox', { name: /^Push/ })
    const description = canvas.getByText('A notification on the mobile app')

    await userEvent.click(description)
    await waitFor(() => expect(push).toBeChecked())
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['email', 'push'],
      expect.anything(),
    )

    await userEvent.click(description)
    await waitFor(() => expect(push).not.toBeChecked())
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['email'],
      expect.anything(),
    )
  },
})
