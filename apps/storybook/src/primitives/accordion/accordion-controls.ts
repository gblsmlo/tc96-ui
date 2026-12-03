import type { AccordionItemValue } from './accordion-variants.ts'

export interface AccordionControls {
  defaultValue: AccordionItemValue[]
  disabled: boolean
  disabledItem: boolean
  firstTrigger: string
  icons: boolean
  secondTrigger: string
  thirdTrigger: string
}

export const accordionControlArgs: AccordionControls = {
  defaultValue: [],
  disabled: false,
  disabledItem: false,
  firstTrigger: 'First section',
  icons: false,
  secondTrigger: 'Second section',
  thirdTrigger: 'Third section',
}
