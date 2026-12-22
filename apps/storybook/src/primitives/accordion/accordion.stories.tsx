import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@tc96/primitives/accordion'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { AccordionCanvas, ComposedAccordion } from './accordion-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Accordion',
  component: Accordion,
  subcomponents: { AccordionItem, AccordionPanel, AccordionTrigger },
  tags: ['autodocs'],
  decorators: [AccordionCanvas],
  args: { onValueChange: fn() },
  render: (args) => <ComposedAccordion {...args} />,
})

export const Default = meta.story()
