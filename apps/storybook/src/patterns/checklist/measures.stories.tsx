import { Checklist } from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
import {
  bareItems,
  ChecklistCanvas,
  checklistArgs,
} from './checklist-fixtures.tsx'
import { checklistPtBr } from '../../vocabulary/pt-br/patterns/checklist.ts'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  title: 'Patterns/Checklist/Measures',
  component: Checklist,
  decorators: [ChecklistCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  args: {
    ...checklistPtBr,
    ...checklistArgs,
    items: bareItems,
    onCreate: fn(),
    onItemAuthorChange: fn(),
    onItemCompletionChange: fn(),
    onItemDelete: fn(),
    onItemDueDateChange: fn(),
    onItemMove: fn(),
    onItemRename: fn(),
    onNewItemTitleChange: fn(),
  },
})

export const HandleSitsOutsideTheCard = meta.story({
  play: async ({ canvas }) => {
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })

    await expect(handle.getBoundingClientRect().right).toBeLessThan(
      canvas.getByRole('list').getBoundingClientRect().left,
    )
  },
})

export const PlainHandleSitsBeforeTheCheckbox = meta.story({
  args: { variant: 'plain' },
  play: async ({ canvas }) => {
    const handle = canvas.getByRole('button', {
      name: 'Reordenar Primeira etapa',
    })
    const checkbox = canvas.getByRole('checkbox', { name: 'Primeira etapa' })

    await expect(handle.getBoundingClientRect().right).toBeLessThan(
      checkbox.getBoundingClientRect().left,
    )
  },
})
