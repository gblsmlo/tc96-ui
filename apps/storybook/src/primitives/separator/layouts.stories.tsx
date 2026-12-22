import { Separator } from '@tc96/primitives/separator'
import preview from '../../../.storybook/preview'
import { SectionAboveRow, SeparatorBetween } from './separator-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Separator/Layouts',
  component: Separator,
  tags: ['!autodocs'],
  render: (args) => <SeparatorBetween {...args} />,
})

/** When the two blocks sit side by side. */
export const BetweenItemsInARow = meta.story({
  args: { orientation: 'vertical' },
})

/** When a header sits above a row of related items. */
export const BetweenSectionAndRow = meta.story({
  render: () => <SectionAboveRow />,
})
