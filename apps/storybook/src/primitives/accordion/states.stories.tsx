import { Accordion } from '@tc96/primitives/accordion'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { AccordionCanvas, ComposedAccordion } from './accordion-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Accordion/States',
  component: Accordion,
  tags: ['!autodocs'],
  decorators: [AccordionCanvas],
  args: { onValueChange: fn() },
  render: (args) => <ComposedAccordion {...args} />,
})

/** The section is open; the user presses its heading to close it. */
export const Open = meta.story({ args: { defaultValue: ['second'] } })

/** No section can be opened; the headings can still be focused. */
export const Disabled = meta.story({ args: { disabled: true } })

/** One section cannot be opened; the others still can. */
export const DisabledItem = meta.story({
  render: (args) => <ComposedAccordion {...args} disabledItem />,
})
