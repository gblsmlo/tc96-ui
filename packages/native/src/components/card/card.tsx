import { cn } from '@tc96/utils'
import * as React from 'react'
import { View, type ViewProps } from 'react-native'
import { isPart } from '../../internal/parts'
import { TextClassContext } from '../../internal/text-class-context'
import { Text, type TextProps } from '../text/text'

interface CardLayout {
  closedByFooter: boolean
  hasPanel: boolean
  openedByHeader: boolean
}

const CardLayoutContext = React.createContext<CardLayout>({
  closedByFooter: false,
  hasPanel: false,
  openedByHeader: false,
})

export interface CardProps extends ViewProps {
  className?: string
}

const partsOf = (children: React.ReactNode, part: React.ElementType) =>
  React.Children.toArray(children).filter(
    (child): child is React.ReactElement<CardProps> => isPart(child, part),
  )

const draws = (border: 'border-b' | 'border-t', className = '') =>
  className.split(/\s+/).includes(border)

/**
 * A bordered, rounded surface that stacks its parts in a column.
 * Compose it with `CardHeader`, `CardPanel` and `CardFooter` as direct children: the padding of each part adjusts to the neighbours it has.
 * Text with `foreground="inherit"` takes the card color.
 */
export function Card({
  children,
  className,
  ...props
}: CardProps): React.ReactElement {
  const layout: CardLayout = {
    closedByFooter: partsOf(children, CardFooter).some(
      (footer) => !draws('border-t', footer.props.className),
    ),
    hasPanel: partsOf(children, CardPanel).length > 0,
    openedByHeader: partsOf(children, CardHeader).some(
      (header) => !draws('border-b', header.props.className),
    ),
  }

  return (
    <TextClassContext.Provider value="text-card-foreground">
      <CardLayoutContext.Provider value={layout}>
        <View
          className={cn(
            'rounded-lg border border-border bg-card shadow-(shadow:--card-shadow)',
            className,
          )}
          {...props}
        >
          {children}
        </View>
      </CardLayoutContext.Provider>
    </TextClassContext.Provider>
  )
}

/** The header of a `Card`: `CardTitle` and `CardDescription` in a column, with a `CardAction` beside them when it is a direct child. */
export function CardHeader({
  children,
  className,
  ...props
}: CardProps): React.ReactElement {
  const { hasPanel } = React.useContext(CardLayoutContext)
  const items = React.Children.toArray(children)
  const isAction = (child: React.ReactNode) => isPart(child, CardAction)

  return (
    <View
      className={cn(
        'flex-row items-start gap-1.5 border-border p-6',
        hasPanel && 'pb-4',
        className,
      )}
      {...props}
    >
      <View className="flex-1 gap-1.5">
        {items.filter((child) => !isAction(child))}
      </View>
      {items.filter(isAction)}
    </View>
  )
}

/** The title of a `Card`. The heading level depends on the screen: pass `role="heading"` to announce it as one. */
export function CardTitle(props: TextProps): React.ReactElement {
  return (
    <Text
      family="heading"
      foreground="inherit"
      leading="tight"
      size="lg"
      weight="semibold"
      {...props}
    />
  )
}

/** The muted supporting text under a `CardTitle`. */
export function CardDescription(props: TextProps): React.ReactElement {
  return <Text foreground="muted" size="sm" {...props} />
}

/** A slot at the top end of a `CardHeader`, for a button or a menu. */
export function CardAction({
  className,
  ...props
}: CardProps): React.ReactElement {
  return <View className={cn('shrink-0', className)} {...props} />
}

/** The body of a `Card`. It drops its top padding after a header and its bottom padding before a footer, unless they draw a border. */
export function CardPanel({
  className,
  ...props
}: CardProps): React.ReactElement {
  const { closedByFooter, openedByHeader } = React.useContext(CardLayoutContext)

  return (
    <View
      className={cn(
        'p-6',
        openedByHeader && 'pt-0',
        closedByFooter && 'pb-0',
        className,
      )}
      {...props}
    />
  )
}

/** The footer of a `Card`, a row that centers its items vertically. */
export function CardFooter({
  className,
  ...props
}: CardProps): React.ReactElement {
  const { hasPanel } = React.useContext(CardLayoutContext)

  return (
    <View
      className={cn(
        'flex-row items-center border-border p-6',
        hasPanel && 'pt-4',
        className,
      )}
      {...props}
    />
  )
}
