import { InfoIcon, XIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Field, FieldLabel } from '@tc96/primitives/field'
import { Input } from '@tc96/primitives/input'
import {
  Popover,
  PopoverClose,
  PopoverCreateHandle,
  PopoverDescription,
  PopoverPopup,
  type PopoverPopupProps,
  type PopoverPrimitive,
  PopoverTitle,
  PopoverTrigger,
} from '@tc96/primitives/popover'
import { useRef, useState } from 'react'

export const popoverArgs = {
  trigger: 'Open popover',
  title: 'Details',
  description:
    'Short content that belongs to the trigger and closes when the user moves on.',
}

export const hintLabel = 'Password requirements'

export type PopoverStoryArgs = PopoverPrimitive.Root.Props &
  typeof popoverArgs & {
    align?: PopoverPopupProps['align']
    closeButton?: boolean
    side?: PopoverPopupProps['side']
    sideOffset?: PopoverPopupProps['sideOffset']
    tooltipStyle?: PopoverPopupProps['tooltipStyle']
  }

export const PopoverRoom: Decorator = (Story) => (
  <div className="flex min-h-96 items-center justify-center p-16">
    <Story />
  </div>
)

export const ComposedPopover = ({
  align,
  closeButton,
  description,
  side,
  sideOffset,
  title,
  tooltipStyle,
  trigger,
  ...rootProps
}: Readonly<PopoverStoryArgs>) => (
  <Popover {...rootProps}>
    <PopoverTrigger render={<Button variant="outline" />}>
      {trigger}
    </PopoverTrigger>
    <PopoverPopup
      align={align}
      aria-label={title ? undefined : trigger}
      className="max-w-80"
      side={side}
      sideOffset={sideOffset}
      tooltipStyle={tooltipStyle}
    >
      <div className="flex items-start gap-2">
        <div className="flex flex-1 flex-col gap-1">
          {title ? <PopoverTitle>{title}</PopoverTitle> : null}
          {description ? (
            <PopoverDescription>{description}</PopoverDescription>
          ) : null}
        </div>
        {closeButton ? (
          <PopoverClose
            aria-label="Close"
            render={<Button size="icon-sm" variant="ghost" />}
          >
            <XIcon aria-hidden="true" />
          </PopoverClose>
        ) : null}
      </div>
    </PopoverPopup>
  </Popover>
)

const detachedPanels = {
  first: {
    description: 'Content of the first trigger, in the shared popup.',
    title: 'First panel',
  },
  second: {
    description:
      'Content of the second trigger. The popup moves to it and resizes to fit.',
    title: 'Second panel',
  },
} as const

type DetachedPanel = keyof typeof detachedPanels

export const DetachedTriggersPopover = () => {
  const [handle] = useState(() => PopoverCreateHandle<DetachedPanel>())

  return (
    <div className="flex gap-2">
      <PopoverTrigger
        handle={handle}
        payload="first"
        render={<Button variant="outline" />}
      >
        First trigger
      </PopoverTrigger>
      <PopoverTrigger
        handle={handle}
        payload="second"
        render={<Button variant="outline" />}
      >
        Second trigger
      </PopoverTrigger>
      <Popover handle={handle}>
        {({ payload }) => {
          const panel = detachedPanels[payload ?? 'first']
          return (
            <PopoverPopup className="max-w-80">
              <div className="flex flex-col gap-1">
                <PopoverTitle>{panel.title}</PopoverTitle>
                <PopoverDescription>{panel.description}</PopoverDescription>
              </div>
            </PopoverPopup>
          )
        }}
      </Popover>
    </div>
  )
}

export const AnchoredPopover = ({
  description,
  title,
  trigger,
  ...rootProps
}: Readonly<PopoverStoryArgs>) => {
  const anchorRef = useRef<HTMLDivElement>(null)

  return (
    <div className="flex w-80 max-w-full items-center gap-2">
      <div
        className="flex h-9 flex-1 items-center rounded-lg border border-dashed px-3 text-muted-foreground text-sm"
        ref={anchorRef}
      >
        Anchor
      </div>
      <Popover {...rootProps}>
        <PopoverTrigger render={<Button variant="outline" />}>
          {trigger}
        </PopoverTrigger>
        <PopoverPopup align="start" anchor={anchorRef} className="max-w-80">
          <div className="flex flex-col gap-1">
            <PopoverTitle>{title}</PopoverTitle>
            <PopoverDescription>{description}</PopoverDescription>
          </div>
        </PopoverPopup>
      </Popover>
    </div>
  )
}

export const PasswordHintPopover = ({
  defaultOpen,
  onOpenChange,
}: Readonly<PopoverStoryArgs>) => (
  <div className="flex w-72 max-w-full items-end gap-2">
    <Field className="flex-1">
      <FieldLabel>Password</FieldLabel>
      <Input autoComplete="new-password" name="password" type="password" />
    </Field>
    <Popover defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger
        aria-label={hintLabel}
        openOnHover
        render={<Button size="icon" variant="ghost" />}
      >
        <InfoIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverPopup aria-label={hintLabel} side="top" tooltipStyle>
        At least 8 characters, with one number and one symbol.
      </PopoverPopup>
    </Popover>
  </div>
)
