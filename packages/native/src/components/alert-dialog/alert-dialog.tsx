import type { AlertDialogContractProps } from '@tc96/core/contracts/alert-dialog'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { View, type ViewProps } from 'react-native'
import { BottomSheet } from '../../internal/bottom-sheet'
import { StretchContext } from '../../internal/stretch-context'
import { useControlled } from '../../internal/use-controlled'
import { Button, type ButtonProps } from '../button/button'
import { Text, type TextProps } from '../text/text'

const AlertDialogContext = React.createContext<{
  open: boolean
  setOpen: (open: boolean) => void
}>({ open: false, setOpen: () => {} })

export interface AlertDialogProps extends AlertDialogContractProps {
  children?: React.ReactNode
}

/**
 * A dialog that waits for an answer, for an action that is destructive or cannot be undone. A message that needs no answer is an `Alert`.
 * Always render an `AlertDialogTitle`, and put the safe answer first in the footer.
 */
export function AlertDialog({
  children,
  defaultOpen = false,
  onOpenChange,
  open: controlled,
}: AlertDialogProps): React.ReactElement {
  const [open, setOpen] = useControlled(controlled, defaultOpen, onOpenChange)
  return (
    <AlertDialogContext.Provider value={{ open, setOpen }}>
      {children}
    </AlertDialogContext.Provider>
  )
}

type PressProps = Pick<ButtonProps, 'children' | 'onPress'>

export interface AlertDialogActionProps extends PressProps {
  /** The button to draw, such as `<Button variant="ghost" />`. */
  render?: React.ReactElement<PressProps>
}

const withPress = (
  { children, onPress, render = <Button /> }: AlertDialogActionProps,
  after: () => void,
) =>
  React.cloneElement(render, {
    children: children ?? render.props.children,
    onPress: (event) => {
      render.props.onPress?.(event)
      onPress?.(event)
      after()
    },
  })

/** The button that opens the dialog. */
export function AlertDialogTrigger(
  props: AlertDialogActionProps,
): React.ReactElement {
  const { setOpen } = React.useContext(AlertDialogContext)
  return withPress(props, () => setOpen(true))
}

/**
 * A button that closes the dialog after running its `onPress`.
 * A button that keeps the dialog open while it works is a plain `Button` with a controlled `open`.
 */
export function AlertDialogClose(
  props: AlertDialogActionProps,
): React.ReactElement {
  const { setOpen } = React.useContext(AlertDialogContext)
  return withPress(props, () => setOpen(false))
}

export interface AlertDialogPartProps extends ViewProps {
  className?: string
}

/** The dialog itself, on the bottom edge of the screen. A press outside does not close it; the back button of Android does. */
export function AlertDialogPopup(
  props: AlertDialogPartProps,
): React.ReactElement {
  const { open, setOpen } = React.useContext(AlertDialogContext)
  return (
    <BottomSheet
      dismissible={false}
      onClose={() => setOpen(false)}
      open={open}
      role="alertdialog"
      {...props}
    />
  )
}

/** Holds the title and the description. */
export function AlertDialogHeader({
  className,
  ...props
}: AlertDialogPartProps): React.ReactElement {
  return <View className={cn('gap-2 p-6 pb-4', className)} {...props} />
}

export function AlertDialogTitle(props: TextProps): React.ReactElement {
  return (
    <Text
      align="center"
      family="heading"
      foreground="inherit"
      leading="tight"
      role="heading"
      size="xl"
      weight="bold"
      {...props}
    />
  )
}

/** The muted text that says what the action changes. */
export function AlertDialogDescription(props: TextProps): React.ReactElement {
  return <Text align="center" foreground="muted" size="sm" {...props} />
}

/** The answers, each on a line of its own and at full width. The first child goes to the bottom, closest to the thumb. */
export function AlertDialogFooter({
  className,
  ...props
}: AlertDialogPartProps): React.ReactElement {
  return (
    <StretchContext.Provider value>
      <View
        className={cn(
          'flex-col-reverse gap-2 border-border border-t bg-muted/72 px-6 pt-4 pb-safe-or-4',
          className,
        )}
        {...props}
      />
    </StretchContext.Provider>
  )
}
