import { ExpandableList } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { expandableListArgs } from './expandable-list-fixtures.tsx'

const meta = preview.meta({
  args: expandableListArgs,
  component: ExpandableList,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Shared/ExpandableList/Behaviors',
})

export const ShowsEveryRowAndFoldsBack = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5)
    await userEvent.click(canvas.getByRole('button', { name: 'View all (+7)' }))
    await expect(canvas.getAllByRole('listitem')).toHaveLength(12)
    await userEvent.click(canvas.getByRole('button', { name: 'View less' }))
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5)
  },
})
