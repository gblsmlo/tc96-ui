import type { WizardContractProps } from '@tc96/core/contracts/wizard'
import { cn } from '@tc96/utils'
import * as React from 'react'
import {
  AccessibilityInfo,
  Pressable,
  View,
  type ViewProps,
} from 'react-native'
import { Button, type ButtonProps } from '../../components/button'
import { Text } from '../../components/text'

export interface WizardStep {
  description?: string
  /** The person cannot jump to the step from the bar. `WizardPrevious` and `WizardNext` still reach it. */
  disabled?: boolean
  title: string
  value: string
}

const WizardContext = React.createContext<{
  move: (offset: -1 | 1) => void
  next?: WizardStep
  previous?: WizardStep
} | null>(null)

function useWizard(part: string) {
  const context = React.useContext(WizardContext)
  if (!context) throw new Error(`${part} must be used inside a Wizard.`)
  return context
}

export interface WizardProps extends WizardContractProps, ViewProps {
  className?: string
  /** Names the bar of steps. */
  label: string
  /** Called with the step the person asks for. Keep `value` to hold them on the current one. */
  onValueChange: (value: string) => void
  /** The steps, in order. */
  steps: readonly WizardStep[]
}

/**
 * A task in steps: a bar with one part per step, the title of the current step and its content.
 * The caller holds the current `value`, draws the content of that step and a `WizardFooter`.
 * After a move, the screen reader goes to the title of the new step.
 */
export function Wizard({
  children,
  className,
  label,
  onValueChange,
  steps,
  value,
  ...props
}: WizardProps): React.ReactElement {
  const heading = React.useRef<React.ComponentRef<typeof View>>(null)
  const asked = React.useRef<string | undefined>(undefined)
  const index = steps.findIndex((step) => step.value === value)
  const current = steps[index]
  const previous = index < 0 ? undefined : steps[index - 1]
  const next = index < 0 ? undefined : steps[index + 1]

  React.useEffect(() => {
    if (asked.current !== value) return
    asked.current = undefined
    if (heading.current)
      AccessibilityInfo.sendAccessibilityEvent(heading.current, 'focus')
  }, [value])

  const ask = (step: WizardStep | undefined) => {
    if (!step || step.value === value) return
    asked.current = step.value
    onValueChange(step.value)
  }

  return (
    <WizardContext.Provider
      value={{
        move: (offset) => ask(offset < 0 ? previous : next),
        next,
        previous,
      }}
    >
      <View className={cn('gap-6', className)} {...props}>
        <View
          aria-label={label}
          className="-my-2 flex-row gap-1.5"
          role="tablist"
        >
          {steps.map((step, position) => (
            <Pressable
              accessibilityState={{
                disabled: step.disabled ?? false,
                selected: position === index,
              }}
              aria-label={step.title}
              className="min-h-11 flex-1 justify-center"
              disabled={step.disabled}
              key={step.value}
              onPress={() => ask(step)}
              role="tab"
            >
              <View
                className={cn(
                  'h-1.5 rounded-full',
                  position <= index ? 'bg-primary' : 'bg-muted-foreground/24',
                )}
              />
            </Pressable>
          ))}
        </View>
        {current ? (
          <View accessible className="gap-1" ref={heading} role="heading">
            <Text family="heading" size="lg" weight="semibold">
              {current.title}
            </Text>
            {current.description ? (
              <Text foreground="muted" size="sm">
                {current.description}
              </Text>
            ) : null}
          </View>
        ) : null}
        {children}
      </View>
    </WizardContext.Provider>
  )
}

export interface WizardFooterProps extends ViewProps {
  className?: string
}

/** The row of buttons under the content of the step. */
export function WizardFooter({
  className,
  ...props
}: WizardFooterProps): React.ReactElement {
  return (
    <View
      className={cn('flex-row flex-wrap justify-end gap-2', className)}
      {...props}
    />
  )
}

/** The button that goes to the step before, disabled on the first one. Its `onPress` runs before the move. */
export function WizardPrevious({
  disabled = false,
  onPress,
  ...props
}: ButtonProps): React.ReactElement {
  const { move, previous } = useWizard('WizardPrevious')
  return (
    <Button
      disabled={disabled || !previous}
      onPress={(event) => {
        onPress?.(event)
        move(-1)
      }}
      variant="ghost"
      {...props}
    />
  )
}

/** The button that goes to the step after, disabled on the last one. Its `onPress` runs before the move. On the last step, draw your own button in its place. */
export function WizardNext({
  disabled = false,
  onPress,
  ...props
}: ButtonProps): React.ReactElement {
  const { move, next } = useWizard('WizardNext')
  return (
    <Button
      disabled={disabled || !next}
      onPress={(event) => {
        onPress?.(event)
        move(1)
      }}
      {...props}
    />
  )
}
