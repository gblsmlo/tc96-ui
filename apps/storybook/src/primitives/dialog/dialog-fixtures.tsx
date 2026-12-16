import { Button } from '@tc96/primitives/button'
import {
  Dialog,
  DialogClose,
  DialogCreateHandle,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@tc96/primitives/dialog'
import { Input } from '@tc96/primitives/input'
import { Label } from '@tc96/primitives/label'
import { type ComponentProps, useId, useState } from 'react'
import { fn } from 'storybook/test'

export interface DialogControls {
  actionLabel: string
  body: string
  bottomStickOnMobile: boolean
  cancelLabel: string
  description: string
  footer: boolean
  footerVariant: 'default' | 'bare'
  showCloseButton: boolean
  title: string
  trigger: string
}

export const dialogControlArgs: DialogControls = {
  actionLabel: 'Save',
  body: 'Place the form or the content of the task here.',
  bottomStickOnMobile: true,
  cancelLabel: 'Cancel',
  description: 'Describe what the dialog is for and what saving does.',
  footer: true,
  footerVariant: 'default',
  showCloseButton: true,
  title: 'Edit details',
  trigger: 'Open dialog',
}

export type DialogArgs = Pick<
  ComponentProps<typeof Dialog>,
  'defaultOpen' | 'onOpenChange'
>

export const dialogArgs = { defaultOpen: false, onOpenChange: fn() }

export const mobile = { viewport: { isRotated: false, value: 'mobile2' } }

export const openOnDocsPage = {
  docs: { story: { height: '420px', inline: false } },
}

interface ComposedDialogProps extends DialogControls {
  defaultOpen?: boolean
  onAction?: () => void
  onOpenChange?: ComponentProps<typeof Dialog>['onOpenChange']
  rootProps?: Pick<
    ComponentProps<typeof Dialog>,
    'disablePointerDismissal' | 'modal'
  >
}

export const ComposedDialog = ({
  actionLabel,
  body,
  bottomStickOnMobile,
  cancelLabel,
  defaultOpen = true,
  description,
  footer,
  footerVariant,
  onAction,
  onOpenChange,
  rootProps,
  showCloseButton,
  title,
  trigger,
}: Readonly<ComposedDialogProps>) => (
  <Dialog defaultOpen={defaultOpen} onOpenChange={onOpenChange} {...rootProps}>
    <DialogTrigger render={<Button variant="outline" />}>
      {trigger}
    </DialogTrigger>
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
        <DialogPanel>
          <p className="text-sm">{body}</p>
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
  </Dialog>
)

export const renderDialog = ({ defaultOpen, onOpenChange }: DialogArgs) => (
  <ComposedDialog
    {...dialogControlArgs}
    defaultOpen={defaultOpen}
    onOpenChange={onOpenChange}
  />
)

const sections = Array.from({ length: 30 }, (_, index) => index + 1)

interface ScrollingPanelDialogProps {
  defaultOpen?: boolean
  scrollFade?: boolean
}

export const ScrollingPanelDialog = ({
  defaultOpen = true,
  scrollFade = true,
}: Readonly<ScrollingPanelDialogProps>) => (
  <Dialog defaultOpen={defaultOpen}>
    <DialogTrigger render={<Button variant="outline" />}>
      {dialogControlArgs.trigger}
    </DialogTrigger>
    <DialogPopup>
      <DialogHeader>
        <DialogTitle>{dialogControlArgs.title}</DialogTitle>
        <DialogDescription>{dialogControlArgs.description}</DialogDescription>
      </DialogHeader>
      <DialogPanel scrollFade={scrollFade}>
        <div className="flex flex-col gap-4 text-sm">
          {sections.map((section) => (
            <p key={section}>
              Section {section} of a long content. The panel scrolls while the
              header and the footer stay in place.
            </p>
          ))}
        </div>
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>
          {dialogControlArgs.cancelLabel}
        </DialogClose>
        <Button>{dialogControlArgs.actionLabel}</Button>
      </DialogFooter>
    </DialogPopup>
  </Dialog>
)

export const DetachedTriggerDialog = ({
  defaultOpen = true,
}: Readonly<{ defaultOpen?: boolean }>) => {
  const [handle] = useState(() => DialogCreateHandle())

  return (
    <div className="flex flex-col items-center gap-3">
      <DialogTrigger handle={handle} render={<Button variant="outline" />}>
        {dialogControlArgs.trigger}
      </DialogTrigger>
      <Dialog defaultOpen={defaultOpen} handle={handle}>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>{dialogControlArgs.title}</DialogTitle>
            <DialogDescription>
              {dialogControlArgs.description}
            </DialogDescription>
          </DialogHeader>
          <DialogPanel>
            <p className="text-sm">{dialogControlArgs.body}</p>
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>
              {dialogControlArgs.cancelLabel}
            </DialogClose>
            <Button>{dialogControlArgs.actionLabel}</Button>
          </DialogFooter>
        </DialogPopup>
      </Dialog>
    </div>
  )
}

export const NestedDialog = ({
  defaultOpen = true,
}: Readonly<{ defaultOpen?: boolean }>) => (
  <Dialog defaultOpen={defaultOpen}>
    <DialogTrigger render={<Button variant="outline" />}>
      Open parent dialog
    </DialogTrigger>
    <DialogPopup>
      <DialogHeader>
        <DialogTitle>Parent dialog</DialogTitle>
        <DialogDescription>
          Describe the task the parent dialog holds.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <ComposedDialog {...dialogControlArgs} defaultOpen={false} />
      </DialogFooter>
    </DialogPopup>
  </Dialog>
)

interface FieldInPanelDialogProps {
  defaultOpen?: boolean
  onOpenChange?: ComponentProps<typeof Dialog>['onOpenChange']
}

export const fieldLabel = 'Project name'

export const FieldInPanelDialog = ({
  defaultOpen = true,
  onOpenChange,
}: Readonly<FieldInPanelDialogProps>) => {
  const fieldId = useId()

  return (
    <Dialog defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <DialogTrigger render={<Button variant="outline" />}>
        {dialogControlArgs.trigger}
      </DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>{dialogControlArgs.title}</DialogTitle>
          <DialogDescription>{dialogControlArgs.description}</DialogDescription>
        </DialogHeader>
        <DialogPanel>
          <div className="flex flex-col gap-2">
            <Label htmlFor={fieldId}>{fieldLabel}</Label>
            <Input id={fieldId} />
          </div>
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>
            {dialogControlArgs.cancelLabel}
          </DialogClose>
          <Button>{dialogControlArgs.actionLabel}</Button>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  )
}
