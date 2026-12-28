import type {
  ChecklistContractItem,
  ChecklistContractProps,
  ChecklistContractVariant,
} from '@tc96/core/contracts/checklist'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { Pressable, TextInput, View, type ViewProps } from 'react-native'
import { Checkbox } from '../../components/checkbox'
import { Text } from '../../components/text'

const frameClasses: Record<ChecklistContractVariant, string> = {
  card: 'rounded-lg border border-border bg-card px-3 shadow-(shadow:--card-shadow)',
  plain: '',
}

export interface ChecklistItem extends ChecklistContractItem {
  /** A muted line under the title, such as the due date and who does it. */
  detail?: string
}

export interface ChecklistProps
  extends ChecklistContractProps, Omit<ViewProps, 'children'> {
  className?: string
  /** Buttons at the end of a row, such as one that deletes the item. They stay in a `readOnly` list. */
  itemActions?: (item: ChecklistItem) => React.ReactNode
  items: readonly ChecklistItem[]
  /** Names the field of the new item, and shows while it is empty. */
  newItemPlaceholder: string
  /** Opens an item from its title. Without it a press on the title marks the item. */
  onItemPress?: (item: ChecklistItem) => void
  /** Shown with how many items are done. */
  title?: string
}

/**
 * Items to mark as done, with a field at the end that adds one. The caller keeps the items and the text of the new one.
 * The field stays open after it adds an item, and ignores the return key while `creating`.
 */
export function Checklist({
  ariaLabel,
  className,
  creating = false,
  itemActions,
  items,
  newItemPlaceholder,
  newItemTitle,
  onCreate,
  onItemCompletionChange,
  onItemPress,
  onNewItemTitleChange,
  readOnly = false,
  title,
  variant = 'card',
  ...props
}: ChecklistProps): React.ReactElement {
  const done = items.filter(({ completed }) => completed).length

  return (
    <View className={cn('gap-2', className)} {...props}>
      {title ? (
        <View className="flex-row items-center gap-2">
          <Text className="shrink" role="heading" size="sm" weight="medium">
            {title}
          </Text>
          {items.length > 0 ? (
            <View className="rounded-full bg-muted px-1.5 py-0.5">
              <Text
                foreground="muted"
                size="xs"
              >{`${done}/${items.length}`}</Text>
            </View>
          ) : null}
        </View>
      ) : null}
      <View
        aria-label={ariaLabel}
        className={frameClasses[variant]}
        role="list"
      >
        {items.map((item) => (
          <ChecklistRow
            actions={itemActions?.(item)}
            item={item}
            key={item.id}
            onCompletionChange={(completed) =>
              onItemCompletionChange(item.id, completed)
            }
            onPress={onItemPress ? () => onItemPress(item) : undefined}
            readOnly={readOnly}
          />
        ))}
        {readOnly ? null : (
          <View className="min-h-11 flex-row items-center gap-2">
            <View
              aria-hidden
              className="size-4.5 rounded-[4px] border border-input bg-background opacity-64 dark:bg-input/32"
            />
            <TextInput
              aria-label={newItemPlaceholder}
              className={cn(
                'min-h-11 flex-1 py-0 text-[16px] text-foreground',
                creating && 'opacity-64',
              )}
              enterKeyHint="done"
              onChangeText={onNewItemTitleChange}
              onSubmitEditing={() => {
                const text = newItemTitle.trim()
                if (text && !creating) onCreate(text, false)
              }}
              placeholder={newItemPlaceholder}
              placeholderTextColorClassName="accent-muted-foreground/72"
              submitBehavior="submit"
              value={newItemTitle}
            />
          </View>
        )}
      </View>
    </View>
  )
}

interface ChecklistRowProps {
  actions: React.ReactNode
  item: ChecklistItem
  onCompletionChange: (completed: boolean) => void
  onPress: (() => void) | undefined
  readOnly: boolean
}

function ChecklistRow({
  actions,
  item: { completed, detail, title },
  onCompletionChange,
  onPress,
  readOnly,
}: ChecklistRowProps): React.ReactElement {
  const opens = Boolean(onPress)

  return (
    <View className="min-h-11 flex-row items-center gap-2" role="listitem">
      <Checkbox
        aria-label={title}
        checked={completed}
        disabled={readOnly}
        onCheckedChange={onCompletionChange}
      />
      <Pressable
        accessible={opens}
        className={cn(
          'min-h-11 flex-1 justify-center py-2',
          (opens || !readOnly) && 'active:opacity-64',
        )}
        disabled={!opens && readOnly}
        onPress={onPress ?? (() => onCompletionChange(!completed))}
        role={opens ? 'button' : undefined}
      >
        <Text
          aria-hidden={!opens}
          className={completed ? 'line-through' : undefined}
          foreground={completed ? 'muted' : 'base'}
        >
          {title}
        </Text>
        {detail ? (
          <Text foreground="muted" size="sm">
            {detail}
          </Text>
        ) : null}
      </Pressable>
      {actions ? (
        <View className="shrink-0 flex-row items-center gap-1">{actions}</View>
      ) : null}
    </View>
  )
}
