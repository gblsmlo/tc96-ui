import { Button } from '@tc96/primitives/button'
import {
  Sheet,
  SheetClose,
  SheetCreateHandle,
  SheetDescription,
  SheetFooter,
  type SheetFooterProps,
  SheetHeader,
  SheetPanel,
  type SheetPanelProps,
  SheetPopup,
  type SheetPopupProps,
  SheetPrimitive,
  SheetTitle,
  SheetTrigger,
} from '@tc96/primitives/sheet'
import { type ReactNode, useState } from 'react'

export const sheetArgs = {
  trigger: 'Open sheet',
  title: 'Edit details',
  description: 'Describe what the sheet holds and what saving does.',
  body: 'Place the form or the details of the record here.',
  cancelLabel: 'Cancel',
  actionLabel: 'Save',
}

export const longTitle =
  'Edit the details of the quarterly settlement agreement draft'

export const desktopViewport = {
  viewport: { isRotated: false, value: 'desktop' },
}

export const mobileViewport = {
  viewport: { isRotated: false, value: 'mobile2' },
}

export type SheetStoryArgs = SheetPrimitive.Root.Props &
  typeof sheetArgs & {
    footer?: boolean
    footerVariant?: SheetFooterProps['variant']
    onAction?: () => void
    scrollFade?: SheetPanelProps['scrollFade']
    showCloseButton?: SheetPopupProps['showCloseButton']
    side?: SheetPopupProps['side']
    variant?: SheetPopupProps['variant']
  }

type SheetContentProps = Omit<
  SheetStoryArgs,
  keyof SheetPrimitive.Root.Props | 'trigger' | 'body'
> & { body?: ReactNode }

const SheetContent = ({
  actionLabel,
  body,
  cancelLabel,
  description,
  footer = true,
  footerVariant,
  onAction,
  scrollFade,
  showCloseButton,
  side,
  title,
  variant,
}: Readonly<SheetContentProps>) => (
  <SheetPopup showCloseButton={showCloseButton} side={side} variant={variant}>
    <SheetHeader>
      <SheetTitle>{title}</SheetTitle>
      {description ? <SheetDescription>{description}</SheetDescription> : null}
    </SheetHeader>
    {body ? (
      <SheetPanel scrollFade={scrollFade}>
        <div className="text-sm">{body}</div>
      </SheetPanel>
    ) : null}
    {footer ? (
      <SheetFooter variant={footerVariant}>
        <SheetClose render={<Button variant="ghost" />}>
          {cancelLabel}
        </SheetClose>
        <Button onClick={onAction}>{actionLabel}</Button>
      </SheetFooter>
    ) : null}
  </SheetPopup>
)

const splitArgs = ({
  actionLabel,
  body,
  cancelLabel,
  description,
  footer,
  footerVariant,
  onAction,
  scrollFade,
  showCloseButton,
  side,
  title,
  trigger,
  variant,
  ...rootProps
}: Readonly<SheetStoryArgs>) => ({
  content: {
    actionLabel,
    body,
    cancelLabel,
    description,
    footer,
    footerVariant,
    onAction,
    scrollFade,
    showCloseButton,
    side,
    title,
    variant,
  },
  rootProps,
  trigger,
})

export const ComposedSheet = (props: Readonly<SheetStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <Sheet {...rootProps}>
      <SheetTrigger render={<Button variant="outline" />}>
        {trigger}
      </SheetTrigger>
      <SheetContent {...content} />
    </Sheet>
  )
}

const sections = Array.from({ length: 30 }, (_, index) => index + 1)

export const ScrollingPanelSheet = (props: Readonly<SheetStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <Sheet {...rootProps}>
      <SheetTrigger render={<Button variant="outline" />}>
        {trigger}
      </SheetTrigger>
      <SheetContent
        {...content}
        body={
          <div className="flex flex-col gap-4">
            {sections.map((section) => (
              <p key={section}>
                Section {section} of a long content. The panel scrolls while the
                header and the footer stay in place.
              </p>
            ))}
          </div>
        }
      />
    </Sheet>
  )
}

export const DetachedTriggerSheet = (props: Readonly<SheetStoryArgs>) => {
  const [handle] = useState(() => SheetCreateHandle())
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <div className="flex flex-col items-center gap-3">
      <SheetTrigger handle={handle} render={<Button variant="outline" />}>
        {trigger}
      </SheetTrigger>
      <Sheet {...rootProps} handle={handle}>
        <SheetContent {...content} />
      </Sheet>
    </div>
  )
}
