import { ExpandableList } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { expandableListArgs } from './expandable-list-fixtures.tsx'

const meta = preview.meta({
  args: { ...expandableListArgs, defaultExpanded: true, maxHeight: 200 },
  component: ExpandableList,
  decorators: [WidgetCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Widgets/Shared/ExpandableList/Measures',
})

export const OpenListScrollsPastItsMaxHeight = meta.story({
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector(
      '[data-slot="scroll-area-viewport"]',
    )
    await expect(viewport?.clientHeight).toBe(200)
    await expect(viewport?.scrollHeight).toBeGreaterThan(200)
  },
})
