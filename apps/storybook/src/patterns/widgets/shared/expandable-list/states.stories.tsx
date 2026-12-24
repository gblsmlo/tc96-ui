import { ExpandableList } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { expandableListArgs } from './expandable-list-fixtures.tsx'

const meta = preview.meta({
  args: expandableListArgs,
  component: ExpandableList,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Shared/ExpandableList/States',
})

/** All the rows are there; past `maxHeight` they scroll inside the card. */
export const Open = meta.story({ args: { defaultExpanded: true } })
