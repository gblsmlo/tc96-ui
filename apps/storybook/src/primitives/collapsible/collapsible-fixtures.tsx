import { CaretDownIcon } from '@phosphor-icons/react'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import type { ComponentProps, ReactNode } from 'react'
import { fn } from 'storybook/test'

export const trigger = 'Show details'
export const content = 'Describe what the panel reveals here.'

export const triggerClassName =
  'group/trigger inline-flex items-center gap-2 font-medium text-sm'

const onOpenChange = fn()

export const collapsibleArgs = { onOpenChange }

export const openArgs = { defaultOpen: true }

export const resetCallbacks = () => {
  onOpenChange.mockClear()
}

export const withWidth = (Story: () => ReactNode) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const Chevron = () => (
  <CaretDownIcon
    aria-hidden="true"
    className="size-4 transition-transform group-data-panel-open/trigger:rotate-180"
  />
)

export const Text = ({ children = content }: { children?: ReactNode }) => (
  <p className="pt-2 text-muted-foreground text-sm">{children}</p>
)

interface DetailsOptions {
  hiddenUntilFound?: boolean
  keepMounted?: boolean
}

export const details = (
  args: ComponentProps<typeof Collapsible>,
  { hiddenUntilFound, keepMounted }: DetailsOptions = {},
) => (
  <Collapsible {...args}>
    <CollapsibleTrigger className={triggerClassName}>
      {trigger}
      <Chevron />
    </CollapsibleTrigger>
    <CollapsiblePanel
      hiddenUntilFound={hiddenUntilFound}
      keepMounted={keepMounted}
    >
      <Text />
    </CollapsiblePanel>
  </Collapsible>
)

export const slotOf = (canvasElement: HTMLElement, slot: string) =>
  canvasElement.querySelector(`[data-slot="${slot}"]`) as HTMLElement | null
