import type {
  RecordDialogContractProps,
  RecordDialogCreateMoreContractProps,
  RecordDialogHeadlineContractProps,
} from '@tc96/core/contracts/record-dialog'
import type * as React from 'react'
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native'
import { Alert, AlertTitle } from '../../components/alert'
import { Button } from '../../components/button'
import { Switch } from '../../components/switch'
import { Text } from '../../components/text'
import { useSettledAction } from './use-settled-action'

export interface RecordDialogProps extends RecordDialogContractProps {
  /** The button that closes without saving. */
  cancelLabel: string
  /** The fields, such as a `RecordDialogHeadline` and `Field`s. */
  children?: React.ReactNode
  /** The muted text above the fields. */
  description?: string
  /** Why the save failed, above the fields. */
  errorMessage?: string | null
  /** `true` accepts the save. `false`, a rejection or a throw keeps the dialog open. */
  onSubmit: () => boolean | Promise<boolean>
  title: string
}

/**
 * A screen for creating or editing a record. The buttons are at the top, where the keyboard does not cover them.
 * It waits for `onSubmit` and closes when the save is accepted, unless `keepOpenOnSuccess`. While it waits, it cannot be closed.
 * The fields, their values and the validation stay with the caller.
 */
export function RecordDialog({
  cancelLabel,
  children,
  description,
  errorMessage,
  keepOpenOnSuccess = false,
  onOpenChange,
  onSubmit,
  open,
  submitDisabled = false,
  submitLabel,
  submittingLabel,
  title,
}: RecordDialogProps): React.ReactElement {
  const { pending, run } = useSettledAction(open, () => {
    if (!keepOpenOnSuccess) onOpenChange(false)
  })
  const close = () => {
    if (!pending) onOpenChange(false)
  }

  return (
    <Modal
      animationType="slide"
      navigationBarTranslucent
      onRequestClose={close}
      presentationStyle="pageSheet"
      statusBarTranslucent
      visible={open}
    >
      <KeyboardAvoidingView
        behavior="padding"
        className="flex-1 bg-background"
        enabled={Platform.OS === 'android'}
      >
        <View className="flex-row items-center gap-2 border-border border-b px-3 py-2 android:pt-safe-or-2">
          <Button
            className="self-center"
            disabled={pending}
            onPress={close}
            variant="ghost"
          >
            {cancelLabel}
          </Button>
          <Text
            align="center"
            className="flex-1"
            role="heading"
            truncate
            weight="semibold"
          >
            {title}
          </Text>
          <Button
            aria-label={pending ? submittingLabel : undefined}
            className="self-center"
            disabled={submitDisabled}
            loading={pending}
            onPress={() => void run(onSubmit)}
          >
            {submitLabel}
          </Button>
        </View>
        <ScrollView
          automaticallyAdjustKeyboardInsets
          contentContainerClassName="gap-6 p-4 pb-safe-or-6"
          keyboardShouldPersistTaps="handled"
        >
          {description ? (
            <Text foreground="muted" size="sm">
              {description}
            </Text>
          ) : null}
          {errorMessage ? (
            <Alert variant="error">
              <AlertTitle>{errorMessage}</AlertTitle>
            </Alert>
          ) : null}
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  )
}

export type RecordDialogHeadlineProps = RecordDialogHeadlineContractProps

/** The title of the record as a large field with no border, and its description under it when there is a `descriptionLabel`. The labels are read, not shown. */
export function RecordDialogHeadline({
  description,
  descriptionLabel,
  descriptionPlaceholder,
  onDescriptionChange,
  onTitleChange,
  title,
  titleInputMode,
  titleLabel,
  titlePlaceholder,
}: RecordDialogHeadlineProps): React.ReactElement {
  return (
    <View>
      <TextInput
        aria-label={titleLabel}
        autoFocus
        className="min-h-11 py-0 font-semibold text-[18px] text-foreground"
        inputMode={titleInputMode}
        onChangeText={onTitleChange}
        placeholder={titlePlaceholder}
        placeholderTextColorClassName="accent-muted-foreground/72"
        value={title}
      />
      {descriptionLabel === undefined ? null : (
        <TextInput
          aria-label={descriptionLabel}
          className="min-h-11 py-2 text-[16px] text-foreground"
          multiline
          onChangeText={onDescriptionChange}
          placeholder={descriptionPlaceholder}
          placeholderTextColorClassName="accent-muted-foreground/72"
          value={description}
        />
      )}
    </View>
  )
}

export type RecordDialogCreateMoreProps = RecordDialogCreateMoreContractProps

/** A row with a switch, after the fields, that keeps the dialog open to create the next record. Pass its value to `keepOpenOnSuccess` too. */
export function RecordDialogCreateMore({
  checked,
  disabled = false,
  label,
  onCheckedChange,
}: RecordDialogCreateMoreProps): React.ReactElement {
  return (
    <Pressable
      accessible={false}
      className="min-h-11 flex-row items-center justify-between gap-3"
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
    >
      <Text className="shrink" size="sm">
        {label}
      </Text>
      <Switch
        aria-label={label}
        checked={checked}
        className="self-center"
        disabled={disabled}
        onCheckedChange={onCheckedChange}
      />
    </Pressable>
  )
}
