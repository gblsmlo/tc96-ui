import { IconLabelProperty } from '@tc96/patterns'
import { expect, fn, userEvent, waitFor } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import { IconLabelCanvas } from './icon-label-fixtures'
import { ComposedIconLabel, iconLabelArgs } from './icon-label-harness'

const meta = preview.type<{ args: { onRemove: () => void } }>().meta({
  args: { onRemove: fn() },
  component: metaComponent<{ onRemove: () => void }>(IconLabelProperty),
  decorators: [IconLabelCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/IconLabelProperty/Behaviors',
})

export const HoverTrailingShowsOnFocus = meta.story({
  render: ({ onRemove }) => (
    <ComposedIconLabel
      {...iconLabelArgs}
      onRemove={onRemove}
      trailing
      trailingVisibility="hover"
    />
  ),
  play: async ({ args, canvas }) => {
    const remove = canvas.getByRole('button', { name: 'Remover Manual' })
    await expect(remove).not.toBeVisible()

    await userEvent.tab()
    await expect(remove).toHaveFocus()
    await waitFor(() => expect(remove).toBeVisible())

    await userEvent.keyboard('{Enter}')
    await expect(args.onRemove).toHaveBeenCalledOnce()
  },
})
