import {
  InfoIcon,
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Kbd } from '@tc96/primitives/kbd'
import {
  Tooltip,
  TooltipCreateHandle,
  TooltipPopup,
  type TooltipPopupProps,
  type TooltipPrimitive,
  TooltipProvider,
  TooltipTrigger,
} from '@tc96/primitives/tooltip'
import { useRef, useState } from 'react'

export const tooltipArgs = {
  trigger: 'Publish',
  text: 'Everyone on the project can see it',
}

export type TooltipStoryArgs = TooltipPrimitive.Root.Props &
  typeof tooltipArgs & {
    align?: TooltipPopupProps['align']
    closeDelay?: number
    delay?: number
    iconOnly?: boolean
    onClick?: () => void
    shortcut?: boolean
    side?: TooltipPopupProps['side']
  }

export const TooltipRoom: Decorator = (Story) => (
  <div className="flex w-md max-w-full justify-center p-16">
    <Story />
  </div>
)

export const ComposedTooltip = ({
  align,
  closeDelay,
  delay,
  iconOnly,
  onClick,
  shortcut,
  side,
  text,
  trigger,
  ...rootProps
}: Readonly<TooltipStoryArgs>) => (
  <Tooltip {...rootProps}>
    <TooltipTrigger
      closeDelay={closeDelay}
      delay={delay}
      render={
        <Button
          aria-label={iconOnly ? trigger : undefined}
          onClick={onClick}
          size={iconOnly ? 'icon' : 'default'}
          variant="outline"
        />
      }
    >
      {iconOnly ? <InfoIcon aria-hidden="true" /> : trigger}
    </TooltipTrigger>
    <TooltipPopup align={align} side={side}>
      {shortcut ? (
        <span className="flex items-center gap-2">
          {text}
          <Kbd>⌘K</Kbd>
        </span>
      ) : (
        text
      )}
    </TooltipPopup>
  </Tooltip>
)

export const AnchoredTooltip = ({
  delay,
  text,
  trigger,
  ...rootProps
}: Readonly<TooltipStoryArgs>) => {
  const anchorRef = useRef<HTMLDivElement>(null)

  return (
    <div className="flex w-80 max-w-full items-center gap-3 text-sm">
      <div
        className="flex h-9 flex-1 items-center rounded-lg border border-dashed px-3 text-muted-foreground"
        ref={anchorRef}
      >
        Anchor
      </div>
      <Tooltip {...rootProps}>
        <TooltipTrigger delay={delay} render={<Button variant="outline" />}>
          {trigger}
        </TooltipTrigger>
        <TooltipPopup align="start" anchor={anchorRef}>
          {text}
        </TooltipPopup>
      </Tooltip>
    </div>
  )
}

const groupedActions = [
  { icon: TextAlignLeftIcon, label: 'Align left' },
  { icon: TextAlignCenterIcon, label: 'Align center' },
  { icon: TextAlignRightIcon, label: 'Align right' },
] as const

export const GroupedTooltips = ({ delay }: Readonly<TooltipStoryArgs>) => (
  <TooltipProvider delay={delay}>
    <div className="flex gap-2">
      {groupedActions.map(({ icon: Icon, label }) => (
        <Tooltip key={label}>
          <TooltipTrigger
            render={<Button aria-label={label} size="icon" variant="outline" />}
          >
            <Icon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipPopup>{label}</TooltipPopup>
        </Tooltip>
      ))}
    </div>
  </TooltipProvider>
)

const sharedTriggers = [
  { label: 'Save', hint: 'Keeps the draft' },
  { label: 'Share', hint: 'Sends a link to the team' },
  { label: 'Archive', hint: 'Removes it from the list' },
]

export const SharedTooltip = ({ delay }: Readonly<TooltipStoryArgs>) => {
  const [handle] = useState(() => TooltipCreateHandle<string>())

  return (
    <div className="flex gap-2">
      {sharedTriggers.map(({ hint, label }) => (
        <TooltipTrigger
          delay={delay}
          handle={handle}
          key={label}
          payload={hint}
          render={<Button variant="outline" />}
        >
          {label}
        </TooltipTrigger>
      ))}
      <Tooltip handle={handle}>
        {({ payload }) => <TooltipPopup>{payload}</TooltipPopup>}
      </Tooltip>
    </div>
  )
}
