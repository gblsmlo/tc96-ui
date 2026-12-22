import { Accordion } from '@tc96/primitives/accordion'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { AccordionCanvas, ComposedAccordion } from './accordion-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Accordion/Layouts',
  component: Accordion,
  tags: ['!autodocs'],
  decorators: [AccordionCanvas],
  args: { onValueChange: fn() },
  render: (args) => <ComposedAccordion {...args} />,
})

/** When a section holds more than a sentence, such as text and an action. */
export const StackedPanelContent = meta.story({
  args: { defaultValue: ['first'] },
  render: (args) => <ComposedAccordion {...args} richPanels />,
})

/** When an icon makes each section quicker to find. */
export const IconBeforeLabel = meta.story({
  render: (args) => <ComposedAccordion {...args} icons />,
})
