import { RecordProperties } from '@tc96/patterns'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  recordPropertiesArgs,
  RecordPropertiesCanvas,
  taskPropertiesValue,
} from './fixtures/task-properties.tsx'
import { statusLabels } from '../../vocabulary/pt-br/vocabulary.ts'

const meta = preview.meta({
  args: { ...recordPropertiesArgs, onValueChange: fn() },
  component: RecordProperties,
  decorators: [RecordPropertiesCanvas],
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Patterns/RecordProperties/Behaviors',
})

export const ChangeReportsTheWholeValue = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: /Status/ }))
    await userEvent.click(
      await screen.findByRole('option', { name: statusLabels.done }),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expect(args.onValueChange).toHaveBeenCalledWith(
      { ...taskPropertiesValue, status: 'done' },
      { id: 'status' },
    )
  },
})
