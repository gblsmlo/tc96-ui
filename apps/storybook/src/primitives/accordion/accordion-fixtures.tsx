import {
  GearIcon,
  type Icon as PhosphorIcon,
  StackIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  type AccordionPrimitive,
  AccordionTrigger,
} from '@tc96/primitives/accordion'
import { Button } from '@tc96/primitives/button'
import type { ComponentProps, ComponentType } from 'react'

export const accordionItems = [
  {
    content: 'Describe what the first panel reveals here.',
    icon: StackIcon,
    title: 'First section',
    value: 'first',
  },
  {
    content: 'Describe what the second panel reveals here.',
    icon: UserIcon,
    title: 'Second section',
    value: 'second',
  },
  {
    content: 'Describe what the third panel reveals here.',
    icon: GearIcon,
    title: 'Third section',
    value: 'third',
  },
] as const satisfies readonly {
  content: string
  icon: PhosphorIcon
  title: string
  value: string
}[]

export const AccordionCanvas = (Story: ComponentType) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

export type ComposedAccordionProps = ComponentProps<typeof Accordion> & {
  disabledItem?: boolean
  icons?: boolean
  onItemOpenChange?: AccordionPrimitive.Item.Props['onOpenChange']
  panelClassName?: string
  richPanels?: boolean
}

export const ComposedAccordion = ({
  disabledItem,
  icons,
  onItemOpenChange,
  panelClassName,
  richPanels,
  ...props
}: Readonly<ComposedAccordionProps>) => (
  <Accordion key={props.defaultValue?.join()} {...props}>
    {accordionItems.map(({ content, icon: Icon, title, value }) => (
      <AccordionItem
        disabled={disabledItem && value === 'third'}
        key={value}
        onOpenChange={onItemOpenChange}
        value={value}
      >
        <AccordionTrigger>
          {icons ? (
            <span className="flex items-center gap-2">
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              {title}
            </span>
          ) : (
            title
          )}
        </AccordionTrigger>
        {richPanels ? (
          <AccordionPanel className="flex flex-col items-start gap-3">
            <p>{content}</p>
            <p>Add a second paragraph when one is not enough.</p>
            <Button size="sm" variant="outline">
              Panel action
            </Button>
          </AccordionPanel>
        ) : (
          <AccordionPanel className={panelClassName}>{content}</AccordionPanel>
        )}
      </AccordionItem>
    ))}
  </Accordion>
)
