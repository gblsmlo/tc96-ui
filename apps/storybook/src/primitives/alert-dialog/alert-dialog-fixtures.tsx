import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogCreateHandle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  type AlertDialogPrimitive,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@tc96/primitives/alert-dialog'
import { Button } from '@tc96/primitives/button'
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogPopup,
  DialogTitle,
} from '@tc96/primitives/dialog'
import { type ReactNode, useState } from 'react'

export const alertDialogArgs = {
  trigger: 'Delete project',
  title: 'Delete this project?',
  description: 'The project and its files are removed for every member.',
  cancelLabel: 'Cancel',
  confirmLabel: 'Delete',
}

export const mobileViewport = {
  viewport: { isRotated: false, value: 'mobile2' },
}

export type AlertDialogStoryArgs = AlertDialogPrimitive.Root.Props &
  typeof alertDialogArgs & {
    bottomStickOnMobile?: boolean
    footerVariant?: 'default' | 'bare'
    onConfirm?: () => void
  }

type AlertDialogContentProps = Omit<
  AlertDialogStoryArgs,
  keyof AlertDialogPrimitive.Root.Props | 'trigger'
> & { body?: ReactNode }

const AlertDialogContent = ({
  body,
  bottomStickOnMobile,
  cancelLabel,
  confirmLabel,
  description,
  footerVariant,
  onConfirm,
  title,
}: Readonly<AlertDialogContentProps>) => (
  <AlertDialogPopup bottomStickOnMobile={bottomStickOnMobile}>
    <AlertDialogHeader>
      <AlertDialogTitle>{title}</AlertDialogTitle>
      {description ? (
        <AlertDialogDescription>{description}</AlertDialogDescription>
      ) : null}
    </AlertDialogHeader>
    {body}
    <AlertDialogFooter variant={footerVariant}>
      {cancelLabel ? (
        <AlertDialogClose render={<Button variant="ghost" />}>
          {cancelLabel}
        </AlertDialogClose>
      ) : null}
      <AlertDialogClose
        onClick={onConfirm}
        render={<Button variant="destructive" />}
      >
        {confirmLabel}
      </AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogPopup>
)

const splitArgs = ({
  bottomStickOnMobile,
  cancelLabel,
  confirmLabel,
  description,
  footerVariant,
  onConfirm,
  title,
  trigger,
  ...rootProps
}: Readonly<AlertDialogStoryArgs>) => ({
  content: {
    bottomStickOnMobile,
    cancelLabel,
    confirmLabel,
    description,
    footerVariant,
    onConfirm,
    title,
  },
  rootProps,
  trigger,
})

export const ComposedAlertDialog = (props: Readonly<AlertDialogStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <AlertDialog {...rootProps}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        {trigger}
      </AlertDialogTrigger>
      <AlertDialogContent {...content} />
    </AlertDialog>
  )
}

export const AlertDialogWithBody = (props: Readonly<AlertDialogStoryArgs>) => {
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <AlertDialog {...rootProps}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        {trigger}
      </AlertDialogTrigger>
      <AlertDialogContent
        {...content}
        body={
          <ul className="flex list-disc flex-col gap-1 pe-6 ps-10 pb-6 text-sm">
            <li>Its 12 files are deleted.</li>
            <li>Its 4 members lose access.</li>
          </ul>
        }
      />
    </AlertDialog>
  )
}

export const DetachedTriggerAlertDialog = (
  props: Readonly<AlertDialogStoryArgs>,
) => {
  const [handle] = useState(() => AlertDialogCreateHandle())
  const { content, rootProps, trigger } = splitArgs(props)
  return (
    <div className="flex flex-col items-center gap-3">
      <AlertDialogTrigger handle={handle} render={<Button variant="outline" />}>
        {trigger}
      </AlertDialogTrigger>
      <AlertDialog {...rootProps} handle={handle}>
        <AlertDialogContent {...content} />
      </AlertDialog>
    </div>
  )
}

export const AlertDialogInsideDialog = (
  props: Readonly<AlertDialogStoryArgs>,
) => (
  <Dialog defaultOpen>
    <DialogPopup showCloseButton={false}>
      <DialogHeader>
        <DialogTitle>Project settings</DialogTitle>
        <DialogDescription>
          Change the name and the members of the project.
        </DialogDescription>
      </DialogHeader>
      <div className="px-6 pb-6">
        <ComposedAlertDialog {...props} />
      </div>
    </DialogPopup>
  </Dialog>
)
