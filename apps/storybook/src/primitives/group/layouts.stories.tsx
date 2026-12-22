import { Group } from '@tc96/primitives/group'
import preview from '../../../.storybook/preview'
import {
  AddItemInput,
  buttonAndPlainText,
  groupArgs,
  NestedGroupPair,
  PriceInput,
  stackedButtons,
  textAndButtons,
} from './group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Group/Layouts',
  component: Group,
  tags: ['!autodocs'],
  args: groupArgs,
  argTypes: { children: { control: false } },
})

/** When the actions belong in a column, such as beside a canvas. */
export const StackedControls = meta.story({
  args: { children: stackedButtons, orientation: 'vertical' },
})

/** When a fixed word says what the actions do. */
export const TextBeforeActions = meta.story({
  args: { children: textAndButtons },
})

/** When a button adds what was typed. */
export const ButtonBeforeInput = meta.story({ render: () => <AddItemInput /> })

/** When the value needs a unit that also labels it. */
export const TextAfterInput = meta.story({ render: () => <PriceInput /> })

/** When related sets of actions sit together without being joined. */
export const NestedGroups = meta.story({ render: () => <NestedGroupPair /> })

/** An element with no `data-slot` keeps its own border and corners. */
export const PlainElementBesideControl = meta.story({
  args: { children: buttonAndPlainText },
})
