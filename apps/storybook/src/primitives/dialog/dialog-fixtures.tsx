import { Button } from '@tc96/primitives/button'
import {
  Dialog,
  DialogClose,
  DialogCreateHandle,
  DialogDescription,
  DialogFooter,
  type DialogFooterProps,
  DialogHeader,
  DialogPanel,
  type DialogPanelProps,
  DialogPopup,
  type DialogPopupProps,
  type DialogPrimitive,
  DialogTitle,
  DialogTrigger,
} from '@tc96/primitives/dialog'
import { type ReactNode, useState } from 'react'

export const dialogArgs = {
  trigger: 'Open dialog',
  title: 'Edit details',
  description: 'Describe what the dialog is for and what saving does.',
  body: 'Place the form or the content of the task here.',
  cancelLabel: 'Cancel',
  actionLabel: 'Save',
}

export const mobileViewport = {
  viewport: { isRotated: false, value: 'mobile2' },
}

export type DialogStoryArgs = DialogPrimitive.Root.Props &
  typeof dialogArgs & {
    bottomStickOnMobile?: boolean
    footer?: boolean
    footerVariant?: DialogFooterProps['variant']
    onAction?: () => void
    scrollFade?: DialogPanelProps['scrollFade']
    showCloseButton?: DialogPopupProps['showCloseButton']
  }

type DialogContentProps = Omit<
  DialogStoryArgs,
  keyof DialogPrimitive.Root.Props | 'trigger' | 'body'
> & { body?: ReactNode }

const DialogContent = ({
  actionLabel,
  body,
  bottomStickOnMobile,
  cancelLabel,
  description,
  footer = true,
  footerVariant,
  onAction,
  scrollFade,
  showCloseButton,
  title,
}: Readonly<DialogContentProps>) => (
  <DialogPopup
    bottomStickOnMobile={bottomStickOnMobile}
    showCloseButton={showCloseButton}
  >
    <DialogHeader>
      <DialogTitle>{title}</DialogTitle>
      {description ? (
        <DialogDescription>{description}</DialogDescription>
      ) : null}
    </DialogHeader>
    {body ? (
      <DialogPanel scrollFade={scrollFade}>
        <div className="text-sm">{body}</div>
      </DialogPanel>
    ) : null}
    {footer ? (
      <DialogFooter variant={footerVariant}>
        <DialogClose render={<Button variant="ghost" />}>
          {cancelLabel}
        </DialogClose>
        <Button onClick={onAction}>{actionLabel}</Button>
      </DialogFooter>
    ) : null}
  </DialogPopup>
)

const splitArgs = ({
  actionLabel,
  body,
  bottomStickOnMobile,
  cancelLabel,
  description,
  footer,
  footerVariant,
  onAction,
  scrollFade,
  showCloseButton,
  title,
  trigger,
  ...rootProps
}: Readonly<DialogStoryArgs>) => ({
  content: {
    actionLabel,
    body,
    bottomStickOnMobile,
    cancelLabel,
    description,
    footer,
    footerVariant,
    onAction,
    scrollFade,
    showCloseButton,
    title,
  },
  rootProps,
  trigger,
})

export const ComposedDialog = (props: Readonly<DialogStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <Dialog {...rootProps}>
      <DialogTrigger render={<Button variant="outline" />}>
        {trigger}
      </DialogTrigger>
      <DialogContent {...content} />
    </Dialog>
  )
}

const sections = Array.from({ length: 30 }, (_, index) => index + 1)

export const ScrollingPanelDialog = (props: Readonly<DialogStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <Dialog {...rootProps}>
      <DialogTrigger render={<Button variant="outline" />}>
        {trigger}
      </DialogTrigger>
      <DialogContent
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
    </Dialog>
  )
}

export const DetachedTriggerDialog = (props: Readonly<DialogStoryArgs>) => {
  const [handle] = useState(() => DialogCreateHandle())
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <div className="flex flex-col items-center gap-3">
      <DialogTrigger handle={handle} render={<Button variant="outline" />}>
        {trigger}
      </DialogTrigger>
      <Dialog {...rootProps} handle={handle}>
        <DialogContent {...content} />
      </Dialog>
    </div>
  )
}

export const DialogInsideDialog = (props: Readonly<DialogStoryArgs>) => (
  <Dialog defaultOpen>
    <DialogPopup>
      <DialogHeader>
        <DialogTitle>Project settings</DialogTitle>
        <DialogDescription>
          Change the name and the members of the project.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <ComposedDialog {...props} />
      </DialogFooter>
    </DialogPopup>
  </Dialog>
)
