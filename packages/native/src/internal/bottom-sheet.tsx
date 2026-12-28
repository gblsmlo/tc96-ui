import { cn } from '@tc96/utils'
import type * as React from 'react'
import { Modal, Pressable, View, type ViewProps } from 'react-native'
import { TextClassContext } from './text-class-context'

interface BottomSheetProps extends ViewProps {
  className?: string
  /** Whether a press on the dimmed screen closes the sheet. */
  dismissible: boolean
  onClose: () => void
  open: boolean
}

/** A surface on the bottom edge, over the dimmed screen. The back button of Android and the escape gesture of VoiceOver close it. */
export function BottomSheet({
  className,
  dismissible,
  onClose,
  open,
  ...props
}: BottomSheetProps): React.ReactElement {
  return (
    <Modal
      animationType="fade"
      navigationBarTranslucent
      onRequestClose={onClose}
      statusBarTranslucent
      transparent
      visible={open}
    >
      <TextClassContext.Provider value="text-popover-foreground">
        <View className="flex-1 justify-end">
          <Pressable
            accessible={false}
            className="absolute inset-0 bg-black/32"
            onPress={dismissible ? onClose : undefined}
          />
          <View
            accessibilityViewIsModal
            className={cn(
              'max-h-4/5 overflow-hidden rounded-t-2xl border-border border-t bg-popover shadow-(shadow:--popover-shadow)',
              className,
            )}
            onAccessibilityEscape={onClose}
            {...props}
          />
        </View>
      </TextClassContext.Provider>
    </Modal>
  )
}
