import { CaretDownIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import type { ComponentProps, ComponentType } from 'react'

export const triggerLabel = 'Show details'
export const panelText = 'Describe what the panel reveals here.'

const triggerClassName =
  'group/trigger inline-flex items-center gap-2 font-medium text-sm'

export const CollapsibleCanvas = (Story: ComponentType) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

const Chevron = () => (
  <CaretDownIcon
    aria-hidden="true"
    className="size-4 transition-transform group-data-panel-open/trigger:rotate-180"
  />
)

const PanelText = () => (
  <p className="pt-2 text-muted-foreground text-sm">{panelText}</p>
)

type DetailsProps = ComponentProps<typeof Collapsible> & {
  hiddenUntilFound?: boolean
  keepMounted?: boolean
}

export const Details = ({
  hiddenUntilFound,
  keepMounted,
  ...props
}: DetailsProps) => (
  <Collapsible {...props}>
    <CollapsibleTrigger className={triggerClassName}>
      {triggerLabel}
      <Chevron />
    </CollapsibleTrigger>
    <CollapsiblePanel
      hiddenUntilFound={hiddenUntilFound}
      keepMounted={keepMounted}
    >
      <PanelText />
    </CollapsiblePanel>
  </Collapsible>
)

export const DetailsWithButtonTrigger = (
  props: ComponentProps<typeof Collapsible>,
) => (
  <Collapsible {...props}>
    <CollapsibleTrigger
      className="group/trigger"
      render={<Button variant="outline" />}
    >
      {triggerLabel}
      <Chevron />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <PanelText />
    </CollapsiblePanel>
  </Collapsible>
)

export const DetailsWithIconTrigger = (
  props: ComponentProps<typeof Collapsible>,
) => (
  <Collapsible {...props}>
    <div className="flex items-center justify-between gap-2">
      <span className="font-medium text-sm">Section title</span>
      <CollapsibleTrigger
        aria-label={triggerLabel}
        className="group/trigger"
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <Chevron />
      </CollapsibleTrigger>
    </div>
    <CollapsiblePanel>
      <PanelText />
    </CollapsiblePanel>
  </Collapsible>
)

export const NestedDetails = (props: ComponentProps<typeof Collapsible>) => (
  <Collapsible {...props}>
    <CollapsibleTrigger className={triggerClassName}>
      {triggerLabel}
      <Chevron />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <div className="flex flex-col gap-2 ps-4 pt-2">
        <p className="text-muted-foreground text-sm">{panelText}</p>
        <Collapsible>
          <CollapsibleTrigger className={triggerClassName}>
            Show more details
            <Chevron />
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <p className="pt-2 text-muted-foreground text-sm">
              Describe what the inner panel reveals here.
            </p>
          </CollapsiblePanel>
        </Collapsible>
      </div>
    </CollapsiblePanel>
  </Collapsible>
)

export const DetailsInContainers = (
  props: ComponentProps<typeof Collapsible>,
) => (
  <div className="flex flex-col items-start gap-6">
    <div className="@container w-80">
      <Details {...props} />
    </div>
    <div className="@container w-xl">
      <Details {...props} />
    </div>
  </div>
)
