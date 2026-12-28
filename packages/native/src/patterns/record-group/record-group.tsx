import type {
  RecordGroupContractProps,
  RecordGroupContractVariant,
  RecordGroupRowContractProps,
} from '@tc96/core/contracts/record-group'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { Pressable, View, type ViewProps } from 'react-native'
import { Badge } from '../../components/badge'
import { Spinner } from '../../components/spinner'
import { Text } from '../../components/text'
import { LabelText } from '../../internal/label-text'

const LoadingContext = React.createContext(false)

const surface =
  'rounded-lg border border-border bg-card px-4 py-2 shadow-(shadow:--card-shadow)'

const rootClasses: Record<RecordGroupContractVariant, string> = {
  card: surface,
  inset: 'gap-1',
  plain: '',
}

export interface RecordGroupProps extends RecordGroupContractProps, ViewProps {
  /** Buttons at the end of the header. They stay when the group closes. */
  actions?: React.ReactNode
  className?: string
  /** A number after the title, such as how many rows there are. */
  count?: number | string
  /** The muted text shown while `empty`. */
  emptyLabel?: string
  /** A message at the top of the body. It wins over `empty`. */
  error?: string
  /** Content under the rows. It hides while `loading`. */
  footer?: React.ReactNode
  title?: string
}

/** Uncontrolled, an empty group starts closed and opens once when it gets rows. */
function useGroupOpen(
  { defaultOpen = true, onOpenChange, open }: RecordGroupContractProps,
  empty: boolean,
) {
  const [own, setOwn] = React.useState(defaultOpen && !empty)
  const [wasEmpty, setWasEmpty] = React.useState(empty)
  if (wasEmpty !== empty) {
    setWasEmpty(empty)
    if (wasEmpty) setOwn(true)
  }
  const change = (next: boolean) => {
    setOwn(next)
    onOpenChange?.(next)
  }
  return [open ?? own, change] as const
}

/**
 * A titled part of a record that opens and closes, with `RecordGroupRow`s inside.
 * It draws the `loading`, `empty` and `error` states. `collapsible={false}` keeps it open, with the title as a heading.
 */
export function RecordGroup({
  actions,
  children,
  className,
  collapsible = true,
  count,
  defaultOpen,
  empty: ownEmpty = false,
  emptyLabel,
  error,
  footer,
  loading = false,
  loadingLabel,
  onOpenChange,
  open: controlled,
  title,
  variant = 'plain',
  ...props
}: RecordGroupProps): React.ReactElement {
  const empty = ownEmpty && !error
  const [isOpen, setOpen] = useGroupOpen(
    { defaultOpen, onOpenChange, open: controlled },
    empty,
  )
  const canClose = collapsible && title !== undefined
  const open = !canClose || isOpen
  const name = (
    <>
      <Text
        className="shrink"
        role={canClose ? undefined : 'heading'}
        size="sm"
        weight="semibold"
      >
        {title}
      </Text>
      {count === undefined || loading ? null : (
        <Badge className="self-center" variant="secondary">
          {count}
        </Badge>
      )}
    </>
  )

  return (
    <View
      aria-busy={loading}
      className={cn(rootClasses[variant], className)}
      {...props}
    >
      {title === undefined && !actions ? null : (
        <View
          className={cn(
            'min-h-11 flex-row items-center justify-between gap-2',
            variant === 'inset' && 'px-1',
          )}
        >
          {title === undefined ? null : canClose ? (
            <Pressable
              accessibilityState={{ expanded: open }}
              className="min-h-11 shrink flex-row items-center gap-2 active:opacity-64"
              onPress={() => setOpen(!open)}
              role="button"
            >
              {name}
              <View
                className={cn(
                  'size-2 border-muted-foreground border-r-[1.5px] border-b-[1.5px]',
                  open ? '-mt-1 rotate-45' : '-rotate-45',
                )}
              />
            </Pressable>
          ) : (
            <View className="shrink flex-row items-center gap-2">{name}</View>
          )}
          <View className="shrink-0 flex-row items-center gap-1">
            {loading && loadingLabel ? (
              <Spinner aria-label={loadingLabel} size="sm" />
            ) : null}
            {actions}
          </View>
        </View>
      )}
      {open ? (
        <View className={variant === 'inset' ? surface : undefined}>
          {error ? (
            <Text
              aria-live="assertive"
              className="py-1"
              foreground="destructive"
              role="alert"
              size="sm"
            >
              {error}
            </Text>
          ) : null}
          {empty && !loading && emptyLabel ? (
            <Text className="py-1" foreground="muted" size="sm">
              {emptyLabel}
            </Text>
          ) : null}
          <LoadingContext.Provider value={loading}>
            {children}
          </LoadingContext.Provider>
          {footer && !loading ? <View className="py-2">{footer}</View> : null}
        </View>
      ) : null}
    </View>
  )
}

export interface RecordGroupRowProps
  extends RecordGroupRowContractProps, ViewProps {
  className?: string
  label: string
  /** An icon before the label. */
  leading?: React.ReactNode
}

/**
 * A label and its value. A value that is text is read together with the label.
 * `between` pushes the value to the end of the row. In a `loading` group a bar takes the place of the value.
 */
export function RecordGroupRow({
  align = 'start',
  children,
  className,
  label,
  leading,
  ...props
}: RecordGroupRowProps): React.ReactElement {
  const loading = React.useContext(LoadingContext)
  const isText = React.Children.toArray(children).every(
    (child) => typeof child === 'string' || typeof child === 'number',
  )

  return (
    <View
      accessible={isText || loading}
      className={cn('flex-row items-start gap-2', className)}
      {...props}
    >
      <View
        className={cn(
          'min-h-11 flex-row items-center gap-2',
          align === 'start' ? 'w-28' : 'shrink',
        )}
      >
        {leading}
        <Text className="shrink" foreground="muted" size="sm">
          {label}
        </Text>
      </View>
      <View
        className={cn(
          'min-h-11 flex-1 justify-center',
          isText && !loading && 'py-3',
        )}
      >
        <View
          className={cn(
            'flex-row items-center',
            align === 'between' && 'justify-end',
          )}
        >
          {loading ? (
            <View className="h-4 w-24 rounded-sm bg-muted" />
          ) : isText ? (
            <LabelText
              align={align === 'between' ? 'end' : 'start'}
              className="shrink"
              foreground="base"
              numberOfLines={undefined}
              size="sm"
              weight="normal"
            >
              {React.Children.toArray(children).join('')}
            </LabelText>
          ) : (
            children
          )}
        </View>
      </View>
    </View>
  )
}
